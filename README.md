# Travel Sri Lanka

A modern, zero-dependency editorial travel portal for exploring Sri Lanka's top destinations — complete with multi-photo galleries, dual-monsoon seasonal planning, verified transport guides, nearest Sri Lanka Police station & hospital contacts, and live GPS-connected Google Maps directions.

## Key Features
- **12 Curated Sri Lankan Destinations**: Sigiriya, Kandy, Ella, Nuwara Eliya & Horton Plains, Adam's Peak (Sri Pada), Galle Dutch Fort, Mirissa, Yala National Park, Arugam Bay, Trincomalee & Pigeon Island, Anuradhapura Sacred City, and Jaffna & Northern Islands.
- **Multi-Photo Destination Galleries**: Interactive 3-photo gallery inside every destination dossier.
- **Dual-Monsoon Season Compass**: Filter and grade destinations across all 12 months (`Peak Season`, `Shoulder`, `Monsoon / Caution`).
- **Live GPS & Google Maps Route Connector**:
  - Click **Locate Me** / **Use My Current GPS Location** to detect your current latitude/longitude via browser geolocation, see straight-line distances across the island, and launch turn-by-turn Google Maps directions (`Car / Taxi`, `Train / Bus`, or `Walking`) directly from where you stand.
  - Or pick preset Sri Lankan hubs (`Colombo Fort`, `BIA Airport`, `Kandy`, `Galle`, `Ella`) or enter any custom hotel/city name.
- **Police Station & Safety Dossiers**:
  - Island-wide 24/7 emergency ribbon (`119` Police, `1912` Tourism Hotline, `1990` Suwa Seriya Ambulance).
  - Verified nearest Sri Lanka Police station name, address, direct phone numbers, Tourist Police contacts, nearest major hospital, entry fees, opening hours, dress codes, and local safety advisories.
- **EN / සිංහල Language Toggle** & **Printable My Trip Safety Sheet**.

## How to Run Locally
1. Double-click `index.html` in any modern web browser, **or**
2. Serve locally over HTTP for full browser GPS geolocation compatibility:
   ```powershell
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.
