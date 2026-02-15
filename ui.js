export function showToast(message) {
    const toastContainer = document.getElementById("toast-container");
    const toast = document.createElement("div");    
    const text = document.createElement("span");
    const button = document.createElement("button");

    text.textContent = message;
    toast.classList.add("toast");
    button.textContent = "X";

    const duration = getRandomInt(3000, 7000);

    const timerId = setTimeout(() => {
        toast.remove();
    }, duration);

    button.addEventListener("click", () => {
        clearTimeout(timerId);
        toast.remove();
    });

    toast.append(text, button);
    toastContainer.appendChild(toast);

    return toast;
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}