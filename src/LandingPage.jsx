import React from "react";
import { usePwa } from "./PwaContext";
import { motion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";

const LandingPage = () => {
  const { deferredPrompt, installApp, isInstalled } = usePwa();

  return (
    <div className="landing-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="content-wrapper"
      >
        <div className="logo-container">
          <Smartphone size={64} color="#646cff" />
        </div>
        <h1>Experience the Future</h1>
        <p className="subtitle">
          Get the premium experience directly on your device. Fast, reliable,
          and always accessible.
        </p>

        <div className="action-area">
          {isInstalled ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={() => alert("App is already installed!")}
            >
              Open App
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={
                deferredPrompt
                  ? installApp
                  : () =>
                      alert(
                        'To install, tap the browser menu (three dots) and select "Install App" or "Add to Home Screen".'
                      )
              }
            >
              <Download size={20} style={{ marginRight: "8px" }} />
              Install Application
            </motion.button>
          )}

          {!deferredPrompt && !isInstalled && (
            <p className="instruction-text">
              To install, tap the share button and select "Add to Home Screen"
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
