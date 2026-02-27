import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./index";

dotenv.config();

const PORT = process.env.PORT || 4000;
// Fallback to Docker Mongo service name when MONGO_URI is not provided
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/transfi_support";

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

start();
