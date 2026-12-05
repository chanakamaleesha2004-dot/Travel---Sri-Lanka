
(async function () {
  try {
    const db = window.supabase.createClient(
      "https://eyrrzxjkujtemhexbxyc.supabase.co",
      "sb_publishable_rLudVBrWfDOrUKWgsEgCFA_wZs7mFZG"
    );

    const { data, error } = await db
      .from("destinations")
      .select("name,district,category,description")
      .order("name");

    if (error) throw error;
    if (!data.length) return;

    const grid = document.getElementById("destinationsGrid");
    if (!grid) return;

    const section = document.createElement("section");
    section.style.marginTop = "32px";

    const heading = document.createElement("h2");
    heading.textContent = "New Destinations";
    section.appendChild(heading);

    const cards = document.createElement("div");
    cards.className = "destinations-grid";

    data.forEach(place => {
      const card = document.createElement("article");
      card.style.cssText =
        "padding:20px;border:1px solid #ccc;border-radius:12px";

      const title = document.createElement("h3");
      title.textContent = place.name;

      const details = document.createElement("p");
      details.textContent =
        place.district + " | " + place.category;

      const description = document.createElement("p");
      description.textContent = place.description || "";

      card.append(title, details, description);
      cards.appendChild(card);
    });

    section.appendChild(cards);
    grid.after(section);

    console.log("New destinations loaded:", data.length);

  } catch (error) {
    console.error("Supabase error:", error);
  }
})();
