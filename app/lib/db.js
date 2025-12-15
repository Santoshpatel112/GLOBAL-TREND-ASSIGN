import mongoose from "mongoose";

const MONGO_URL = process.env.MONGO_URL;

async function DBConnect() {
    if (mongoose.connection.readyState >= 1) {
        console.log("MongoDB already connected");
        return;
    }
    
    if (!MONGO_URL) {
        console.error("MONGO_URL is not defined");
        throw new Error("MONGO_URL is not defined in environment variables");
    }

    console.log("Attempting to connect to MongoDB...");
    
    try {
        await mongoose.connect(MONGO_URL);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
}

export default DBConnect;