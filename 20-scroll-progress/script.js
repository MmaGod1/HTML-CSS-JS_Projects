const progressBar = document.getElementById("progressBar");
const badge = document.getElementById("badge");

function updateProgress() {
  // How many pixels we have scrolled past from the top
  const scrollTop = window.scrollY;

  // Maximum scrollable height (full page height minus visible window height)
  const maxScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

  // Calculate scroll percentage (0-100)
  const progress = Math.round((scrollTop / maxScrollableHeight) * 100);

  progressBar.style.width = `${progress}%`;
  badge.textContent = `${progress}% read`;

  if (progress >= 100) {
    badge.classList.add("complete");
    badge.textContent = "✓ Completed";
  } else {
    badge.classList.remove("complete");
  }
}

window.addEventListener("scroll", updateProgress);