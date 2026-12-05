
(async function () {
  try {
    const db = window.supabase.createClient(
      "https://eyrrzxjkujtemhexbxyc.supabase.co",
      "sb_publishable_rLudVBrWfDOrUKWgsEgCFA_wZs7mFZG"
    );

    const { data, error } = await db
      .from("destinations")
      .select("id,name,district,category");

    if (error) throw error;

    console.log("Supabase connection successful");
    console.table(data);

  } catch (error) {
    console.error("Connection failed:", error);
  }
})();
