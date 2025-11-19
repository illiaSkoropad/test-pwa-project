import React from "react";
import LandingPage from "./LandingPage";
import AppPage from "./AppPage";
import { usePwa } from "./PwaContext";

function App() {
  const { isInstalled } = usePwa();

  // If the app is running in standalone mode (installed), show the App Page.
  // Otherwise, show the Landing Page to encourage installation.
  return <>{isInstalled ? <AppPage /> : <LandingPage />}</>;
}

export default App;
