import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import transactionRoutes from "./routes/TransactionRoutes.js";
import { startConsumer } from "./kafka/consumer.js"; // ✅ Kafka consumer

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/fraud_detection")
  .then(() => {
    console.log("✅ MongoDB Connected: localhost");

    // ✅ Start the Kafka consumer once MongoDB is ready
    startConsumer();
  })
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

app.use("/api/transactions", transactionRoutes);
app.get("/api/test", (req, res) => {
  res.send("✅ Backend is running successfully!");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
