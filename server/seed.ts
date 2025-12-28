import { storage } from "./storage";

async function run() {
  console.log("Seeding...");
  try {
    const existing = await storage.getLogs();
    if (existing.length === 0) {
      const today = new Date();
      // Insert some for today
      await storage.createLog({ cigaretteName: "Marlboro Gold", price: 0.8, smokedAt: new Date(today.getTime() - 1000 * 60 * 60 * 2) });
      await storage.createLog({ cigaretteName: "Marlboro Gold", price: 0.8, smokedAt: new Date(today.getTime() - 1000 * 60 * 60 * 5) });
      
      const yesterday = new Date(today.getTime() - 1000 * 60 * 60 * 24);
      await storage.createLog({ cigaretteName: "Marlboro Gold", price: 0.8, smokedAt: yesterday });
      await storage.createLog({ cigaretteName: "Marlboro Gold", price: 0.8, smokedAt: new Date(yesterday.getTime() - 1000 * 60 * 60 * 3) });
      
      const lastWeek = new Date(today.getTime() - 1000 * 60 * 60 * 24 * 7);
      await storage.createLog({ cigaretteName: "Camel", price: 0.7, smokedAt: lastWeek });
    }
    console.log("Seeding complete");
  } catch (e) {
    console.error("Seeding failed:", e);
  }
  process.exit(0);
}

run();
