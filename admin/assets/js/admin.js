/**
 * Script dùng chung cho trang quản trị — tệp: admin/assets/js/admin.js
 *
 * Chức năng:
 *   - Xác định gốc thư mục admin (ADMIN_BASE) và gốc site (SITE_ROOT) từ src
 *     của chính thẻ <script> này ("" hoặc "../").
 *   - Nạp partial sidebar (#adminSidebar, #adminMobileSidebar) và topbar
 *     (#adminTopbar) bằng fetch(), chuẩn hóa đường dẫn tương đối.
 *   - Đánh dấu mục menu đang xem (active) theo URL hiện tại.
 *
 * Yêu cầu: chạy qua local server (python3 -m http.server), giống web khách.
 */

const ADMIN_SCRIPT = document.currentScript;
const ADMIN_SCRIPT_SRC = ADMIN_SCRIPT ? ADMIN_SCRIPT.getAttribute("src") || "" : "";
// "" khi đứng ở admin/index.html, "../" khi đứng ở admin/pages/*.html
const ADMIN_BASE = ADMIN_SCRIPT_SRC.replace(/assets\/js\/admin\.js(?:\?.*)?$/, "");
// "../" hoặc "../../" — dùng để trỏ tới ảnh, CSS, JS ở thư mục gốc site
const SITE_ROOT = ADMIN_BASE + "../";

function isExternal(value) {
  return !value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value.trim());
}

function alreadyPrefixed(value) {
  return /^\.\.?\//.test(value.trim());
}

/**
 * Chuẩn hóa đường dẫn trong partial admin:
 *   assets/...        -> SITE_ROOT + assets/...   (ảnh, css, js của site)
 *   pages/..., index.html, dang-nhap.html -> ADMIN_BASE + ...
 */
function normalizeAdminPaths(container) {
  ["href", "src", "action"].forEach((attr) => {
    container.querySelectorAll(`[${attr}]`).forEach((node) => {
      const raw = node.getAttribute(attr);
      if (isExternal(raw) || alreadyPrefixed(raw)) return;

      const value = raw.trim();
      if (value.startsWith("assets/")) {
        node.setAttribute(attr, SITE_ROOT + value);
      } else if (
        value.startsWith("pages/") ||
        value === "index.html" ||
        value === "dang-nhap.html" ||
        value === "api/" ||
        value.startsWith("api/")
      ) {
        node.setAttribute(attr, ADMIN_BASE + value);
      }
    });
  });

  // Liên kết trỏ ra website khách (data-site-href="index.html")
  container.querySelectorAll("[data-site-href]").forEach((node) => {
    node.setAttribute("href", SITE_ROOT + node.getAttribute("data-site-href"));
  });

  // Ảnh nền khai báo trong style="background-image:url(...)"
  container.querySelectorAll("[style*='url(']").forEach((node) => {
    const style = node.getAttribute("style");
    const updated = style.replace(/url\((['"]?)([^'")]+)\1\)/g, (match, quote, urlPath) => {
      if (isExternal(urlPath) || alreadyPrefixed(urlPath)) return match;
      if (urlPath.startsWith("assets/")) return `url(${quote}${SITE_ROOT}${urlPath}${quote})`;
      return match;
    });
    node.setAttribute("style", updated);
  });
}

/** Đánh dấu mục menu đang xem. */
function highlightActiveNav(container) {
  const current = location.pathname.split("/").pop() || "index.html";
  container.querySelectorAll("a.nav-link[href]").forEach((link) => {
    const target = (link.getAttribute("href") || "").split("/").pop();
    if (target && target === current) {
      link.classList.add("active", "fw-semibold");
      link.classList.remove("text-white", "text-white-50");
      link.style.backgroundColor = "#C5001D";
      link.style.color = "#fff";
      link.setAttribute("aria-current", "page");
    }
  });
}


/** Bản mobile của sidebar dùng trong offcanvas: đổi id để tránh trùng với bản desktop. */
function prefixSidebarIds(container, prefix) {
  container.querySelectorAll("[id]").forEach((node) => {
    node.id = prefix + node.id;
  });
  container.querySelectorAll("[data-bs-target], [href^='#'], [aria-controls]").forEach((node) => {
    const t = node.getAttribute("data-bs-target");
    if (t && t.startsWith("#")) node.setAttribute("data-bs-target", "#" + prefix + t.slice(1));
    const h = node.getAttribute("href");
    if (h && h.startsWith("#")) node.setAttribute("href", "#" + prefix + h.slice(1));
    const ac = node.getAttribute("aria-controls");
    if (ac) node.setAttribute("aria-controls", prefix + ac);
  });
}

async function loadAdminPartial(selector, partialPath) {
  const target = document.querySelector(selector);
  if (!target) return;

  const response = await fetch(ADMIN_BASE + partialPath);
  if (!response.ok) return;

  target.innerHTML = await response.text();
  normalizeAdminPaths(target);
  if (selector === "#adminMobileSidebar") prefixSidebarIds(target, "m-");
  highlightActiveNav(target);
}

document.addEventListener("DOMContentLoaded", () => {
  loadAdminPartial("#adminSidebar", "include/sidebar.html");
  loadAdminPartial("#adminMobileSidebar", "include/sidebar.html");
  loadAdminPartial("#adminTopbar", "include/topbar.html");
});
