const cards = document.querySelectorAll(".card");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// Make the hover interaction work with keyboard focus and touch screens too.
cards.forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest("a")) return;
    cards.forEach(other => {
      if (other !== card) other.classList.remove("touch-active");
    });
    card.classList.toggle("touch-active");
    showToast(`${card.dataset.network} card selected`);
  });
});

document.querySelectorAll(".social-actions button").forEach(button => {
  button.addEventListener("click", async () => {
    button.classList.toggle("active");
    const action = button.id.replace("Button", "");
    if (action === "share" && navigator.share) {
      try {
        await navigator.share({title: "Social Media Card Hover", text: "Check out this social card hover effect."});
      } catch (_) {}
    } else if (action === "share") {
      showToast("Share this social card hover demo");
    } else {
      showToast(action === "like" ? "Thanks for liking!" : "Saved to your collection");
    }
  });
});
