import React from "react";
import { motion } from "framer-motion";

const AppPage = () => {
  return (
    <div className="app-container">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="app-header"
      >
        <h2>Premium App</h2>
      </motion.header>
      <main className="app-content">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3>Welcome Back</h3>
          <p>
            This is your installed PWA application running in standalone mode.
          </p>
        </motion.div>
      </main>
    </div>
  );
};

export default AppPage;
