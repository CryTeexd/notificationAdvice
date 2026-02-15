import { fetchAdviceText } from "./api.js";
import { showToast } from "./ui.js";

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
} 

async function loop() {
    const text = await fetchAdviceText();
    const delay = getRandomInt(2000, 5000);

    showToast(text);
    setTimeout(loop, delay);
}

loop();
