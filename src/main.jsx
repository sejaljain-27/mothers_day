import React from "react";
import ReactDOM from "react-dom/client";
import AOS from "aos";
import "aos/dist/aos.css";
import App from "./App.jsx";
import "./index.css";
import "./pages/pages.css";

AOS.init({
  duration: 900,
  easing: "ease-out-cubic",
  once: true,
  offset: 40,
});

import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
