import { setServers } from "node:dns/promises";
setServers(["1.1.1.1", "8.8.8.8"]); // Cloudflare + Google DNS
import path from "path"
import express from 'express';
import dotenv from "dotenv";
import { connectDB } from './config/db.js';
import productRoutes from "./routes/product.route.js"


dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;

// it is also for the deployment
const __dirname = path.resolve();

app.use(express.json());    // allow to accept the json data into the req.body

app.use ("/api/products", productRoutes);

// for the deployment
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "/frontend/dist")));

    app.get("/{*splat}", (req, res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
    })
}

app.listen(PORT, () => {
    connectDB();
    console.log ("Server started at http://localHost:5000");
});

 