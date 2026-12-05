
(async function () {
  try {
    const db = window.supabase.createClient(
      "https://eyrrzxjkujtemhexbxyc.supabase.co",
      "sb_publishable_rLudVBrWfDOrUKWgsEgCFA_wZs7mFZG"
    );

    const { data, error } = await db
      .from("destinations")
      .select("*")
      .order("name");

    if (error) throw error;
    if (!data.length) return;

    const grid = document.getElementById("destinationsGrid");
    if (!grid) return;

    const section = document.createElement("section");
    section.style.marginTop = "35px";

    const heading = document.createElement("h2");
    heading.textContent = "New Destinations";
    section.appendChild(heading);

    const cards = document.createElement("div");
    cards.style.cssText = `
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));
      gap:24px;
      margin-top:20px;
    `;

    function safeURL(value) {
      try {
        const url = new URL(value);
        return url.protocol === "https:" ? url.href : null;
      } catch {
        return null;
      }
    }

    data.forEach(place => {
      const card = document.createElement("article");

      card.style.cssText = `
        background:#fff;
        color:#24352e;
        border-radius:20px;
        overflow:hidden;
        border:1px solid #ddd;
        box-shadow:0 5px 15px rgba(0,0,0,0.08);
      `;

      const imageURL = safeURL(place.image_url);

      if (imageURL) {
        const image = document.createElement("img");
        image.src = imageURL;
        image.alt = place.name;
        image.loading = "lazy";
        image.style.cssText =
          "width:100%;height:210px;object-fit:cover;";
        image.onerror = () => image.remove();
        card.appendChild(image);
      }

      const body = document.createElement("div");
      body.style.padding = "22px";

      const title = document.createElement("h3");
      title.textContent = place.name;

      const location = document.createElement("p");
      location.textContent =
        "📍 " + place.district + " | " + place.category;

      const description = document.createElement("p");
      description.textContent = place.description || "";

      body.append(title, location, description);

      const info = document.createElement("div");
      info.style.cssText = `
        background:#f1f5ef;
        padding:15px;
        border-radius:12px;
        margin:15px 0;
      `;

      function addInfo(label, value) {
        const p = document.createElement("p");
        p.textContent = label + ": " + value;
        info.appendChild(p);
      }

      function price(value) {
        return value == null || value === ""
          ? "Not available"
          : "LKR " + value;
      }

      addInfo("Difficulty",
        place.difficulty_level || "Not available");

      addInfo("Local Ticket",
        price(place.local_price));

      addInfo("Foreign Ticket",
        price(place.foreign_price));

      addInfo("Opening Hours",
        place.opening_hours || "Not available");

      addInfo("Emergency Contact",
        place.emergency_contact || "Not available");

      body.appendChild(info);

      const maps = document.createElement("a");

      maps.href = safeURL(place.map_url) ||
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(place.name + " Sri Lanka");

      maps.target = "_blank";
      maps.rel = "noopener noreferrer";
      maps.textContent = "📍 Open Google Maps";

      maps.style.cssText = `
        display:block;
        background:#174c40;
        color:white;
        padding:12px;
        border-radius:25px;
        text-align:center;
        text-decoration:none;
        margin-top:15px;
      `;

      body.appendChild(maps);
      card.appendChild(body);
      cards.appendChild(card);
    });

    section.appendChild(cards);
    grid.after(section);

    console.log("Destination cards loaded:", data.length);

  } catch (error) {
    console.error("Supabase error:", error);
  }
})();
