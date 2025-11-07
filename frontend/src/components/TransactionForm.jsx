import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const TransactionForm = () => {
  const [transactionId, setTransactionId] = useState("");
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/transactions", {
        transactionId,
        accountId,
        amount,
      });
      setStatus("✅ Transaction sent successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to send transaction!");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
    >
      <motion.h2
        className="form-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        🚀 Send Transaction
      </motion.h2>

      <input
        type="text"
        placeholder="Transaction ID"
        value={transactionId}
        onChange={(e) => setTransactionId(e.target.value)}
      />

      <input
        type="text"
        placeholder="Account ID"
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <motion.button whileTap={{ scale: 0.95 }} type="submit">
        Send
      </motion.button>

      {status && (
        <motion.p
          className="status-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {status}
        </motion.p>
      )}
    </motion.form>
  );
};

export default TransactionForm;
