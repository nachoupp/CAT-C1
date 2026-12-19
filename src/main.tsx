import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App";
import { initSync } from "./lib/sync";
import { warmVoice } from "./lib/audio";

initSync();
document.addEventListener("touchstart", () => undefined, { passive: true });
warmVoice();

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => { try { navigator.serviceWorker.register("/sw.js").then((r) => r.update()).catch(() => undefined); } catch { /* visor aïllat */ } });
}
