/**
 * Travel Sri Lanka — Interactive Application Controller
 * Handles filtering, dual-monsoon season logic, GPS geolocation,
 * live Google Maps routing, destination dossiers, and shortlist persistence.
 */

(function () {
  "use strict";

  const DATA = window.TSL_DATA;
  const CURRENT_MONTH = new Date().getMonth() + 1;

  const state = {
    lang: "en",
    search: "",
    category: "All",
    selectedMonth: 0, // 0 = Show season badge for current month; 1-12 = Filter/grade by selected month
    activeMapId: DATA.destinations[0].id,
    originMode: "colombo", // 'gps' | 'colombo' | 'airport' | 'kandy' | 'galle' | 'ella' | 'custom'
    customOrigin: "",
    travelMode: "driving", // 'driving' | 'transit' | 'walking'
    userCoords: null, // { lat, lng }
    savedIds: loadSavedIds(),
    openDossierId: null,
    activePhotoIndex: 0
  };

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem("tsl_saved_places");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem("tsl_saved_places", JSON.stringify(state.savedIds));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 3200);
  }

  function haversineKm(a, b) {
    if (!a || !b) return Infinity;
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const h =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function getActiveOriginLabelAndCoords() {
    if (state.originMode === "gps" && state.userCoords) {
      return {
        label: `Your GPS (${state.userCoords.lat.toFixed(3)}, ${state.userCoords.lng.toFixed(3)})`,
        coords: state.userCoords,
        query: `${state.userCoords.lat},${state.userCoords.lng}`
      };
    }
    if (state.originMode === "custom" && state.customOrigin.trim()) {
      return {
        label: state.customOrigin.trim(),
        coords: null,
        query: state.customOrigin.trim()
      };
    }
    const preset = DATA.presetOrigins.find((p) => p.id === state.originMode);
    if (preset && preset.coords) {
      return {
        label: preset.label,
        coords: preset.coords,
        query: `${preset.coords.lat},${preset.coords.lng}`
      };
    }
    return {
      label: "Your Current Location (Auto)",
      coords: state.userCoords,
      query: state.userCoords ? `${state.userCoords.lat},${state.userCoords.lng}` : ""
    };
  }

  function buildGoogleMapsDirectionsUrl(destCoords, mode = state.travelMode, preferGps = false) {
    const base = "https://www.google.com/maps/dir/?api=1";
    const destStr = typeof destCoords === "string" ? destCoords : `${destCoords.lat},${destCoords.lng}`;
    let originParam = "";

    if (preferGps && state.userCoords) {
      originParam = `&origin=${state.userCoords.lat},${state.userCoords.lng}`;
    } else if (!preferGps) {
      const originInfo = getActiveOriginLabelAndCoords();
      if (originInfo.query) {
        originParam = `&origin=${encodeURIComponent(originInfo.query)}`;
      }
    }

    return `${base}${originParam}&destination=${encodeURIComponent(destStr)}&travelmode=${encodeURIComponent(mode)}`;
  }

  function buildPoliceMapsUrl(policeQuery) {
    const base = "https://www.google.com/maps/dir/?api=1";
    const originInfo = state.userCoords
      ? `&origin=${state.userCoords.lat},${state.userCoords.lng}`
      : "";
    return `${base}${originParamOrEmpty(originInfo)}&destination=${encodeURIComponent(policeQuery)}&travelmode=driving`;
  }

  function originParamOrEmpty(str) {
    return str || "";
  }

  function getSeasonStatus(dest, monthNum) {
    if (dest.databaseOnly) return {tier:"unknown", badgeClass:"", text:"Season not available"};
    const targetMonth = monthNum || CURRENT_MONTH;
    const mName = DATA.months[targetMonth - 1].short;
    if (dest.season.peakMonths.includes(targetMonth)) {
      return {
        tier: "peak",
        badgeClass: "badge--peak",
        text: monthNum ? `Peak in ${mName}` : `Peak Now (${mName})`
      };
    }
    if (dest.season.shoulderMonths.includes(targetMonth)) {
      return {
        tier: "shoulder",
        badgeClass: "badge--shoulder",
        text: monthNum ? `Shoulder (${mName})` : `Good Now (${mName})`
      };
    }
    return {
      tier: "monsoon",
      badgeClass: "badge--monsoon",
      text: monthNum ? `Monsoon (${mName})` : `Rainy (${mName})`
    };
  }

  function getFilteredDestinations() {
    const q = state.search.trim().toLowerCase();
    let list = DATA.destinations.filter((d) => {
      if (state.category !== "All" && d.category !== state.category) return false;
      if (q) {
        const hay = [
          d.name,
          d.sinhalaName,
          d.region,
          d.category,
          d.tagline,
          d.summary,
          d.police.stationName
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.selectedMonth > 0) {
      const rank = { peak: 0, shoulder: 1, monsoon: 2, unknown: 3 };
      list = [...list].sort((a, b) => {
        const sa = getSeasonStatus(a, state.selectedMonth).tier;
        const sb = getSeasonStatus(b, state.selectedMonth).tier;
        return rank[sa] - rank[sb];
      });
    } else if (state.userCoords) {
      list = [...list].sort(
        (a, b) =>
          haversineKm(state.userCoords, a.coords) - haversineKm(state.userCoords, b.coords)
      );
    }
    return list;
  }

  /* ========================================================================
     Geolocation Handler
     ======================================================================== */
  function detectUserLocation(onSuccess) {
    if (!navigator.geolocation) {
      showToast("GPS geolocation is not supported by this browser. Choose a starting city instead.");
      return;
    }

    const headerBtn = document.getElementById("headerGpsBtn");
    const headerLabel = document.getElementById("headerGpsLabel");
    if (headerLabel) headerLabel.textContent = "Locating...";

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.userCoords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        state.originMode = "gps";
        if (headerBtn) headerBtn.classList.add("is-active");
        if (headerLabel) headerLabel.textContent = DATA.i18n[state.lang].gpsButtonActive;

        const statusEl = document.getElementById("gpsDistanceStatus");
        if (statusEl) {
          statusEl.textContent = `GPS locked (${state.userCoords.lat.toFixed(3)}, ${state.userCoords.lng.toFixed(3)}) — distances & routes updated.`;
        }

        renderDestinations();
        renderMapInspector();
        if (state.openDossierId) {
          renderDossierRouteBox(
            DATA.destinations.find((d) => d.id === state.openDossierId)
          );
        }
        showToast("Location detected! Live distances & Google Maps routes updated.");
        if (typeof onSuccess === "function") onSuccess(state.userCoords);
      },
      (err) => {
        if (headerLabel) headerLabel.textContent = DATA.i18n[state.lang].gpsButtonIdle;
        const msg =
          err.code === 1
            ? "Location access denied. Select Colombo, Airport, Kandy, or enter a custom city for Google Maps routes."
            : "Could not lock GPS signal right now. You can still type your city or use automatic Google Maps origin.";
        showToast(msg);
      },
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
    );
  }

  /* ========================================================================
     Language Switcher
     ======================================================================== */
  function applyLanguage(lang) {
    state.lang = lang;
    const dict = DATA.i18n[lang] || DATA.i18n.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        if (key === "gpsButtonIdle" && state.userCoords) {
          el.textContent = dict.gpsButtonActive;
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput && dict.searchPlaceholder) {
      searchInput.placeholder = dict.searchPlaceholder;
    }

    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    renderDestinations();
  }

  /* ========================================================================
     Render Controls: Categories & Season Compass
     ======================================================================== */
  function renderFilters() {
    const catSelect = document.getElementById("categorySelect");
    const catTabs = document.getElementById("categoryTabs");
    const monthSelect = document.getElementById("monthSelect");
    const monthPills = document.getElementById("monthPills");

    if (catSelect) {
      catSelect.innerHTML = DATA.categories
        .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
        .join("");
      catSelect.value = state.category;
    }

    if (catTabs) {
      catTabs.innerHTML = DATA.categories
        .map(
          (c) =>
            `<button type="button" class="cat-tab ${state.category === c ? "is-active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        )
        .join("");
    }

    if (monthSelect) {
      monthSelect.innerHTML =
        `<option value="0">All Year (Current Month Highlighted)</option>` +
        DATA.months
          .map(
            (m) =>
              `<option value="${m.num}">${escapeHtml(m.full)} — ${escapeHtml(m.note)}</option>`
          )
          .join("");
      monthSelect.value = String(state.selectedMonth);
    }

    if (monthPills) {
      const allBtn = `
        <button type="button" class="month-pill ${state.selectedMonth === 0 ? "is-active" : ""}" data-month="0">
          <span class="month-pill__name">All</span>
          <span class="month-pill__meta">Year</span>
        </button>`;
      const monthBtns = DATA.months
        .map((m) => {
          const isCurrent = m.num === CURRENT_MONTH;
          return `
            <button type="button" class="month-pill ${state.selectedMonth === m.num ? "is-active" : ""}" data-month="${m.num}">
              <span class="month-pill__name">${escapeHtml(m.short)}${isCurrent ? " •" : ""}</span>
              <span class="month-pill__meta">${escapeHtml(m.note.split(" ")[0])}</span>
            </button>`;
        })
        .join("");
      monthPills.innerHTML = allBtn + monthBtns;
    }
  }

  /* ========================================================================
     Render Destinations Grid
     ======================================================================== */
  function renderDestinations() {
    const grid = document.getElementById("destinationsGrid");
    const countEl = document.getElementById("resultsCountText");
    if (!grid) return;

    const list = getFilteredDestinations();
    const dict = DATA.i18n[state.lang] || DATA.i18n.en;

    if (countEl) {
      const monthLabel =
        state.selectedMonth > 0
          ? ` · Ranked for ${DATA.months[state.selectedMonth - 1].full}`
          : "";
      countEl.textContent = `Showing ${list.length} of ${DATA.destinations.length} destinations${monthLabel}`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; background: var(--bg-surface); border-radius: var(--radius-lg); padding: 48px 24px; text-align: center; border: 1px solid var(--border-subtle);">
          <h3 style="font-family: var(--font-display); font-size: 1.8rem; margin: 0 0 8px;">No destinations matched your filter</h3>
          <p style="color: var(--ink-secondary); margin: 0 0 18px;">Try clearing your search keyword or switching back to All experiences.</p>
          <button type="button" class="btn btn--primary" id="inlineResetBtn">Reset All Filters</button>
        </div>`;
      const btn = document.getElementById("inlineResetBtn");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list
      .map((d) => {
        const season = getSeasonStatus(d, state.selectedMonth);
        const isSaved = state.savedIds.includes(d.id);
        const distanceBadge = state.userCoords && d.coords
          ? `${Math.round(haversineKm(state.userCoords, d.coords))} km from you`
          : `${d.transport.distanceFromColombo} from Colombo`;

        return `
          <article class="dest-card" data-id="${escapeHtml(d.id)}">
            <div class="dest-card__media" data-open="${escapeHtml(d.id)}">
              <img src="${escapeHtml(d.photos[0].src)}" alt="${escapeHtml(d.name)}" loading="lazy" />
              <div class="dest-card__top-badges">
                <span class="badge ${season.badgeClass}">${escapeHtml(season.text)}</span>
                <button
                  type="button"
                  class="fav-btn ${isSaved ? "is-saved" : ""}"
                  data-save="${escapeHtml(d.id)}"
                  aria-label="${isSaved ? "Remove from saved trip" : "Save to trip"}"
                  title="${isSaved ? "Saved" : "Save to Trip"}"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                </button>
              </div>
              <div class="dest-card__bottom-meta">
                <span class="region-chip">${escapeHtml(d.category)}</span>
                <span class="badge badge--photos">${d.photos.length} Photos</span>
              </div>
            </div>

            <div class="dest-card__body">
              <div class="dest-card__heading">
                <h3 class="dest-card__title" data-open="${escapeHtml(d.id)}">${escapeHtml(d.name)}</h3>
              </div>
              <div class="dest-card__sinhala">${escapeHtml(d.sinhalaName)} · ${escapeHtml(d.region)}</div>
              <p class="dest-card__summary">${escapeHtml(d.summary)}</p>

              <div class="dest-card__specs">
                <div class="spec-item">
                  <span class="spec-item__label">Best Season</span>
                  <span class="spec-item__val">${escapeHtml(d.season.bestPeriodLabel)}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-item__label">Route Distance</span>
                  <span class="spec-item__val">${escapeHtml(distanceBadge)}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-item__label">Travel Time</span>
                  <span class="spec-item__val">${escapeHtml(d.transport.driveTimeColombo)} (CMB)</span>
                </div>
                <div class="spec-item">
                  <span class="spec-item__label">Climate</span>
                  <span class="spec-item__val">${escapeHtml(d.climate.split("·")[0].trim())}</span>
                </div>
              </div>

              <div class="dest-card__police-mini">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${escapeHtml(d.police.stationName)} · ${escapeHtml(d.police.phone.split("/")[0].trim())}
                </span>
              </div>

              <div class="dest-card__actions">
                <button type="button" class="btn btn--primary" data-open="${escapeHtml(d.id)}">
                  ${escapeHtml(dict.exploreGuide)}
                </button>
                <a
                  href="${buildGoogleMapsDirectionsUrl(d.coords || d.name + ", " + d.region + ", Sri Lanka", "driving", true)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--outline"
                  title="Open Google Maps Directions from Your Current Location"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                  </svg>
                  Maps
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ========================================================================
     Island Map Pins & Live Route Inspector
     ======================================================================== */
  function renderMapPins() {
    const container = document.getElementById("sriLankaMapPins");
    if (!container) return;

    container.innerHTML = DATA.destinations
      .filter(d => d.mapPin && d.coords)
      .map((d) => {
        const shortName = d.mapPin.label || d.name.split(" ")[0].replace("&", "");
        const selected = d.id === state.activeMapId;
        return `
          <button
            type="button"
            class="map-pin ${selected ? "is-selected" : ""}"
            style="left: ${d.mapPin.x}%; top: ${d.mapPin.y}%;"
            data-map-pin="${escapeHtml(d.id)}"
            title="${escapeHtml(d.name)} — ${escapeHtml(d.region)}"
          >
            ${escapeHtml(shortName)}
          </button>`;
      })
      .join("");
  }

  function renderMapInspector() {
    const el = document.getElementById("mapInspector");
    if (!el) return;

    const dest =
      DATA.destinations.find((d) => d.id === state.activeMapId) || DATA.destinations[0];
    const originInfo = getActiveOriginLabelAndCoords();
    const distKm = originInfo.coords
      ? `${Math.round(haversineKm(originInfo.coords, dest.coords))} km straight-line`
      : "Dynamic distance calculated in Google Maps";
    const mapsUrl = buildGoogleMapsDirectionsUrl(dest.coords, state.travelMode, false);

    el.innerHTML = `
      <div class="map-inspector__header">
        <img class="map-inspector__thumb" src="${escapeHtml(dest.photos[0].src)}" alt="${escapeHtml(dest.name)}" />
        <div>
          <span class="section-eyebrow" style="margin-bottom: 4px;">${escapeHtml(dest.region)}</span>
          <h3 style="font-family: var(--font-display); font-size: 1.85rem; margin: 0; line-height: 1.1;">${escapeHtml(dest.name)}</h3>
          <div style="font-size: 0.82rem; color: var(--ink-muted); margin-top: 4px; font-family: var(--font-mono);">
            GPS: ${dest.coords.lat.toFixed(4)}° N, ${dest.coords.lng.toFixed(4)}° E
          </div>
        </div>
      </div>

      <p style="margin: 0; font-size: 0.92rem; color: var(--ink-secondary);">${escapeHtml(dest.tagline)}</p>

      <div class="route-connector-box">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
          <strong style="font-size: 0.86rem;">1. Choose Your Starting Location</strong>
          <span style="font-size: 0.76rem; color: var(--accent-terracotta); font-weight: 600;">${escapeHtml(distKm)}</span>
        </div>

        <div class="origin-pills">
          ${DATA.presetOrigins
            .map((p) => {
              const disabledLabel = p.id === "gps" && !state.userCoords ? " (Tap to Detect)" : "";
              return `<button type="button" class="origin-pill ${state.originMode === p.id ? "is-active" : ""}" data-origin="${escapeHtml(p.id)}">${escapeHtml(p.label)}${disabledLabel}</button>`;
            })
            .join("")}
        </div>

        <div>
          <input
            type="text"
            id="hubCustomOriginInput"
            class="dock-control"
            style="height: 40px; font-size: 0.84rem; background: #fff;"
            placeholder="Or type any Sri Lankan hotel/city (e.g., Negombo, Bentota, Matale)..."
            value="${escapeHtml(state.originMode === "custom" ? state.customOrigin : "")}"
          />
        </div>

        <div style="font-size: 0.82rem; font-weight: 700; margin-top: 4px;">2. Travel Mode</div>
        <div class="travel-mode-row">
          <button type="button" class="mode-btn ${state.travelMode === "driving" ? "is-active" : ""}" data-mode="driving">Car / Taxi</button>
          <button type="button" class="mode-btn ${state.travelMode === "transit" ? "is-active" : ""}" data-mode="transit">Train / Bus</button>
          <button type="button" class="mode-btn ${state.travelMode === "walking" ? "is-active" : ""}" data-mode="walking">Walking</button>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 4px;">
          <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--accent" style="flex: 1;">
            Open Route in Google Maps &rarr;
          </a>
          <button type="button" class="btn btn--primary" data-open="${escapeHtml(dest.id)}">
            Full Guide &amp; Police Info
          </button>
        </div>
      </div>

      <div style="background: var(--bg-emerald-soft); border-radius: var(--radius-md); padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
        <div style="font-size: 0.84rem;">
          <strong style="color: var(--bg-emerald); display: block;">Nearest Police: ${escapeHtml(dest.police.stationName)}</strong>
          <span style="color: var(--ink-secondary); font-family: var(--font-mono); font-size: 0.8rem;">${escapeHtml(dest.police.phone)}</span>
        </div>
        <a href="${buildPoliceMapsUrl(dest.police.mapsQuery)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">
          Police Map
        </a>
      </div>
    `;

    const customInput = document.getElementById("hubCustomOriginInput");
    if (customInput) {
      customInput.addEventListener("input", (e) => {
        state.customOrigin = e.target.value;
        state.originMode = e.target.value.trim() ? "custom" : "colombo";
        const link = el.querySelector("a.btn--accent");
        if (link) link.href = buildGoogleMapsDirectionsUrl(dest.coords, state.travelMode, false);
        el.querySelectorAll(".origin-pill").forEach((pill) => pill.classList.remove("is-active"));
      });
    }
  }

  /* ========================================================================
     Render National Emergency & Police Directory Section
     ======================================================================== */
  function renderSafetyDirectory() {
    const cardsGrid = document.getElementById("emergencyCardsGrid");
    const tbody = document.getElementById("policeTableBody");

    if (cardsGrid) {
      cardsGrid.innerHTML = DATA.nationalEmergency
        .map(
          (item) => `
          <a href="${escapeHtml(item.tel)}" class="emg-card">
            <span class="emg-card__num">${escapeHtml(item.number)}</span>
            <span class="emg-card__title">${escapeHtml(item.title)}</span>
            <span class="emg-card__desc">${escapeHtml(item.desc)}</span>
          </a>`
        )
        .join("");
    }

    if (tbody) {
      tbody.innerHTML = DATA.destinations
        .filter(d => !d.databaseOnly)
        .map((d) => {
          const primaryPhone = d.police.phone.split("/")[0].trim();
          const telHref = `tel:${primaryPhone.replace(/[^+\d]/g, "")}`;
          return `
            <tr>
              <td>
                <strong style="cursor: pointer; text-decoration: underline;" data-open="${escapeHtml(d.id)}">${escapeHtml(d.name)}</strong>
                <div style="font-size: 0.75rem; color: var(--ink-inverse-muted);">${escapeHtml(d.region)}</div>
              </td>
              <td>
                <strong>${escapeHtml(d.police.stationName)}</strong>
                <div style="font-size: 0.76rem; color: var(--ink-inverse-muted);">${escapeHtml(d.police.address)}</div>
              </td>
              <td>
                <a class="phone-link" href="${escapeHtml(telHref)}">${escapeHtml(d.police.phone)}</a>
                ${d.police.oicMobile ? `<div style="font-size: 0.74rem; color: var(--ink-inverse-muted); margin-top: 2px;">${escapeHtml(d.police.oicMobile)}</div>` : ""}
              </td>
              <td style="font-size: 0.82rem; color: var(--ink-inverse-muted);">${escapeHtml(d.police.touristPolice)}</td>
              <td style="font-size: 0.82rem;">
                <strong>${escapeHtml(d.hospital.name)}</strong>
                <div style="font-size: 0.74rem; color: var(--ink-inverse-muted);">${escapeHtml(d.hospital.distance)}</div>
              </td>
              <td>
                <a href="${buildPoliceMapsUrl(d.police.mapsQuery)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm" style="color: #07221B;">
                  Route
                </a>
              </td>
            </tr>`;
        })
        .join("");
    }
  }

  /* ========================================================================
     Full Destination Dossier Modal
     ======================================================================== */
  function openDossier(id) {
    const dest = DATA.destinations.find((d) => d.id === id);
    if (!dest) return;

    state.openDossierId = id;
    state.activePhotoIndex = 0;

    const modal = document.getElementById("dossierModal");
    const titleEl = document.getElementById("dossierTitle");
    const badgeEl = document.getElementById("dossierSubtitlePill");
    const saveBtn = document.getElementById("dossierSaveBtn");
    const bodyEl = document.getElementById("dossierBody");

    const season = getSeasonStatus(dest, state.selectedMonth);
    const isSaved = state.savedIds.includes(dest.id);

    if (titleEl) titleEl.textContent = `${dest.name} · ${dest.sinhalaName}`;
    if (badgeEl) {
      badgeEl.className = `badge ${season.badgeClass}`;
      badgeEl.textContent = season.text;
    }
    if (saveBtn) {
      saveBtn.textContent = isSaved ? "Saved in Trip" : "Save to Trip";
      saveBtn.onclick = () => {
        toggleSave(dest.id);
        saveBtn.textContent = state.savedIds.includes(dest.id) ? "Saved in Trip" : "Save to Trip";
      };
    }

    if (dest.databaseOnly) {
      bodyEl.innerHTML = `<div class="dossier-card"><img style="width:100%;max-height:360px;object-fit:cover" src="${escapeHtml(dest.photos[0].src)}" alt="${escapeHtml(dest.name)}"><h3>${escapeHtml(dest.name)}</h3><p>${escapeHtml(dest.summary)}</p><p>District: ${escapeHtml(dest.region)}</p><p>Difficulty: ${escapeHtml(dest.difficulty)}</p><p>Tickets: ${escapeHtml(dest.essentialInfo.entryFee)}</p><p>Opening hours: ${escapeHtml(dest.essentialInfo.openingHours)}</p><p>Emergency contact (as entered): ${escapeHtml(dest.emergency)}</p><p>Verified GPS, season, police and hospital details are not available.</p><a class="btn btn--primary" target="_blank" rel="noopener noreferrer" href="${escapeHtml(dest.mapUrl || buildGoogleMapsDirectionsUrl(dest.name + ", " + dest.region + ", Sri Lanka", "driving", true))}">Open Google Maps</a></div>`;
      modal.classList.add("is-open"); document.body.style.overflow = "hidden";
      history.replaceState(null, "", `#place/${dest.id}`); return;
    }
    const monthCellsHtml = DATA.months
      .map((m) => {
        let cls = "season-cell--monsoon";
        if (dest.season.peakMonths.includes(m.num)) cls = "season-cell--peak";
        else if (dest.season.shoulderMonths.includes(m.num)) cls = "season-cell--shoulder";
        return `<div class="season-cell ${cls}" title="${escapeHtml(m.full)}">${escapeHtml(m.short)}</div>`;
      })
      .join("");

    const primaryPhone = dest.police.phone.split("/")[0].trim();
    const telHref = `tel:${primaryPhone.replace(/[^+\d]/g, "")}`;
    const embedUrl = `https://maps.google.com/maps?q=${dest.coords.lat},${dest.coords.lng}&z=12&output=embed`;

    bodyEl.innerHTML = `
      <!-- Photo Gallery -->
      <div class="dossier-gallery" id="secGallery">
        <div class="gallery-main">
          <img id="dossierMainPhoto" src="${escapeHtml(dest.photos[0].src)}" alt="${escapeHtml(dest.name)}" />
          <div class="gallery-caption" id="dossierPhotoCaption">${escapeHtml(dest.photos[0].caption)}</div>
        </div>
        <div class="gallery-thumbs">
          ${dest.photos
            .map(
              (p, idx) => `
              <button type="button" class="gallery-thumb ${idx === 0 ? "is-active" : ""}" data-photo-idx="${idx}">
                <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption)}" />
              </button>`
            )
            .join("")}
        </div>
      </div>

      <!-- Quick Jump Sub-Navigation -->
      <div class="dossier-nav">
        <a href="#secSeason" class="dossier-tab-btn is-active">Best Season &amp; Weather</a>
        <a href="#secTransport" class="dossier-tab-btn">How to Get There</a>
        <a href="#secMaps" class="dossier-tab-btn">Google Maps from My Location</a>
        <a href="#secPolice" class="dossier-tab-btn">Police Station &amp; Hospital</a>
        <a href="#secEssentials" class="dossier-tab-btn">Tickets, Etiquette &amp; Alerts</a>
      </div>

      <div class="dossier-grid">
        <!-- Left Column: Editorial, Season, Transport & Essentials -->
        <div>
          <div class="dossier-card">
            <span class="section-eyebrow">${escapeHtml(dest.region)} · ${escapeHtml(dest.category)}</span>
            <p style="font-size: 1.02rem; line-height: 1.65; margin: 6px 0 14px;">${escapeHtml(dest.summary)}</p>
            <div class="info-kv-grid">
              <div class="info-kv">
                <div class="info-kv__label">Climate / Elevation</div>
                <div class="info-kv__value">${escapeHtml(dest.climate)}</div>
              </div>
              <div class="info-kv">
                <div class="info-kv__label">Recommended Stay</div>
                <div class="info-kv__value">${escapeHtml(dest.duration)}</div>
              </div>
            </div>
          </div>

          <div class="dossier-card" id="secSeason">
            <h3>Season &amp; Best Time Period</h3>
            <p style="margin: 0 0 8px; font-weight: 700; color: var(--bg-emerald);">Best Window: ${escapeHtml(dest.season.bestPeriodLabel)}</p>
            <div class="season-bar">${monthCellsHtml}</div>
            <p style="margin: 8px 0 10px; font-size: 0.88rem; color: var(--ink-secondary);">${escapeHtml(dest.season.monsoonNote)}</p>
            <div style="background: var(--accent-gold-soft); border-radius: var(--radius-md); padding: 12px 14px; font-size: 0.86rem;">
              <strong>Local Timing Tip:</strong> ${escapeHtml(dest.season.tips)}
            </div>
          </div>

          <div class="dossier-card" id="secTransport">
            <h3>How to Get to ${escapeHtml(dest.name)}</h3>
            <div class="info-kv-grid" style="margin-bottom: 14px;">
              <div class="info-kv">
                <div class="info-kv__label">From Colombo</div>
                <div class="info-kv__value">${escapeHtml(dest.transport.distanceFromColombo)} (${escapeHtml(dest.transport.driveTimeColombo)})</div>
              </div>
              <div class="info-kv">
                <div class="info-kv__label">From BIA Airport (CMB)</div>
                <div class="info-kv__value">${escapeHtml(dest.transport.driveTimeAirport)}</div>
              </div>
            </div>
            <div class="transport-list">
              ${dest.transport.modes
                .map(
                  (m) => `
                  <div class="transport-item">
                    <div class="transport-item__head">
                      <span>${escapeHtml(m.mode)}</span>
                      <span style="color: var(--accent-terracotta);">${escapeHtml(m.duration)}</span>
                    </div>
                    <p>${escapeHtml(m.details)}</p>
                  </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="dossier-card" id="secEssentials">
            <h3>Important Visitor Information &amp; Safety</h3>
            <div class="info-kv-grid" style="margin-bottom: 14px;">
              <div class="info-kv">
                <div class="info-kv__label">Entry Fees &amp; Tickets</div>
                <div class="info-kv__value" style="font-weight: 500;">${escapeHtml(dest.essentialInfo.entryFee)}</div>
              </div>
              <div class="info-kv">
                <div class="info-kv__label">Opening Hours</div>
                <div class="info-kv__value" style="font-weight: 500;">${escapeHtml(dest.essentialInfo.openingHours)}</div>
              </div>
              <div class="info-kv">
                <div class="info-kv__label">Dress Code &amp; Gear</div>
                <div class="info-kv__value" style="font-weight: 500;">${escapeHtml(dest.essentialInfo.dressCode)}</div>
              </div>
              <div class="info-kv">
                <div class="info-kv__label">4G Signal &amp; ATMs</div>
                <div class="info-kv__value" style="font-weight: 500;">${escapeHtml(dest.essentialInfo.connectivity)}</div>
              </div>
            </div>

            <strong style="font-size: 0.86rem;">Essential Packing Checklist:</strong>
            <ul class="bullet-list">
              ${dest.essentialInfo.packing.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
            </ul>

            <strong style="font-size: 0.86rem; display: block; margin-top: 14px; color: var(--status-monsoon-ink);">Local Safety &amp; Scam Advisories:</strong>
            <ul class="bullet-list">
              ${dest.essentialInfo.safetyAlerts.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <!-- Right Column: Live Google Maps Connector + Police Station & Hospital -->
        <div>
          <div class="dossier-card" id="secMaps">
            <h3>Live Google Maps Route</h3>
            <div id="dossierRouteBox"></div>
            <div style="margin-top: 14px;">
              <iframe
                class="map-embed-frame"
                title="Google Map of ${escapeHtml(dest.name)}"
                src="${embedUrl}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <div style="font-size: 0.74rem; color: var(--ink-muted); margin-top: 6px; font-family: var(--font-mono);">
                Coordinates: ${dest.coords.lat.toFixed(4)}° N, ${dest.coords.lng.toFixed(4)}° E
              </div>
            </div>
          </div>

          <div class="police-dossier-card" id="secPolice">
            <h3>Nearest Police Station &amp; Emergency</h3>
            <div class="police-kv">
              <div class="police-kv-row">
                <span class="label">Jurisdiction Police Station</span>
                <strong>${escapeHtml(dest.police.stationName)}</strong>
                <span style="font-size: 0.82rem; color: var(--ink-inverse-muted);">${escapeHtml(dest.police.address)}</span>
              </div>
              <div class="police-kv-row">
                <span class="label">Station Direct Telephone</span>
                <a class="phone-link" href="${escapeHtml(telHref)}" style="font-size: 1rem;">${escapeHtml(dest.police.phone)}</a>
                ${dest.police.oicMobile ? `<span style="font-size: 0.8rem; color: #F2CB82;">OIC / Patrol: ${escapeHtml(dest.police.oicMobile)}</span>` : ""}
              </div>
              <div class="police-kv-row">
                <span class="label">Tourist Police Support</span>
                <span>${escapeHtml(dest.police.touristPolice)}</span>
              </div>
              <div class="police-kv-row">
                <span class="label">Nearest Major Hospital</span>
                <strong>${escapeHtml(dest.hospital.name)}</strong>
                <span style="font-size: 0.8rem; color: var(--ink-inverse-muted);">${escapeHtml(dest.hospital.distance)} — ${escapeHtml(dest.hospital.notes)}</span>
              </div>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px;">
              <a href="${buildPoliceMapsUrl(dest.police.mapsQuery)}" target="_blank" rel="noopener noreferrer" class="btn btn--accent btn--sm" style="flex: 1;">
                Directions to Police Station
              </a>
              <a href="tel:1912" class="btn btn--outline btn--sm" style="color: #07221B;">
                Dial 1912
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    renderDossierRouteBox(dest);

    // Wire photo gallery thumbnails
    bodyEl.querySelectorAll("[data-photo-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.photoIdx);
        state.activePhotoIndex = idx;
        const mainImg = document.getElementById("dossierMainPhoto");
        const cap = document.getElementById("dossierPhotoCaption");
        if (mainImg) mainImg.src = dest.photos[idx].src;
        if (cap) cap.textContent = dest.photos[idx].caption;
        bodyEl.querySelectorAll("[data-photo-idx]").forEach((b, i) => {
          b.classList.toggle("is-active", i === idx);
        });
      });
    });

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (window.location.hash !== `#place/${dest.id}`) {
      history.replaceState(null, "", `#place/${dest.id}`);
    }
  }

  function renderDossierRouteBox(dest) {
    const box = document.getElementById("dossierRouteBox");
    if (!box || !dest || dest.databaseOnly) return;

    const originInfo = getActiveOriginLabelAndCoords();
    const km = originInfo.coords ? Math.round(haversineKm(originInfo.coords, dest.coords)) : null;

    box.innerHTML = `
      <div class="route-connector-box" style="padding: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span style="font-size: 0.8rem; font-weight: 700;">From: ${escapeHtml(originInfo.label)}</span>
          ${km !== null ? `<span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent-terracotta); font-weight: 700;">~${km} km</span>` : ""}
        </div>

        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button type="button" class="btn btn--primary btn--sm" id="dossierGpsBtn" style="flex: 1;">
            Use My GPS Location
          </button>
          <select id="dossierOriginSelect" class="dock-control" style="height: 36px; flex: 1; font-size: 0.8rem;">
            ${DATA.presetOrigins
              .map(
                (p) =>
                  `<option value="${escapeHtml(p.id)}" ${state.originMode === p.id ? "selected" : ""}>${escapeHtml(p.label)}</option>`
              )
              .join("")}
            <option value="custom" ${state.originMode === "custom" ? "selected" : ""}>Custom City...</option>
          </select>
        </div>

        <input
          type="text"
          id="dossierCustomOrigin"
          class="dock-control"
          style="height: 36px; font-size: 0.82rem; background: #fff; ${state.originMode === "custom" ? "" : "display:none;"}"
          placeholder="Type starting city or hotel in Sri Lanka..."
          value="${escapeHtml(state.customOrigin)}"
        />

        <div class="travel-mode-row">
          <button type="button" class="mode-btn ${state.travelMode === "driving" ? "is-active" : ""}" data-dossier-mode="driving">Car</button>
          <button type="button" class="mode-btn ${state.travelMode === "transit" ? "is-active" : ""}" data-dossier-mode="transit">Transit</button>
          <button type="button" class="mode-btn ${state.travelMode === "walking" ? "is-active" : ""}" data-dossier-mode="walking">Walk</button>
        </div>

        <a
          id="dossierMapsLaunch"
          href="${buildGoogleMapsDirectionsUrl(dest.coords, state.travelMode, false)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--accent"
          style="width: 100%;"
        >
          Navigate with Google Maps &rarr;
        </a>
      </div>
    `;

    const gpsBtn = document.getElementById("dossierGpsBtn");
    if (gpsBtn) gpsBtn.addEventListener("click", () => detectUserLocation());

    const sel = document.getElementById("dossierOriginSelect");
    if (sel) {
      sel.addEventListener("change", (e) => {
        state.originMode = e.target.value;
        if (state.originMode === "gps" && !state.userCoords) {
          detectUserLocation();
          return;
        }
        renderDossierRouteBox(dest);
      });
    }

    const customInp = document.getElementById("dossierCustomOrigin");
    if (customInp) {
      customInp.addEventListener("input", (e) => {
        state.customOrigin = e.target.value;
        const launch = document.getElementById("dossierMapsLaunch");
        if (launch) launch.href = buildGoogleMapsDirectionsUrl(dest.coords, state.travelMode, false);
      });
    }

    box.querySelectorAll("[data-dossier-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.travelMode = btn.dataset.dossierMode;
        renderDossierRouteBox(dest);
      });
    });
  }

  function closeDossier() {
    const modal = document.getElementById("dossierModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    state.openDossierId = null;
    if (window.location.hash.startsWith("#place/")) {
      history.replaceState(null, "", "#destinations");
    }
  }

  /* ========================================================================
     Saved Trip Shortlist
     ======================================================================== */
  function toggleSave(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx >= 0) {
      state.savedIds.splice(idx, 1);
      showToast("Removed from your saved Sri Lanka trip.");
    } else {
      state.savedIds.push(id);
      showToast("Saved to My Sri Lanka Trip shortlist!");
    }
    persistSavedIds();
    updateShortlistUI();
    renderDestinations();
  }

  function updateShortlistUI() {
    const countEl = document.getElementById("shortlistCount");
    const bodyEl = document.getElementById("drawerBody");
    if (countEl) countEl.textContent = String(state.savedIds.length);

    if (!bodyEl) return;
    const saved = state.savedIds
      .map((id) => DATA.destinations.find((d) => d.id === id))
      .filter(Boolean);

    if (!saved.length) {
      bodyEl.innerHTML = `
        <div style="text-align: center; padding: 40px 16px; color: var(--ink-secondary);">
          <p style="margin: 0 0 8px; font-weight: 600;">Your trip shortlist is empty.</p>
          <p style="margin: 0; font-size: 0.86rem;">Tap the bookmark icon on any destination card to gather routes, seasons, and police contacts for printing.</p>
        </div>`;
      return;
    }

    bodyEl.innerHTML = saved
      .map(
        (d) => `
        <div class="shortlist-item">
          <img src="${escapeHtml(d.photos[0].src)}" alt="${escapeHtml(d.name)}" />
          <div style="flex: 1; min-width: 0;">
            <strong style="display: block; cursor: pointer;" data-open="${escapeHtml(d.id)}">${escapeHtml(d.name)}</strong>
            <div style="font-size: 0.76rem; color: var(--status-peak-ink); font-weight: 600;">Best: ${escapeHtml(d.season.bestPeriodLabel)}</div>
            <div style="font-size: 0.74rem; color: var(--ink-muted); font-family: var(--font-mono);">Police: ${escapeHtml(d.police.phone.split("/")[0].trim())}</div>
          </div>
          <button type="button" class="btn btn--outline btn--sm" data-save="${escapeHtml(d.id)}" title="Remove">Remove</button>
        </div>`
      )
      .join("");
  }

  function resetFilters() {
    state.search = "";
    state.category = "All";
    state.selectedMonth = 0;
    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.value = "";
    renderFilters();
    renderDestinations();
  }

  /* ========================================================================
     Event Wiring & Initialization
     ======================================================================== */
  function init() {
    renderFilters();
    renderDestinations();
    renderMapPins();
    renderMapInspector();
    renderSafetyDirectory();
    updateShortlistUI();

    // Scroll sticky shadow
    window.addEventListener("scroll", () => {
      const hdr = document.getElementById("siteHeader");
      if (hdr) hdr.classList.toggle("is-scrolled", window.scrollY > 24);
    });

    // Search & Filters
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.search = e.target.value;
        renderDestinations();
      });
    }

    const catSelect = document.getElementById("categorySelect");
    if (catSelect) {
      catSelect.addEventListener("change", (e) => {
        state.category = e.target.value;
        renderFilters();
        renderDestinations();
      });
    }

    const monthSelect = document.getElementById("monthSelect");
    if (monthSelect) {
      monthSelect.addEventListener("change", (e) => {
        state.selectedMonth = Number(e.target.value);
        renderFilters();
        renderDestinations();
      });
    }

    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    // Delegated clicks across page
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.category = catBtn.dataset.cat;
        renderFilters();
        renderDestinations();
        return;
      }

      const monthBtn = e.target.closest("[data-month]");
      if (monthBtn) {
        state.selectedMonth = Number(monthBtn.dataset.month);
        renderFilters();
        renderDestinations();
        return;
      }

      const saveBtn = e.target.closest("[data-save]");
      if (saveBtn) {
        e.stopPropagation();
        toggleSave(saveBtn.dataset.save);
        return;
      }

      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        const drawer = document.getElementById("shortlistDrawer");
        if (drawer) drawer.classList.remove("is-open");
        openDossier(openBtn.dataset.open);
        return;
      }

      const pinBtn = e.target.closest("[data-map-pin]");
      if (pinBtn) {
        state.activeMapId = pinBtn.dataset.mapPin;
        renderMapPins();
        renderMapInspector();
        return;
      }

      const originBtn = e.target.closest("[data-origin]");
      if (originBtn) {
        const nextOrigin = originBtn.dataset.origin;
        if (nextOrigin === "gps" && !state.userCoords) {
          detectUserLocation();
          return;
        }
        state.originMode = nextOrigin;
        renderMapInspector();
        return;
      }

      const modeBtn = e.target.closest("[data-mode]");
      if (modeBtn) {
        state.travelMode = modeBtn.dataset.mode;
        renderMapInspector();
        return;
      }

      const footerCat = e.target.closest("[data-filter-cat]");
      if (footerCat) {
        state.category = footerCat.dataset.filterCat;
        renderFilters();
        renderDestinations();
      }
    });

    // GPS buttons
    const headerGpsBtn = document.getElementById("headerGpsBtn");
    const hubGpsTrigger = document.getElementById("hubGpsTrigger");
    if (headerGpsBtn) headerGpsBtn.addEventListener("click", () => detectUserLocation());
    if (hubGpsTrigger) hubGpsTrigger.addEventListener("click", () => detectUserLocation());

    // Language toggle
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    if (mobileMenuBtn && mainNav) {
      mobileMenuBtn.addEventListener("click", () => {
        const open = mainNav.classList.toggle("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", String(open));
      });
      mainNav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mainNav.classList.remove("is-open");
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Dossier modal close controls
    const closeDossierBtn = document.getElementById("closeDossierBtn");
    const dossierModal = document.getElementById("dossierModal");
    if (closeDossierBtn) closeDossierBtn.addEventListener("click", closeDossier);
    if (dossierModal) {
      dossierModal.addEventListener("click", (e) => {
        if (e.target === dossierModal) closeDossier();
      });
    }

    // Shortlist Drawer controls
    const openDrawerBtn = document.getElementById("openDrawerBtn");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    const drawer = document.getElementById("shortlistDrawer");
    const clearShortlistBtn = document.getElementById("clearShortlistBtn");

    if (openDrawerBtn && drawer) {
      openDrawerBtn.addEventListener("click", () => drawer.classList.add("is-open"));
    }
    if (closeDrawerBtn && drawer) {
      closeDrawerBtn.addEventListener("click", () => drawer.classList.remove("is-open"));
    }
    if (drawer) {
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) drawer.classList.remove("is-open");
      });
    }
    if (clearShortlistBtn) {
      clearShortlistBtn.addEventListener("click", () => {
        state.savedIds = [];
        persistSavedIds();
        updateShortlistUI();
        renderDestinations();
        showToast("Cleared saved trip shortlist.");
      });
    }

    // Escape key closes modal/drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDossier();
        if (drawer) drawer.classList.remove("is-open");
      }
    });

    // Deep link handling (#place/sigiriya)
    if (window.location.hash.startsWith("#place/")) {
      const targetId = window.location.hash.replace("#place/", "").trim();
      if (targetId) openDossier(targetId);
    }
  }

  async function loadDatabaseDestinations() {
    try {
      const db = window.supabase.createClient("https://eyrrzxjkujtemhexbxyc.supabase.co", "sb_publishable_rLudVBrWfDOrUKWgsEgCFA_wZs7mFZG", {auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
      const rows = [];
      for (let offset=0;;offset+=500) {
        const {data,error}=await db.from("destinations").select("*").order("id").range(offset,offset+499);
        if(error) throw error; rows.push(...data); if(data.length<500) break;
      }
      const unknown="Not available";
      const safeUrl = value => {if (!value) return ""; try {const u=new URL(value,location.href); return u.protocol==="https:" ? u.href : "";} catch {return "";}};
      const placeholder="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='100%25' height='100%25' fill='%23e5e7eb'/%3E%3C/svg%3E";
      for(const row of rows) {
        if(!row.name || DATA.destinations.some(d=>d.name.trim().toLowerCase()===row.name.trim().toLowerCase())) continue;
        const category=String(row.category||"Other");
        if(!DATA.categories.includes(category)) DATA.categories.push(category);
        DATA.destinations.push({id:String(row.id),databaseOnly:true,name:row.name,sinhalaName:"",region:row.district||unknown,category,summary:row.description||unknown,tagline:"",climate:unknown,coords:null,mapPin:null,photos:[{src:safeUrl(row.image_url)||placeholder,caption:row.name}],season:{bestPeriodLabel:unknown},transport:{distanceFromColombo:unknown,driveTimeColombo:unknown},police:{stationName:"Police details unavailable",phone:unknown},difficulty:row.difficulty_level||unknown,emergency:row.emergency_contact||unknown,mapUrl:safeUrl(row.map_url),essentialInfo:{entryFee:`Local: ${row.local_price ?? unknown} | Foreign: ${row.foreign_price ?? unknown}`,openingHours:row.opening_hours||unknown}});
      }
      renderFilters(); renderDestinations(); updateShortlistUI();
      if(window.location.hash.startsWith("#place/") && !state.openDossierId) openDossier(window.location.hash.slice(7));
      console.log("Database destinations integrated:",rows.length);
    } catch(error) {console.error("Database destinations unavailable",error);}
  }
  document.addEventListener("DOMContentLoaded", () => {init(); loadDatabaseDestinations();});
})();
