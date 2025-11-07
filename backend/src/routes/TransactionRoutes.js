import express from "express";
import { Kafka } from "kafkajs";
import Transaction from "../models/Transaction.js";

const router = express.Router();

const kafka = new Kafka({
  clientId: "fraud-producer",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

router.post("/", async (req, res) => {
  try {
    const { transactionId, accountId, amount } = req.body;

    if (!transactionId || !accountId || !amount) {
      return res.status(400).json({ message: "Missing fields" });
    }

    await producer.connect();
    await producer.send({
      topic: "transactions",
      messages: [{ value: JSON.stringify({ transactionId, accountId, amount }) }],
    });

    const transaction = new Transaction({
      transactionId,
      accountId,
      amount,
      status: "pending",
      timestamp: new Date(),
    });

    await transaction.save();

    res.status(200).json({ message: "Transaction sent successfully!" });
  } catch (error) {
    console.error("Error sending transaction:", error);
    res.status(500).json({ message: "Error sending transaction" });
  }
});

export default router;
