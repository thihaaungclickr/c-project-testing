(function () {
  const button = document.getElementById("action-btn");
  const countEl = document.getElementById("count");
  const statusEl = document.getElementById("status");

  let clicks = 0;
  let active = false;

  function render() {
    countEl.textContent = String(clicks);
    button.textContent = active ? "Active — click again" : "Click me";
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
    statusEl.textContent = active
      ? `Active · ${clicks} click${clicks === 1 ? "" : "s"}`
      : clicks === 0
        ? "Idle"
        : `Idle · ${clicks} click${clicks === 1 ? "" : "s"}`;
  }

  button.addEventListener("click", () => {
    clicks += 1;
    active = !active;
    render();

    countEl.classList.remove("pop");
    // Force reflow so the pop animation can replay on every click.
    void countEl.offsetWidth;
    countEl.classList.add("pop");
  });

  render();
})();
