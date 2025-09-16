
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import PostApi from "./PostApi.jsx";
import FitnessTrackerApp from "./FitnessTrackerApp.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FitnessTrackerApp />
  </StrictMode>
);
