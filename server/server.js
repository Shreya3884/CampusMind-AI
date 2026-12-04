
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(port, () => {
    console.log(`CampusMind API running on ${port}`);
  });
} catch (error) {
  console.error("Startup failed:", error);
  process.exit(1);
}
