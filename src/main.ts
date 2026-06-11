import "./pet.ts";
import "./styles.css";
import { invoke } from "@tauri-apps/api/core";

let greetInputEl: HTMLInputElement | null;
let bubbleEl: HTMLElement | null;

async function greet() {
  if (bubbleEl && greetInputEl) {
    const name = greetInputEl.value || "there";
    const msg = await invoke<string>("greet", { name });
    bubbleEl.textContent = msg;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  greetInputEl = document.querySelector("#greet-input");
  bubbleEl = document.querySelector(".bubble.bot");

  document.querySelector("#send-btn")?.addEventListener("click", () => {
    greet();
  });
});

