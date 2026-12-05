/**
 * Travel Sri Lanka — Comprehensive Curated Destination & Safety Dataset
 * Coordinates, Police Stations, Hospitals, Seasons, and Transport Routes
 */

window.TSL_DATA = {
  nationalEmergency: [
    {
      number: "119",
      title: "Police Emergency",
      desc: "24/7 island-wide immediate police response for urgent threats, theft, or road accidents.",
      tel: "tel:119"
    },
    {
      number: "1912",
      title: "Sri Lanka Tourism Hotline",
      desc: "SLTDA 24/7 multilingual helpline connecting directly to the Tourist Police Division.",
      tel: "tel:1912"
    },
    {
      number: "1990",
      title: "Suwa Seriya Ambulance",
      desc: "Free government 24/7 emergency pre-hospital ambulance & paramedic dispatch island-wide.",
      tel: "tel:1990"
    },
    {
      number: "+94 11 242 1052",
      title: "Tourist Police HQ (Colombo)",
      desc: "No. 80 Galle Road, Colombo 03 · Secondary: +94 11 242 1451 · Disaster Mgmt: 117 · Fire: 110",
      tel: "tel:+94112421052"
    }
  ],

  presetOrigins: [
    { id: "gps", label: "My GPS Location", coords: null },
    { id: "colombo", label: "Colombo Fort", coords: { lat: 6.9344, lng: 79.8428 } },
    { id: "airport", label: "BIA Airport (CMB)", coords: { lat: 7.1808, lng: 79.8841 } },
    { id: "kandy", label: "Kandy City", coords: { lat: 7.2906, lng: 80.6337 } },
    { id: "galle", label: "Galle Fort", coords: { lat: 6.0258, lng: 80.2175 } },
    { id: "ella", label: "Ella Town", coords: { lat: 6.8667, lng: 81.0466 } }
  ],

  months: [
    { num: 1, short: "Jan", full: "January", note: "South/Hills Peak" },
    { num: 2, short: "Feb", full: "February", note: "All-Island Dry" },
    { num: 3, short: "Mar", full: "March", note: "Sunny & Clear" },
    { num: 4, short: "Apr", full: "April", note: "New Year & Warm" },
    { num: 5, short: "May", full: "May", note: "East Coast Starts" },
    { num: 6, short: "Jun", full: "June", note: "East Peak Surf" },
    { num: 7, short: "Jul", full: "July", note: "Perahera & East" },
    { num: 8, short: "Aug", full: "August", note: "Cultural & East" },
    { num: 9, short: "Sep", full: "September", note: "East / Transition" },
    { num: 10, short: "Oct", full: "October", note: "Inter-Monsoon" },
    { num: 11, short: "Nov", full: "November", note: "South Opens" },
    { num: 12, short: "Dec", full: "December", note: "South/Hills Peak" }
  ],

  categories: [
    "All",
    "Cultural Heritage",
    "Hill Country",
    "Beaches & Coast",
    "Wildlife & Safari",
    "Sacred Peaks"
  ],

  i18n: {
    en: {
      heroEyebrow: "Island Curated Travel Dossier · Dual-Monsoon Ready",
      heroTitle: "Discover the Timeless Soul of <em>Sri Lanka</em>",
      heroSubtitle: "Verified seasons, scenic rail & expressway routes, nearby police station contacts, essential safety intelligence, and one-tap Google Maps navigation from wherever you stand.",
      navDestinations: "Destinations",
      navSeasons: "Season Compass",
      navMap: "Route & Maps",
      navSafety: "Police & Safety",
      gpsButtonIdle: "Locate Me",
      gpsButtonActive: "GPS Active",
      searchPlaceholder: "Search places, surfing, leopards, trains, temples...",
      exploreGuide: "Explore Full Guide",
      directionsFromMe: "Google Maps Route",
      policeTitle: "Nearest Police & Tourist Safety",
      emergencyBannerLabel: "24/7 Island Emergency:"
    },
    si: {
      heroEyebrow: "ශ්‍රී ලංකා සංචාරක මාර්ගෝපදේශය · සෑම සෘතුවකටම සුදුසුයි",
      heroTitle: "සුන්දර <em>ශ්‍රී ලංකාවේ</em> සැඟවුණු අසිරිය විඳගන්න",
      heroSubtitle: "සංචාරයට හොඳම කාලවකවානු, ගමන් මාර්ග, ආසන්නතම පොලිස් ස්ථාන දුරකථන අංක, ආරක්ෂක තොරතුරු සහ ඔබ සිටින ස්ථානයේ සිට Google Maps මගින් සෘජු ගමන් මාර්ග.",
      navDestinations: "ගමනාන්ත",
      navSeasons: "කාලගුණ මාර්ගය",
      navMap: "සිතියම සහ මාර්ග",
      navSafety: "පොලිස් සහ ආරක්ෂාව",
      gpsButtonIdle: "මගේ ස්ථානය",
      gpsButtonActive: "GPS සක්‍රීයයි",
      searchPlaceholder: "සීගිරිය, ඇල්ල, දුම්රිය, වෙරළ හෝ වනෝද්‍යාන සොයන්න...",
      exploreGuide: "සම්පූර්ණ විස්තර",
      directionsFromMe: "Google Maps මාර්ගය",
      policeTitle: "ආසන්නතම පොලිස් ස්ථානය සහ ආරක්ෂාව",
      emergencyBannerLabel: "හදිසි ඇමතුම් 24/7:"
    }
  },

  destinations: [
    {
      id: "sigiriya",
      name: "Sigiriya Lion Rock",
      sinhalaName: "සීගිරිය (සිංහගිරි බලකොටුව)",
      region: "Matale District · Cultural Triangle",
      category: "Cultural Heritage",
      tagline: "5th-century sky citadel rising 200m above royal water gardens & jungle canopy.",
      summary: "King Kashyapa's UNESCO-listed rock fortress blends precision hydraulic gardens, vibrant 5th-century frescoes, the polished Mirror Wall, and sweeping 360° summit views across the Matale plains.",
      climate: "24°C – 33°C · Warm Dry Zone",
      duration: "Half Day (3–4 hrs)",
      coords: { lat: 7.9542, lng: 80.7558 },
      mapPin: { x: 56, y: 50, label: "Sigiriya" },
      photos: [
        {
          src: "assets/images/sigiriya-1.jpg",
          caption: "Iconic 200-meter granite citadel rising out of the Cultural Triangle forest."
        },
        {
          src: "assets/images/sigiriya-2.jpg",
          caption: "Panoramic sunrise-zone view of Sigiriya Rock Fortress from neighboring Pidurangala Rock."
        },
        {
          src: "assets/images/sigiriya-3.jpg",
          caption: "Ancient cave fresco paintings preserved inside Sigiriya's sheltered rock faces."
        }
      ],
      season: {
        peakMonths: [1, 2, 3, 4, 7, 8, 9],
        shoulderMonths: [5, 6, 12],
        monsoonMonths: [10, 11],
        bestPeriodLabel: "Jan – Apr & Jul – Sep",
        monsoonNote: "Affected mainly by the Northeast (Maha) inter-monsoon rains from Oct to mid-Dec. Dry and crisp during Jan–Apr and July–September.",
        tips: "Start climbing right when gates open at 6:30–7:00 AM to beat intense midday granite heat and tour-bus queues at the Lion Paws staircase."
      },
      transport: {
        distanceFromColombo: "170 km",
        driveTimeColombo: "3.5 – 4 hrs",
        driveTimeAirport: "3 – 3.5 hrs (from CMB)",
        modes: [
          {
            mode: "Car / Private Van",
            duration: "3.5 – 4 hrs",
            details: "Drive via Central Expressway (E04) toward Kurunegala, then A6 through Dambulla to Inamaluwa and Sigiriya Road."
          },
          {
            mode: "Train + Tuk-Tuk",
            duration: "4.5 – 5.5 hrs",
            details: "Take the Batticaloa/Trincomalee line train from Colombo Fort to Habarana Station (~4.5 hrs), then a 20-min tuk-tuk (15 km) to Sigiriya."
          },
          {
            mode: "Public Bus",
            duration: "4.5 – 5.5 hrs",
            details: "Board a Colombo–Dambulla or Colombo–Kaduruwela bus (Route 15/48), alight at Dambulla or Inamaluwa Junction, then take local bus/tuk-tuk (25 min)."
          }
        ]
      },
      police: {
        stationName: "Sigiriya Police Station",
        address: "Sigiriya Road, Kimbissa / Sigiriya, Matale District",
        phone: "+94 66 228 6222 / +94 66 223 1808",
        oicMobile: "+94 71 859 1093",
        touristPolice: "Sigiriya Tourist Police Unit (Near Rock Entrance): +94 66 493 0327",
        mapsQuery: "Sigiriya Police Station, Sri Lanka"
      },
      hospital: {
        name: "District Base Hospital – Dambulla",
        distance: "18 km (~25–30 mins)",
        notes: "Full 24/7 emergency & surgical care in Dambulla; small local dispensary at Kimbissa for minor first aid."
      },
      essentialInfo: {
        entryFee: "Foreign Adult: USD $35 · Foreign Child (6–12): USD $20 · SAARC Adult: USD $20 · Sri Lankan Citizens: ~LKR 120 (pay in LKR at gate).",
        openingHours: "Daily 6:30 AM – 5:30 PM (Tickets 7:00 AM – 5:00 PM; Museum 8:00 AM – 5:00 PM).",
        dressCode: "Lightweight breathable clothing & sturdy closed-toe walking shoes for ~1,200 steep iron & stone steps.",
        connectivity: "Strong 4G (Dialog/Mobitel) at entrance; ATMs located in Kimbissa & Dambulla (bring cash LKR for tuk-tuks/snacks).",
        packing: ["1.5L+ water per person", "Sunscreen & wide-brim hat", "Original passport (for SAARC discount)", "Grip footwear for wind-swept steps"],
        safetyAlerts: [
          "Wasps/hornets inhabit rock crevices near the Lion Paws—stay quiet and obey ranger silence signs.",
          "Decline unsolicited 'official guides' on the approach road; hire licensed CCF guides only at the ticket counter.",
          "Watch out for troop monkeys near steps; keep snacks hidden inside zipped bags."
        ]
      }
    },

    {
      id: "kandy",
      name: "Kandy & Temple of the Tooth",
      sinhalaName: "මහනුවර · ශ්‍රී දළදා මාලිගාව",
      region: "Central Province · Hill Capital",
      category: "Cultural Heritage",
      tagline: "Sri Lanka's royal hill capital encircling Kandy Lake and the Sacred Tooth Relic.",
      summary: "Nestled at 500m elevation among misty hills, Kandy preserves royal Kandyan architecture, sacred daily drum rituals at Sri Dalada Maligawa, Peradeniya Botanical Gardens, and traditional dance heritage.",
      climate: "20°C – 28°C · Mild Tropical Hills",
      duration: "1 – 2 Days",
      coords: { lat: 7.2936, lng: 80.6413 },
      mapPin: { x: 47, y: 61, label: "Kandy" },
      photos: [
        {
          src: "assets/images/kandy-1.jpg",
          caption: "Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) octagonal Patthirippuwa."
        },
        {
          src: "assets/images/kandy-2.jpg",
          caption: "Panorama across Kandy Lake and misty surrounding hills from Arthur's Seat."
        },
        {
          src: "assets/images/kandy-3.jpg",
          caption: "Fire dancers during Kandy's world-renowned Esala Perahera cultural pageant."
        }
      ],
      season: {
        peakMonths: [1, 2, 3, 4, 7, 8, 12],
        shoulderMonths: [5, 6, 9],
        monsoonMonths: [10, 11],
        bestPeriodLabel: "Dec – Apr & Jul – Aug (Esala Perahera)",
        monsoonNote: "Pleasant year-round temperatures; October and November bring heaviest inter-monsoon downpours.",
        tips: "July/August hosts the world-famous Esala Perahera festival (book hotels & viewing seats months ahead). Attend the 6:30 PM Puja ritual at the temple for drumming & ceremony."
      },
      transport: {
        distanceFromColombo: "115 km",
        driveTimeColombo: "3 – 3.5 hrs",
        driveTimeAirport: "2.5 – 3 hrs (from CMB)",
        modes: [
          {
            mode: "Scenic Train (Up-Country Line)",
            duration: "2.5 – 3 hrs",
            details: "Intercity Express trains depart Colombo Fort frequently to Kandy Station; reserve 1st/2nd class observation seats in advance."
          },
          {
            mode: "Car / Express Highway",
            duration: "3 hrs",
            details: "Via A1 Colombo–Kandy road passing through Kadugannawa Pass and Peradeniya."
          },
          {
            mode: "AC Intercity Bus",
            duration: "3 – 3.5 hrs",
            details: "Frequent Route 01 AC luxury coaches from Colombo Bastian Mawatha to Kandy Good Shed Bus Terminal."
          }
        ]
      },
      police: {
        stationName: "Kandy Police Headquarters",
        address: "Dalada Veediya / Kotugodella Veediya, Kandy",
        phone: "+94 81 222 2222 / +94 81 222 2226",
        oicMobile: "+94 71 859 1045",
        touristPolice: "Kandy Tourist Police Unit (Near Clock Tower): +94 81 383 7392 / +94 81 222 2222",
        mapsQuery: "Kandy Police Station, Sri Lanka"
      },
      hospital: {
        name: "National Hospital Kandy & Peradeniya Teaching Hospital",
        distance: "1.5 km from Temple (5–10 mins)",
        notes: "Major national tertiary hospital plus private Suwasevana & Asiri Hospitals nearby."
      },
      essentialInfo: {
        entryFee: "Foreign Adult: ~LKR 3,000 · SAARC / Thailand / Myanmar: ~LKR 2,500 · Includes Dalada Museum & World Buddhist Museum.",
        openingHours: "5:30 AM – 8:00 PM daily. Puja times: 5:30–7:00 AM, 9:30–11:00 AM, 6:30–8:00 PM.",
        dressCode: "Strict temple modesty required: shoulders and knees must be fully covered (no shorts, sleeveless tops, or hats). Shoes are checked at entrance.",
        connectivity: "Excellent 4G/5G coverage, abundant ATMs, banks, and pharmacies along Dalada Veediya.",
        packing: ["Shawl or sarong for temple entry", "Clean socks (stone floors can get warm/damp)", "Light evening sweater & foldable umbrella"],
        safetyAlerts: [
          "Avoid street touts offering 'cheap gem deals' or leading you to unverified spice/gem shops.",
          "Pay the small official shoe-keeper tip (~LKR 50–100) only at the authorized temple shoe counter.",
          "Watch belongings in crowded Esala Perahera processions and around Kandy central market."
        ]
      }
    },

    {
      id: "ella",
      name: "Ella & Nine Arch Bridge",
      sinhalaName: "ඇල්ල · ආරුක්කු නවයේ පාලම",
      region: "Badulla District · Uva Highlands",
      category: "Hill Country",
      tagline: "Cloud-kissed tea ridges, stone railway viaducts, and panoramic mountain trails.",
      summary: "A backpacker and boutique-luxury haven in the Uva hills famous for the iconic Nine Arch Bridge at Demodara, sunrise hikes up Little Adam's Peak and Ella Rock, and Ravana Falls.",
      climate: "17°C – 26°C · Cool Mountain Mist",
      duration: "2 – 3 Days",
      coords: { lat: 6.8760, lng: 81.0616 },
      mapPin: { x: 70, y: 73, label: "Ella" },
      photos: [
        {
          src: "assets/images/ella-1.jpg",
          caption: "Colonial-era Nine Arch Bridge surrounded by dense highland tea forest."
        },
        {
          src: "assets/images/ella-2.jpg",
          caption: "Panoramic sunrise ridge trail overlooking Little Adam's Peak & Ella Gap."
        },
        {
          src: "assets/images/ella-3.jpg",
          caption: "Ravana Falls and dramatic mountain cliffs framing the southern hill drop."
        }
      ],
      season: {
        peakMonths: [1, 2, 3, 4, 5],
        shoulderMonths: [6, 7, 8, 9, 12],
        monsoonMonths: [10, 11],
        bestPeriodLabel: "Jan – May (Peak Clear Views)",
        monsoonNote: "Sunny mornings with cool evenings Jan–May; afternoon mists common June–Sept; heavy rains Oct–Nov make Ella Rock trails slippery.",
        tips: "Verify daily train crossing times at Nine Arch Bridge (~9:30 AM, 11:30 AM, 3:30 PM, 5:30 PM — subject to railway schedule shifts)."
      },
      transport: {
        distanceFromColombo: "210 km",
        driveTimeColombo: "5.5 – 7 hrs",
        driveTimeAirport: "5.5 – 6.5 hrs",
        modes: [
          {
            mode: "Scenic Highland Train",
            duration: "3 hrs (from Nanu Oya) / 6.5 hrs (from Kandy)",
            details: "Board the iconic blue hill-country train from Kandy or Nanu Oya to Ella Station—ranked among the world's finest rail journeys."
          },
          {
            mode: "Car / Taxi via Southern Expressway",
            duration: "5.5 – 6.5 hrs",
            details: "Fastest road route from Colombo: Southern Expressway (E01) toward Mattala/Wellawaya, then climb up via Ella-Wellawaya road past Ravana Falls."
          },
          {
            mode: "Intercity Bus",
            duration: "6.5 – 7.5 hrs",
            details: "Bandarawela/Badulla buses (Route 99) or Wellawaya highway buses connecting into Ella town."
          }
        ]
      },
      police: {
        stationName: "Ella Police Station",
        address: "Ella Town / Passara–Wellawaya Main Road, Badulla District",
        phone: "+94 57 222 8522 / +94 57 222 8850",
        oicMobile: "+94 71 859 1524",
        touristPolice: "Regional Emergency: 1912 · Badulla Division HQ: +94 55 222 2222",
        mapsQuery: "Ella Police Station, Sri Lanka"
      },
      hospital: {
        name: "Base Hospital Diyatalawa / Provincial General Hospital Badulla",
        distance: "30 km (Diyatalawa ~45 mins) / 50 km (Badulla ~1.5 hrs)",
        notes: "Ella has a local Divisional Dispensary for basic first aid; serious cases transfer to Diyatalawa or Badulla."
      },
      essentialInfo: {
        entryFee: "Nine Arch Bridge & Little Adam's Peak: Free · Flying Ravana Zipline / Tea Factories: Paid separately.",
        openingHours: "Outdoor landmarks open daylight hours; visit Little Adam's Peak at 5:45 AM for sunrise.",
        dressCode: "Activewear, trail shoes with solid grip, and light rain shell / fleece for chilly mornings.",
        connectivity: "Good 4G in Ella town; signal drops on forested Ella Rock trail. Multiple ATMs on main street.",
        packing: ["Trail sneakers", "Leech socks (during rainy months)", "Headlamp for sunrise hikes", "Cash for local tuk-tuks"],
        safetyAlerts: [
          "NEVER stand on active railway tracks when a train approaches Nine Arch Bridge; step onto the bridge side pockets well early.",
          "For Ella Rock, download an offline GPS trail or hire a local guide—misleading turnoffs & tall grass near railway tracks confuse hikers.",
          "Check train line notices during heavy rains for potential highland rockfall delays."
        ]
      }
    },

    {
      id: "nuwara-eliya",
      name: "Nuwara Eliya & Horton Plains",
      sinhalaName: "නුවරඑළිය සහ හෝර්ටන් තැන්න",
      region: "Central Highlands · 1,868m – 2,300m",
      category: "Hill Country",
      tagline: "High-altitude cloud forests, World's End 880m cliff drop, and misty Ceylon tea estates.",
      summary: "Known as 'Little England' for its cool misty climate and colonial bungalows, paired with UNESCO World Heritage Horton Plains National Park—home to World's End escarpment, Baker's Falls, and endemic Sambar deer.",
      climate: "10°C – 20°C · Cool Alpine Cloud Forest",
      duration: "2 Days",
      coords: { lat: 6.8031, lng: 80.7979 },
      mapPin: { x: 52, y: 74, label: "N. Eliya" },
      photos: [
        {
          src: "assets/images/nuwara-eliya-1.jpg",
          caption: "Dramatic 880-meter sheer drop at World's End, Horton Plains National Park."
        },
        {
          src: "assets/images/nuwara-eliya-2.jpg",
          caption: "Terraced emerald Ceylon tea estates surrounding Nuwara Eliya town."
        },
        {
          src: "assets/images/nuwara-eliya-3.jpg",
          caption: "Gregory Lake and Baker's Falls amidst highland cloud forest."
        }
      ],
      season: {
        peakMonths: [1, 2, 3, 4, 8, 9],
        shoulderMonths: [5, 7, 12],
        monsoonMonths: [6, 10, 11],
        bestPeriodLabel: "Jan – Apr & Aug – Sep",
        monsoonNote: "Coldest nights Dec–Feb (can drop to 5–8°C). Cloud cover thickens May–July and Oct–Nov.",
        tips: "Enter Horton Plains gates right at 6:00 AM! Thick valley mist rolls across World's End by 9:30–10:00 AM almost daily, blocking the view completely."
      },
      transport: {
        distanceFromColombo: "170 km",
        driveTimeColombo: "4.5 – 5.5 hrs",
        driveTimeAirport: "4.5 – 5 hrs",
        modes: [
          {
            mode: "Train to Nanu Oya",
            duration: "4.5 – 6 hrs from Colombo (2.5 hrs from Kandy)",
            details: "Alight at Nanu Oya Station, then take a 20-min taxi/tuk-tuk up to Nuwara Eliya town (or arrange a 5:00 AM jeep/van transfer to Horton Plains)."
          },
          {
            mode: "Car / Private Driver",
            duration: "4.5 – 5 hrs",
            details: "Climb via Ginigathena / Hatton (A7) or Kandy / Ramboda Pass (A5) past Ramboda Falls and tea factories."
          },
          {
            mode: "Train to Pattipola / Ohiya",
            duration: "3 hrs from Kandy",
            details: "Budget trekkers can stay at Ohiya/Pattipola and take a short tuk-tuk to Horton Plains entrance."
          }
        ]
      },
      police: {
        stationName: "Nuwara Eliya Police Station",
        address: "Queen Elizabeth Drive / Town Centre, Nuwara Eliya",
        phone: "+94 52 222 2222 / +94 52 222 2226",
        oicMobile: "+94 71 859 1097",
        touristPolice: "Regional Police / 1912 Tourism Hotline · Pattipola Police Post near Horton Plains",
        mapsQuery: "Nuwara Eliya Police Station, Sri Lanka"
      },
      hospital: {
        name: "District General Hospital – Nuwara Eliya",
        distance: "2 km from town (~32 km from Horton Plains)",
        notes: "Modern multi-story government general hospital equipped for respiratory, altitude, and trauma emergencies."
      },
      essentialInfo: {
        entryFee: "Horton Plains Foreign Adult: ~USD $35–$45 total (conservation + service + VAT ~LKR 22,000–23,000). Paid in LKR/card at gate.",
        openingHours: "Horton Plains: Daily 6:00 AM – 6:00 PM (Last entry 3:00 PM; 9.5 km loop hike takes ~3.5 hours).",
        dressCode: "Warm layered fleece/jacket for dawn chill + windproof layer + hiking boots.",
        connectivity: "Good 4G in Nuwara Eliya; zero to patchy signal inside Horton Plains trail loop.",
        packing: ["Warm jacket (dawn temps ~8°C)", "Reusable water bottle (STRICT plastic ban inside park!)", "Sunblock & rain poncho", "Snacks unwrapped into reusable boxes"],
        safetyAlerts: [
          "Plastic bags, wrappers, and disposable water bottles are inspected and confiscated at Horton Plains gate—pack food in paper/reusable containers.",
          "Stay behind cliff edges at World's End; sudden gusts and mist reduce visibility near the 880m drop.",
          "Do not feed wild Sambar deer near the entrance parking."
        ]
      }
    },

    {
      id: "adams-peak",
      name: "Adam's Peak (Sri Pada)",
      sinhalaName: "ශ්‍රී පාදස්ථානය (සමනල කන්ද)",
      region: "Ratnapura / Nuwara Eliya Border · 2,243m",
      category: "Sacred Peaks",
      tagline: "Sacred 5,500-step night pilgrimage up Sri Lanka's conical holy mountain for sunrise.",
      summary: "Revered by Buddhists, Hindus, Christians, and Muslims alike, Sri Pada draws illuminated ribbons of night pilgrims climbing through cool mountain air to witness the iconic triangular shadow cast across the clouds at dawn.",
      climate: "6°C – 18°C · Cold Summit Winds",
      duration: "Overnight Hike (6–8 hrs round trip)",
      coords: { lat: 6.8094, lng: 80.4997 },
      mapPin: { x: 32, y: 76, label: "Sri Pada" },
      photos: [
        {
          src: "assets/images/adams-peak-1.jpg",
          caption: "Conical peak of Sri Pada piercing morning clouds above the central massif."
        },
        {
          src: "assets/images/adams-peak-2.jpg",
          caption: "Steep forested ascent toward the sacred summit temple of Sri Pada."
        },
        {
          src: "assets/images/adams-peak-3.jpg",
          caption: "Mountain valleys and tea hills unfolding below Adam's Peak."
        }
      ],
      season: {
        peakMonths: [12, 1, 2, 3, 4, 5],
        shoulderMonths: [11],
        monsoonMonths: [6, 7, 8, 9, 10],
        bestPeriodLabel: "Dec (Unduvap Poya) – May (Vesak Poya)",
        monsoonNote: "Official Pilgrimage Season runs Dec–May when path lights, tea stalls, and first-aid posts operate 24/7. Off-season (Jun–Oct) sees heavy rains, zero lights, leeches, and gale winds.",
        tips: "Begin climbing from Nallathanniya between 1:30 AM and 2:30 AM to reach the 2,243m summit before 6:00 AM sunrise. Avoid Poya full-moon weekends if you dislike standstill crowds."
      },
      transport: {
        distanceFromColombo: "145 km (to Nallathanniya)",
        driveTimeColombo: "4 – 4.5 hrs",
        driveTimeAirport: "4 hrs",
        modes: [
          {
            mode: "Train to Hatton + Bus/Tuk-Tuk",
            duration: "4.5 hrs rail + 1 hr road",
            details: "Take Colombo/Kandy train to Hatton Station, then local bus or tuk-tuk via Maskeliya directly to Nallathanniya base village."
          },
          {
            mode: "Car / Private Hire",
            duration: "4 – 4.5 hrs",
            details: "Via Avissawella – Kitulgala – Norton Bridge – Maskeliya to Nallathanniya parking."
          },
          {
            mode: "Pilgrimage Direct Bus",
            duration: "5 hrs (Peak Season)",
            details: "Seasonal direct CTB buses run from Colombo Pettah & Kandy directly to Nallathanniya during Dec–May."
          }
        ]
      },
      police: {
        stationName: "Nallathanniya Police Station",
        address: "Nallathanniya Town (Sri Pada Base Trailhead), Nuwara Eliya District",
        phone: "+94 52 205 5522",
        oicMobile: "24/7 Pilgrimage Police Posts along Nallathanniya trail during Dec–May",
        touristPolice: "Emergency 119 / 1912 · Hatton Police Division: +94 51 222 2222",
        mapsQuery: "Nallathanniya Police Station, Sri Lanka"
      },
      hospital: {
        name: "Maskeliya Divisional Hospital / Dickoya Base Hospital",
        distance: "15 km to Maskeliya (~30 mins) · 32 km to Dickoya",
        notes: "Temporary Red Cross & volunteer medical first-aid huts operate along the steps during pilgrimage season."
      },
      essentialInfo: {
        entryFee: "Free (Voluntary temple donation optional; parking fee for vehicles at Nallathanniya).",
        openingHours: "Open 24 hours; illuminated trail & tea stalls active Dec–May.",
        dressCode: "Modest athletic layers: warm beanie, thermal jacket, and windbreaker for freezing summit wait while sweaty from the climb.",
        connectivity: "Dialog/Mobitel coverage along most of Nallathanniya trail; bring small LKR cash notes for trail tea stalls.",
        packing: ["Warm windproof jacket & beanie", "Headlamp/torch (essential off-peak)", "Walking pole / knee support for descent", "Electrolytes & energy snacks"],
        safetyAlerts: [
          "Descending ~5,500 concrete steps is harder on knees than climbing—pace carefully and use handrails.",
          "Do NOT attempt off-season (June–October) climbs without an experienced local guide due to lightning, fog, and slippery stairs.",
          "Respect sacred Buddhist shrine etiquette at the summit: remove footwear before entering the shrine terrace."
        ]
      }
    },

    {
      id: "galle-fort",
      name: "Galle Dutch Fort",
      sinhalaName: "ගාල්ල ලන්දේසි කොටුව",
      region: "Southern Province · Coastal Heritage",
      category: "Cultural Heritage",
      tagline: "16th-century UNESCO oceanfront citadel of coral ramparts, lighthouses, and cafés.",
      summary: "Built by the Portuguese and fortified by the Dutch in 1663, Galle Fort is a living UNESCO walled town where colonial mansions, artisan boutiques, Dutch Reformed churches, and golden-hour bastion walks meet the Indian Ocean.",
      climate: "26°C – 32°C · Coastal Tropical Breeze",
      duration: "Half Day – 1 Day",
      coords: { lat: 6.0258, lng: 80.2175 },
      mapPin: { x: 25, y: 90, label: "Galle" },
      photos: [
        {
          src: "assets/images/galle-1.jpg",
          caption: "Iconic white Galle Lighthouse overlooking Utrecht Bastion and ocean surf."
        },
        {
          src: "assets/images/galle-2.jpg",
          caption: "Sunset strolls along the historic coral-and-granite fort ramparts."
        },
        {
          src: "assets/images/galle-3.jpg",
          caption: "Cobblestone colonial streets, Dutch gables, and boutique cafés inside the fort."
        }
      ],
      season: {
        peakMonths: [12, 1, 2, 3, 4],
        shoulderMonths: [7, 8, 9, 11],
        monsoonMonths: [5, 6, 10],
        bestPeriodLabel: "Dec – Apr (Calm Seas & Blue Skies)",
        monsoonNote: "Southwest (Yala) monsoon brings rough seas & rain May–July and Oct–Nov, though fort cafés & museums remain atmospheric year-round.",
        tips: "Walk the Flag Rock to Lighthouse ramparts between 4:45 PM and 6:15 PM for the island's best ocean sunset."
      },
      transport: {
        distanceFromColombo: "125 km",
        driveTimeColombo: "1.5 – 2 hrs",
        driveTimeAirport: "2 – 2.5 hrs (via E01 Expressway)",
        modes: [
          {
            mode: "Southern Expressway (E01) Car / Bus",
            duration: "1 hr 45 mins – 2 hrs",
            details: "Fastest connection in Sri Lanka! Take E01 highway from Colombo/Kottawa directly to Pinnaduwa or Galle Exit, or catch luxury Highway Buses from Makumbura/Maharagama."
          },
          {
            mode: "Coastal Railway Train",
            duration: "2 – 2.5 hrs",
            details: "Scenic oceanfront train from Colombo Fort directly to Galle Railway Station (just a 5-min walk to the Fort Main Gate)."
          }
        ]
      },
      police: {
        stationName: "Galle Police Station & Southern Tourist Police",
        address: "Fort / Wakwella Road Precinct, Galle 80000",
        phone: "+94 91 222 2222 / +94 91 223 3333",
        oicMobile: "Galle Harbour & Fort patrols active daily",
        touristPolice: "Southern Tourist Police Unit (Galle): +94 91 227 5554",
        mapsQuery: "Galle Police Station, Sri Lanka"
      },
      hospital: {
        name: "Teaching Hospital Karapitiya / Ruhunu & Asiri Private Hospitals",
        distance: "4 km (~12 mins)",
        notes: "Karapitiya is one of Sri Lanka's largest national tertiary hospitals; private Asiri & Ruhunu Hospitals offer rapid tourist clinics."
      },
      essentialInfo: {
        entryFee: "Galle Fort Streets & Ramparts: Free · Galle National / Maritime Museums: ~LKR 1,000.",
        openingHours: "Fort open 24/7; Museums & shops generally 9:00 AM – 6:00 PM.",
        dressCode: "Breezy resort wear; sunglasses and UV protection for unshaded rampart walks.",
        connectivity: "High-speed 4G/5G, fiber Wi-Fi in cafés, multiple ATMs inside & outside the Fort gate.",
        packing: ["Sunhat & UV sunglasses", "Comfortable walking sandals", "Camera for sunset bastions", "Refillable water bottle"],
        safetyAlerts: [
          "Avoid swimming inside rough rocky coves directly under Fort bastions—use guarded Unawatuna/Jungle Beach instead.",
          "Watch footing on unfenced coral walls along Flag Rock during windy evenings.",
          "Confirm tuk-tuk fares upfront or use PickMe / Uber apps in Galle city."
        ]
      }
    },

    {
      id: "mirissa",
      name: "Mirissa & Whale Coast",
      sinhalaName: "මිරිස්ස · තල්මසුන් සහ වෙරළ තීරය",
      region: "Matara District · Deep South Coast",
      category: "Beaches & Coast",
      tagline: "Palm-crowned Coconut Tree Hill, turquoise bays, and blue whale marine safaris.",
      summary: "Mirissa blends golden crescent surf coves, sunrise views from Coconut Tree Hill, Parrot Rock tidepool climbs, and one of the world's premier migratory corridors for Blue Whales and Spinner Dolphins.",
      climate: "26°C – 32°C · Sunny Tropical Coast",
      duration: "2 – 3 Days",
      coords: { lat: 5.9483, lng: 80.4716 },
      mapPin: { x: 49, y: 96, label: "Mirissa" },
      photos: [
        {
          src: "assets/images/mirissa-1.jpg",
          caption: "Coconut Tree Hill headland overlooking the sweeping southern swell."
        },
        {
          src: "assets/images/mirissa-2.jpg",
          caption: "Mirissa crescent bay golden beach and surf break at dusk."
        },
        {
          src: "assets/images/mirissa-3.jpg",
          caption: "Offshore marine sanctuary frequented by Blue Whales and dolphins."
        }
      ],
      season: {
        peakMonths: [11, 12, 1, 2, 3, 4],
        shoulderMonths: [8, 9],
        monsoonMonths: [5, 6, 7, 10],
        bestPeriodLabel: "Nov – Apr (Whale Season & Swimmable Seas)",
        monsoonNote: "Southwest monsoon brings high surf and unsafe ocean swimming from May to October; whale boats cease operations during rough monsoon months.",
        tips: "For Coconut Tree Hill without crowds, arrive at 6:00 AM sunrise. Book ethical whale-watching boats that comply with DWC viewing distances."
      },
      transport: {
        distanceFromColombo: "150 km",
        driveTimeColombo: "2 – 2.5 hrs",
        driveTimeAirport: "2.5 – 3 hrs (via E01)",
        modes: [
          {
            mode: "Southern Expressway (E01)",
            duration: "2 – 2.5 hrs",
            details: "Drive E01 south to Kokmaduwa or Godagama (Matara) exit, then 20 mins along the A2 coastal road straight into Mirissa."
          },
          {
            mode: "Coastal Train + Tuk-Tuk",
            duration: "3 hrs",
            details: "Colombo Fort coastal line train to Weligama Station (7 km west) or Matara, then 10-min tuk-tuk to Mirissa."
          },
          {
            mode: "Highway Bus",
            duration: "2.5 – 3 hrs",
            details: "Expressway bus to Matara or Galle, connecting via Route 350 coastal bus right past Mirissa Beach."
          }
        ]
      },
      police: {
        stationName: "Weligama Police Station (Serving Mirissa)",
        address: "Matara Road, Weligama (7 km from Mirissa Beach)",
        phone: "+94 41 225 0222 / +94 41 225 0226",
        oicMobile: "Matara District Patrol: +94 41 222 2222",
        touristPolice: "Southern Tourist Police (Galle / Coastal Belt): +94 91 227 5554",
        mapsQuery: "Weligama Police Station, Sri Lanka"
      },
      hospital: {
        name: "District General Hospital – Matara / Asiri Hospital Matara",
        distance: "13 km (~20 mins east)",
        notes: "Matara General Hospital & private Asiri Matara handle trauma, marine stings, and urgent care."
      },
      essentialInfo: {
        entryFee: "Beaches & Coconut Tree Hill: Free · Whale-Watching Boat Safaris: ~USD $45–$75 per person.",
        openingHours: "Whale watching vessels depart Mirissa Fisheries Harbour at 6:30 AM sharp (3–5 hrs at sea).",
        dressCode: "Swimwear on beaches only (cover up before stepping onto main road or cafés).",
        connectivity: "Strong 4G coverage along A2 road; ATMs near Mirissa town and Weligama.",
        packing: ["Motion sickness tablets before boat trips", "Reef-safe sunscreen", "Aqua shoes near Secret Beach rocks", "Light dry bag"],
        safetyAlerts: [
          "Respect strong ocean rip currents; never swim alone at Secret Beach or during red-flag surf.",
          "Take seasickness medication 45 minutes prior to whale-watching departures if prone to motion sickness.",
          "Choose licensed, safety-vest-equipped whale operators rather than overcrowded discount hawkers."
        ]
      }
    },

    {
      id: "yala",
      name: "Yala National Park",
      sinhalaName: "යාල ජාතික වනෝද්‍යානය",
      region: "Hambantota / Monaragala · Southeast Wilds",
      category: "Wildlife & Safari",
      tagline: "World's highest density of wild Sri Lankan leopards, elephants, and sloth bears.",
      summary: "Bordering the Indian Ocean in Sri Lanka's arid southeast, Yala National Park protects monsoon dry scrub, granite outcrops, and coastal lagoons teeming with leopards, Asian elephants, mugger crocodiles, and sloth bears.",
      climate: "26°C – 35°C · Arid Dry Scrubland",
      duration: "1 – 2 Days (Dawn & Dusk Safaris)",
      coords: { lat: 6.3667, lng: 81.5167 },
      mapPin: { x: 78, y: 85, label: "Yala" },
      photos: [
        {
          src: "assets/images/yala-1.jpg",
          caption: "Elusive Sri Lankan Leopard patrolling granite outcrops in Yala Block 1."
        },
        {
          src: "assets/images/yala-2.jpg",
          caption: "Wild Asian elephant herds crossing coastal waterholes and grasslands."
        },
        {
          src: "assets/images/yala-3.jpg",
          caption: "Sun-baked scrub forests and tidal lagoons bordering the southeast coast."
        }
      ],
      season: {
        peakMonths: [2, 3, 4, 5, 6, 7],
        shoulderMonths: [1, 8, 11, 12],
        monsoonMonths: [9, 10],
        bestPeriodLabel: "Feb – Jul (Dry Waterhole Sightings)",
        monsoonNote: "IMPORTANT: Yala Block 1 & 2 typically close annually from mid-September to mid-October for wildlife drought recovery (Blocks 3–6 via Galge gate often remain open).",
        tips: "Book a 5:30 AM gate-entry 4x4 safari (or full-day expedition) when big cats patrol sandy tracks in cool dawn light. Consider quieter Block 5/Galge to avoid jeep congestion."
      },
      transport: {
        distanceFromColombo: "290 km (to Tissamaharama / Palatupana)",
        driveTimeColombo: "4.5 – 5 hrs",
        driveTimeAirport: "4.5 – 5 hrs",
        modes: [
          {
            mode: "Southern Expressway + Mattala Link",
            duration: "4.5 – 5 hrs",
            details: "Take E01 Expressway all the way past Hambantota to Mattala/Andarawewa exit, then 30 mins to Tissamaharama or Kirinda safari base."
          },
          {
            mode: "From Ella / Hill Country",
            duration: "2 – 2.5 hrs",
            details: "Scenic descent down Wellawaya–Thanamalwila road straight to Tissamaharama."
          },
          {
            mode: "Authorized 4x4 Safari Jeep",
            duration: "Mandatory inside park",
            details: "Private passenger cars cannot enter safari tracks; book a DWC-registered 4x4 safari jeep via Tissamaharama/Kirinda hotels."
          }
        ]
      },
      police: {
        stationName: "Tissamaharama Police Station (Serving Yala)",
        address: "Kataragama Road, Tissamaharama, Hambantota District",
        phone: "+94 47 223 7222 / +94 47 223 7233",
        oicMobile: "+94 71 859 1505",
        touristPolice: "Kataragama / Yala Sector Police & 1912 Tourism Helpline",
        mapsQuery: "Tissamaharama Police Station, Sri Lanka"
      },
      hospital: {
        name: "District General Hospital – Hambantota (plus Tissa Base Hospital)",
        distance: "32 km to Hambantota (~40 mins) / Base stabilization in Tissa town",
        notes: "Hambantota General Hospital provides modern emergency & surgical units."
      },
      essentialInfo: {
        entryFee: "DWC Foreign Park Permit (~USD $35–$45/person including fees & VAT) + private 4x4 jeep hire (~LKR 15,000–25,000/half-day).",
        openingHours: "Daily 6:00 AM – 6:00 PM (Morning safari 6:00–10:30 AM; Afternoon 2:30–6:00 PM).",
        dressCode: "Neutral earthy colors (khaki, olive, beige), scarf/buff against dusty red jeep tracks.",
        connectivity: "Good 4G in Tissamaharama; zero reception inside deep park blocks.",
        packing: ["Binoculars & zoom lens", "Dust mask/buff for open jeeps", "Original passport for ticket verification", "Cold water & sunhat"],
        safetyAlerts: [
          "Verify whether Block 1 is open during September–October before booking lodges or flights.",
          "NEVER step out of the safari jeep except at designated Palatupana/Patanangala beach rest stops.",
          "Insist your driver respects speed limits and keeps safe distance from wild elephants."
        ]
      }
    },

    {
      id: "arugam-bay",
      name: "Arugam Bay",
      sinhalaName: "ආරුගම් බොක්ක · නැගෙනහිර සර්ෆින් පාරාදීසය",
      region: "Ampara District · East Coast",
      category: "Beaches & Coast",
      tagline: "Sri Lanka's world-famous right-hand surf point break, lagoons, and Kumana wilds.",
      summary: "When the southwest coast faces monsoon swells, Arugam Bay comes alive with golden sunshine, iconic point breaks like Main Point and Peanut Farm, tranquil Pottuvil Lagoon safaris, and nearby Kumana Bird Sanctuary.",
      climate: "27°C – 34°C · Dry Sunny East Coast",
      duration: "3 – 4 Days",
      coords: { lat: 6.8404, lng: 81.8368 },
      mapPin: { x: 87, y: 71, label: "Arugam" },
      photos: [
        {
          src: "assets/images/arugam-bay-1.jpg",
          caption: "Clean right-hand point break waves along Arugam Bay's golden bay."
        },
        {
          src: "assets/images/arugam-bay-2.jpg",
          caption: "Elephant Rock surf beach and lagoon wilderness south of Main Point."
        },
        {
          src: "assets/images/arugam-bay-3.jpg",
          caption: "Pottuvil coastal wetlands & nearby Kumana National Park birdlife."
        }
      ],
      season: {
        peakMonths: [5, 6, 7, 8, 9, 10],
        shoulderMonths: [4],
        monsoonMonths: [11, 12, 1, 2, 3],
        bestPeriodLabel: "May – October (Peak Surf & Sun)",
        monsoonNote: "Opposite season from South Coast! Northeast monsoon hits Nov–Feb when many surf cafés close; peaks May–September with consistent offshore mornings.",
        tips: "Morning surf sessions (6:00–10:00 AM) have glassy winds; afternoons suit Baby Point beginners or Pottuvil Lagoon canoe safaris."
      },
      transport: {
        distanceFromColombo: "320 km",
        driveTimeColombo: "6.5 – 7.5 hrs",
        driveTimeAirport: "7 hrs",
        modes: [
          {
            mode: "Car / Van via Ella or Southern Highway",
            duration: "6.5 – 7.5 hrs (or 3 hrs from Ella)",
            details: "Many travelers link Ella -> Monaragala -> Siyambalanduwa -> Pottuvil -> Arugam Bay (only ~3 hours downhill from Ella!)."
          },
          {
            mode: "Overnight Express Bus",
            duration: "8 – 9 hrs",
            details: "Direct night buses depart Colombo Pettah/Bastian Mawatha (Route 98) straight to Pottuvil & Panama."
          },
          {
            mode: "Shared Coastal Surf Transfers",
            duration: "5 – 6 hrs from South Coast",
            details: "Frequent seasonal shared vans operate daily between Weligama/Ella and Arugam Bay from May to October."
          }
        ]
      },
      police: {
        stationName: "Pottuvil Police Station",
        address: "Colombo–Batticaloa Highway, Pottuvil Town (4 km north of Arugam Bay)",
        phone: "+94 63 224 8022",
        oicMobile: "Ampara Division Emergency: 119",
        touristPolice: "Seasonal Tourist Police Post on Arugam Bay Main Street · National 1912",
        mapsQuery: "Pottuvil Police Station, Sri Lanka"
      },
      hospital: {
        name: "Base Hospital Pottuvil / Base Hospital Akkaraipattu",
        distance: "4 km to Pottuvil (~8 mins) / 40 km to Akkaraipattu",
        notes: "Carry basic antiseptic & ear drops for surfers; major trauma transfers to Ampara or Batticaloa."
      },
      essentialInfo: {
        entryFee: "Beaches & Surf Points: Free · Surfboard rentals ~LKR 1,500–2,500/day · Kumana Safari permits paid at Okanda Gate.",
        openingHours: "Open 24/7; surf cafés & rental huts run ~6:30 AM – 11:00 PM in season.",
        dressCode: "Casual beachwear; cover shoulders/chest when stepping out onto Pottuvil town streets.",
        connectivity: "Good 4G in main bay; ATMs in Arugam Bay (sometimes run out of cash on weekends—keep backup LKR from Pottuvil).",
        packing: ["Zinc surf sunscreen & rashguard", "Reef booties for Main Point coral", "Mosquito repellent for lagoon evenings", "Headlamp for quiet beach paths"],
        safetyAlerts: [
          "Watch out for wild elephants crossing Panama–Lahugala roads after dusk—never drive motorbikes fast at night outside town.",
          "Respect surf etiquette at Main Point (reef bottom) and begin at Baby Point or Whiskey Point if learning.",
          "Check lagoon canoe operators for wild crocodile safety advisories."
        ]
      }
    },

    {
      id: "trincomalee",
      name: "Trincomalee & Pigeon Island",
      sinhalaName: "ත්‍රිකුණාමලය · නිලාවේලි සහ පරෙවි දූපත",
      region: "Eastern Province · Northeast Bays",
      category: "Beaches & Coast",
      tagline: "Crystal turquoise coral sanctuaries, historic Koneswaram cliff temple, and deep natural harbour.",
      summary: "Trincomalee boasts one of the world's finest natural harbours, powdery white sands at Nilaveli and Uppuveli, blacktip reef sharks & turtles off Pigeon Island Marine National Park, and the clifftop Thirukoneswaram Kovil.",
      climate: "27°C – 35°C · Warm Northeast Coast",
      duration: "2 – 3 Days",
      coords: { lat: 8.6927, lng: 81.1885 },
      mapPin: { x: 70, y: 31, label: "Trinco" },
      photos: [
        {
          src: "assets/images/trincomalee-1.jpg",
          caption: "Protected coral reefs and turquoise waters of Pigeon Island National Park."
        },
        {
          src: "assets/images/trincomalee-2.jpg",
          caption: "Wide powder-white shoreline of Nilaveli Beach on Sri Lanka's east coast."
        },
        {
          src: "assets/images/trincomalee-3.jpg",
          caption: "Ancient cliff-top Koneswaram Temple inside Fort Frederick overlooking the sea."
        }
      ],
      season: {
        peakMonths: [5, 6, 7, 8, 9, 10],
        shoulderMonths: [3, 4],
        monsoonMonths: [11, 12, 1, 2],
        bestPeriodLabel: "May – October (Calm Snorkeling Waters)",
        monsoonNote: "Mirror-calm turquoise seas May–Oct! Northeast monsoon (Nov–Feb) brings swells and temporarily halts Pigeon Island boat crossings.",
        tips: "Catch the first 8:30 AM boat from Nilaveli Beach to Pigeon Island for crisp underwater visibility before midday crowds stir up sand."
      },
      transport: {
        distanceFromColombo: "265 km",
        driveTimeColombo: "5.5 – 6 hrs",
        driveTimeAirport: "5 hrs (via Kurunegala & Habarana)",
        modes: [
          {
            mode: "Car / Cultural Triangle Link",
            duration: "5.5 – 6 hrs (only 1.5 hrs from Sigiriya!)",
            details: "Pairs seamlessly with Sigiriya or Anuradhapura via Habarana–Kanthale A6 highway."
          },
          {
            mode: "Eastern Line Train",
            duration: "6 – 7 hrs",
            details: "Colombo Fort overnight or daytime express train to Trincomalee Station via Gal Oya Junction."
          },
          {
            mode: "AC Intercity Bus",
            duration: "6.5 – 7 hrs",
            details: "Route 49 buses from Colombo Pettah straight to Trincomalee Central Bus Stand."
          }
        ]
      },
      police: {
        stationName: "Trincomalee Police Station",
        address: "Dockyard Road / Inner Harbour Road, Trincomalee",
        phone: "+94 26 222 2222 / +94 26 222 2223",
        oicMobile: "+94 71 859 1174",
        touristPolice: "Kuchchaveli / Nilaveli Post & 1912 National Tourism Hotline",
        mapsQuery: "Trincomalee Police Station, Sri Lanka"
      },
      hospital: {
        name: "District General Hospital – Trincomalee",
        distance: "2 km from Trinco Town (~20 mins from Nilaveli)",
        notes: "Apex tertiary hospital serving the entire Trincomalee district."
      },
      essentialInfo: {
        entryFee: "Nilaveli & Koneswaram: Free · Pigeon Island Park Permit: ~USD $10–$15 + boat share (~LKR 3,000–5,000/person).",
        openingHours: "Pigeon Island National Park: 8:00 AM – 5:00 PM · Koneswaram Temple: 6:00 AM – 1:00 PM & 4:00 PM – 6:45 PM.",
        dressCode: "Modest shoulder/knee covering required when entering Koneswaram Temple; swimwear on beaches.",
        connectivity: "Good 4G in Uppuveli/Nilaveli; ATMs in Trincomalee town & Uppuveli.",
        packing: ["Snorkel mask & fins (or rent cleanly on beach)", "Reef-safe sunscreen", "Aqua shoes for coral pebbles", "Cover-up sarong for Fort Frederick"],
        safetyAlerts: [
          "NEVER touch, stand on, or break live coral at Pigeon Island—park rangers enforce strict conservation rules.",
          "Observe Fort Frederick spotted deer gently; do not feed plastic scraps to them.",
          "Verify life jackets are onboard before boarding speedboats to Pigeon Island."
        ]
      }
    },

    {
      id: "anuradhapura",
      name: "Anuradhapura Sacred City",
      sinhalaName: "අනුරාධපුර පූජා නගරය",
      region: "North Central Province · Ancient Capital",
      category: "Cultural Heritage",
      tagline: "2,300-year-old stupas, the world's oldest historically documented tree, and royal reservoirs.",
      summary: "Sri Lanka's first ancient capital (4th century BCE) spans sprawling tranquil parkland dotted with colossal brick stupas like Ruwanwelisaya and Jetavanaramaya, the sacred Jaya Sri Maha Bodhi fig tree, and ancient irrigation tanks.",
      climate: "25°C – 35°C · Warm Dry Plains",
      duration: "1 – 2 Days",
      coords: { lat: 8.3122, lng: 80.4131 },
      mapPin: { x: 35, y: 39, label: "A'pura" },
      photos: [
        {
          src: "assets/images/anuradhapura-1.jpg",
          caption: "Gleaming white dome of the ancient Ruwanwelisaya Maha Stupa at sunset."
        },
        {
          src: "assets/images/anuradhapura-2.jpg",
          caption: "Jaya Sri Maha Bodhi—sacred tree planted in 288 BCE."
        },
        {
          src: "assets/images/anuradhapura-3.jpg",
          caption: "Monumental brick stupas and tranquil monasteries of the Sacred City."
        }
      ],
      season: {
        peakMonths: [1, 2, 3, 4, 7, 8, 9],
        shoulderMonths: [5, 6, 12],
        monsoonMonths: [10, 11],
        bestPeriodLabel: "Jan – Apr & Jul – Sep",
        monsoonNote: "Hot dry plains year-round; October–December receives Northeast monsoon rains. June hosts massive Poson Poya celebrations (especially at nearby Mihintale).",
        tips: "Explore early (6:30–10:30 AM) or late afternoon (3:30–6:30 PM) by bicycle or tuk-tuk—barefoot stone courtyards become scorching hot at noon!"
      },
      transport: {
        distanceFromColombo: "205 km",
        driveTimeColombo: "3.5 – 4 hrs",
        driveTimeAirport: "3 – 3.5 hrs",
        modes: [
          {
            mode: "Northern Line Express Train",
            duration: "3.5 – 4.5 hrs",
            details: "Comfortable air-conditioned Yal Devi / Rajarata Rajina trains run daily from Colombo Fort straight to Anuradhapura Town."
          },
          {
            mode: "Car / Private Driver",
            duration: "3.5 – 4 hrs",
            details: "Drive via Kurunegala – Wariyapola – Padeniya – Anuradhapura (A28/A12)."
          },
          {
            mode: "Intercity Bus",
            duration: "4 – 4.5 hrs",
            details: "Frequent Route 04/15/57 AC buses from Colombo Pettah via Puttalam or Kurunegala."
          }
        ]
      },
      police: {
        stationName: "Anuradhapura Police Headquarters",
        address: "Maithripala Senanayake Mawatha, Anuradhapura",
        phone: "+94 25 222 2222 / +94 25 222 2223",
        oicMobile: "+94 71 859 1203",
        touristPolice: "Anuradhapura Tourist Police (Sri Maha Bodhi Mawatha, Hotel School Premises): +94 11 313 3686",
        mapsQuery: "Anuradhapura Police Station, Sri Lanka"
      },
      hospital: {
        name: "Teaching Hospital Anuradhapura",
        distance: "2.5 km (~7 mins)",
        notes: "Major provincial tertiary teaching hospital serving the entire North Central Province."
      },
      essentialInfo: {
        entryFee: "Sacred City Archaeological Ticket: USD $30 Foreign Adult ($15 ages 6–12) · Mihintale (~LKR 1,000) & Isurumuniya (~LKR 250) sold separately.",
        openingHours: "Ticket offices 7:00 AM – 5:00 PM; Jaya Sri Maha Bodhi & Ruwanwelisaya open dawn until ~9:00 PM.",
        dressCode: "White or modest clothing covering knees and shoulders strictly enforced across all sacred stupas.",
        connectivity: "Full 4G in New Town & Sacred City perimeter; ATMs plentiful in New Town.",
        packing: ["Thick dark socks (essential for hot stone terraces!)", "Wide hat & hydration", "Bicycle rental or tuk-tuk day hire", "Respectful temple attire"],
        safetyAlerts: [
          "Stone courtyards reach extreme temperatures between 11 AM and 3 PM—always carry thick socks.",
          "Never pose with your back turned directly to a Buddha statue for photos (considered deeply disrespectful and illegal).",
          "Use official bike/tuk-tuk rentals through your guesthouse."
        ]
      }
    },

    {
      id: "jaffna",
      name: "Jaffna & Northern Islands",
      sinhalaName: "යාපනය · නල්ලූර් කෝවිල සහ දූපත්",
      region: "Northern Province · Cultural Peninsula",
      category: "Cultural Heritage",
      tagline: "Vibrant Dravidian gopurams, star-shaped Dutch fort, palmyra palms, and untouched islands.",
      summary: "Discover Sri Lanka's deeply distinct Tamil northern heritage: gilded towering gopurams at Nallur Kandaswamy Kovil, Jaffna's coral-stone Dutch Fort, turquoise causeway beaches at Casuarina, and boat crossings to Delft Island.",
      climate: "26°C – 34°C · Dry Sunny Peninsula",
      duration: "2 – 3 Days",
      coords: { lat: 9.6667, lng: 80.0333 },
      mapPin: { x: 28, y: 12, label: "Jaffna" },
      photos: [
        {
          src: "assets/images/jaffna-1.jpg",
          caption: "Towering golden Dravidian gopuram of Nallur Kandaswamy Kovil."
        },
        {
          src: "assets/images/jaffna-2.jpg",
          caption: "Star-shaped stone bastions of historic Jaffna Fort overlooking the lagoon."
        },
        {
          src: "assets/images/jaffna-3.jpg",
          caption: "Serene shallow waters of Casuarina Beach and iconic Jaffna Public Library."
        }
      ],
      season: {
        peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        shoulderMonths: [10],
        monsoonMonths: [11, 12],
        bestPeriodLabel: "Jan – Sep (Dry & Nallur Festival Aug)",
        monsoonNote: "Exceptionally dry & sunny 9 months a year; only November–December receives significant Northeast monsoon rains.",
        tips: "August hosts the spectacular 25-day Nallur Kovil Festival! Sample authentic Jaffna crab curry, Rio Ice Cream, and palmyra jaggery."
      },
      transport: {
        distanceFromColombo: "395 km",
        driveTimeColombo: "6.5 – 7.5 hrs",
        driveTimeAirport: "6.5 hrs",
        modes: [
          {
            mode: "Yal Devi / Intercity Express Train",
            duration: "6 – 7.5 hrs",
            details: "Iconic Northern Line train from Colombo Fort right into Jaffna Town—comfortable AC 1st/2nd class seating."
          },
          {
            mode: "A9 Highway Car / Van",
            duration: "6.5 – 7.5 hrs",
            details: "Smooth upgraded A9 trunk road north via Dambulla, Vavuniya, Kilinochchi, and Elephant Pass."
          },
          {
            mode: "Luxury Night Sleeper / AC Bus",
            duration: "7 – 8 hrs",
            details: "Overnight luxury Route 87 coaches depart Wellawatte/Colombo daily arriving early morning in Jaffna."
          }
        ]
      },
      police: {
        stationName: "Jaffna Police Headquarters",
        address: "Hospital Road / Stanley Road, Jaffna",
        phone: "+94 21 222 2222 / +94 21 321 1257",
        oicMobile: "+94 71 859 1329",
        touristPolice: "Northern Province Police Control / 1912 Tourism Hotline",
        mapsQuery: "Jaffna Police Station, Sri Lanka"
      },
      hospital: {
        name: "Teaching Hospital Jaffna",
        distance: "1 km from town centre (~4 mins)",
        notes: "Major multi-specialty teaching hospital affiliated with University of Jaffna, plus private Durdans/Nanthini care."
      },
      essentialInfo: {
        entryFee: "Nallur Kovil & Casuarina Beach: Free · Jaffna Fort: ~USD $4–$5 (LKR 1,500) · Delft Island ferry: nominal local ticket.",
        openingHours: "Jaffna Fort: 7:00 AM – 6:00 PM · Nallur Kovil Puja times: dawn, noon, and 4:30–6:30 PM.",
        dressCode: "Strict Kovil etiquette: men must remove shirts inside Nallur inner sanctum; women must wear modest shoulders/knees covering.",
        connectivity: "Reliable 4G throughout Jaffna town; slightly weaker on remote Delft Island—carry cash LKR for island ferries.",
        packing: ["Sun protection for dry heat", "Modest temple clothing", "Cash for northern island ferries & crab curry shacks", "Ferry schedule check for Kurikadduwan pier"],
        safetyAlerts: [
          "At Nallur Kovil, photography is strictly prohibited inside the main inner courtyard.",
          "Plan Kurikadduwan (KKD) boat pier arrival early (~7:30–8:30 AM) to catch morning boats to Nagadeepa & Delft Island.",
          "Drink bottled water and stay hydrated in high northern sun."
        ]
      }
    }
  ]
};
