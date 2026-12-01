const actionBtn = document.getElementById("action-btn");
const statusLine = document.getElementById("status-line");

let clickCount = 0;
let isActive = false;

function updateStatus() {
  const state = isActive ? "Active" : "Idle";
  statusLine.textContent = `${state} · clicks: ${clickCount}`;
}

actionBtn.addEventListener("click", () => {
  clickCount += 1;
  isActive = !isActive;
  updateStatus();
});

updateStatus();
