import mongoose from "mongoose";

export const connectDB = async () => {          // for hte connection to DB of Mongo
    try {
        // 1. Pass process.env.MONGO_URI here
        const conn = await mongoose.connect(process.env.MONGO_URI);
        
        console.log(`MongoDB Connected: ${conn.connection.name}`);
    } catch (error) {
        console.log(`Error: ${error.message}`);
        process.exit(1); // 1 means exit with failure
    }
}