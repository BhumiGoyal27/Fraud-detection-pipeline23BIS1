import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  transactionId: {
    type: String,
    required: true,
    unique: true,
  },
  accountId: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  location: {
    type: String,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["success", "failed", "pending"],
    default: "pending",
  },
});

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;
