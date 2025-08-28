import axios from "axios";
import fs from "fs";

async function seedData() {
  try {
    // Fetch users from external API
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/users");

    // Transform data into contacts for our app
    const contacts = data.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      website: user.website
    }));

    // Save to db.json
    fs.writeFileSync("db.json", JSON.stringify({ contacts }, null, 2));
    console.log("✅ Seeded contacts from API into db.json");
  } catch (error) {
    console.error("Failed to fetch contacts:", error.message);
  }
}

seedData();
