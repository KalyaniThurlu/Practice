
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import ShoppingCard from "./components/ShoppingCard";
// // import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";

import Hello from "./ClassComponents";
import ParentComponent from "./ParentComponent";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ParentComponent/>
  </StrictMode>
);
