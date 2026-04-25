function cbmmGetNickname() {
  return localStorage.getItem("cbmm_nickname") || "游客";
}

function cbmmGetFontScale() {
  const raw = localStorage.getItem("cbmm_font_scale") || "lg";
  return raw === "xl" ? "xl" : "lg";
}

function cbmmApplyFontScale() {
  document.documentElement.dataset.fontScale = cbmmGetFontScale();
}

function cbmmSetActiveNav() {
  const current = (location.pathname.split("/").pop() || "").toLowerCase();
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const target = (a.getAttribute("data-nav") || "").toLowerCase();
    if (!target) return;
    if (target === current) a.classList.add("active");
  });
}

function cbmmRenderNickname() {
  document.querySelectorAll("[data-nickname]").forEach((el) => {
    el.textContent = cbmmGetNickname();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cbmmApplyFontScale();
  cbmmSetActiveNav();
  cbmmRenderNickname();
});
