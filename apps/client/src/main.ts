import { defaultRules } from "@odin/data";
import { App } from "./App";
import "./styles.css";

void new App(defaultRules).start();

// Hors ligne et installation sur l'écran d'accueil (uniquement la version publiée).
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("./sw.js");
  });
}
