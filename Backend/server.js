
import 'dotenv/config';
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import chatRoute from "./routes/chat.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", chatRoute);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Connected with database");

        const PORT = process.env.PORT || 8080;

        app.listen(PORT, () => {
            console.log(`Port is running on ${PORT}`);
        });

    } catch (err) {
        console.log("Error: Database not connected", err);
    }
};

connectDB();
