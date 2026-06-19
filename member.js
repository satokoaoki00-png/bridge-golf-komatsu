const tabButtons = document.querySelectorAll("[data-tab]");
const panels = document.querySelectorAll("[data-panel]");
const toast = document.querySelector("[data-toast]");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function activateTab(tabName) {
  const validPanel = document.querySelector(`[data-panel="${tabName}"]`);
  if (!validPanel) tabName = "dashboard";
  tabButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tabName);
  });
  panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === tabName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const tabButton = event.target.closest("[data-tab]");
  if (!tabButton) return;
  activateTab(tabButton.dataset.tab);
});

window.addEventListener("hashchange", () => {
  activateTab(location.hash.replace("#", "") || "dashboard");
});

activateTab(location.hash.replace("#", "") || "dashboard");

document.querySelector("[data-complete-goal]")?.addEventListener("click", () => {
  showToast("今日の練習記録を追加しました");
});

document.querySelector("[data-add-record]")?.addEventListener("click", () => {
  showToast("デモ画面のため保存は行いません");
});
