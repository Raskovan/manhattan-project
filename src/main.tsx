import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { publicAsset } from "./publicAsset";

const skyline = publicAsset("imgs/skyline.svg");
const bg5 = publicAsset("imgs/bg5.jpg");
document.documentElement.style.setProperty("--public-skyline", `url("${skyline}")`);
document.documentElement.style.setProperty("--public-bg5", `url("${bg5}")`);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
