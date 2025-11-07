import { motion } from "framer-motion";
import "./App.css";
import TransactionForm from "./components/TransactionForm";

function App() {
  return (
    <div className="dashboard-container">
      {/* Animated header */}
      <motion.h1
        className="dashboard-title"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        💳 Fraud Detection Dashboard
      </motion.h1>

      {/* Animated card */}
      <motion.div
        className="form-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
      >
        <TransactionForm />
      </motion.div>
    </div>
  );
}

export default App;
