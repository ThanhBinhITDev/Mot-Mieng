/**
 * Script dùng chung toàn site — tệp: assets/js/main.js
 *
 * Chức năng:
 *   - Tự động xác định đường dẫn gốc (BASE_PATH) dựa trên thuộc tính src
 *     của chính thẻ <script> đang nhúng file này.
 *   - Tải và chèn các partial dùng chung (include/header.html, include/footer.html)
 *     vào thẻ #site-header và #site-footer trên mỗi trang.
 *   - Chuẩn hóa các đường dẫn tương đối bên trong partial (href, src, action,
 *     url(...) trong style) theo BASE_PATH để hoạt động đúng ở cả trang chủ
 *     lẫn các trang nằm trong thư mục con pages/<nhóm>/.
 *
 * Yêu cầu chạy:
 *   Mở qua local server (ví dụ: python3 -m http.server) do trình duyệt chặn
 *   fetch() khi mở trực tiếp bằng giao thức file://.
 */

const currentScript = document.currentScript;
const scriptSrc = currentScript ? currentScript.getAttribute("src") || "" : "";
const BASE_PATH = scriptSrc.replace(/assets\/js\/main\.js(?:\?.*)?$/, "");

/**
 * Kiểm tra xem một giá trị URL có phải là đường dẫn tương đối nội bộ hay không.
 * Bỏ qua liên kết rỗng, anchor (#), đường dẫn tuyệt đối (/), giao thức ngoài
 * (http/https/mailto/tel/data/javascript) hoặc đường dẫn bắt đầu bằng "//".
 */
function isRelativePath(value) {
  if (!value) return false;
  return !/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(value.trim());
}

/**
 * Chuyển đổi đường dẫn tương đối tính từ thư mục gốc thành đường dẫn hợp lệ
 * cho trang hiện tại (ví dụ: "assets/..." -> "../../assets/...").
 */
function resolveFromRoot(path) {
  if (!BASE_PATH || !isRelativePath(path)) return path;
  return BASE_PATH + path;
}

/**
 * Chuẩn hóa toàn bộ đường dẫn tương đối trong phần tử partial vừa được chèn.
 * Áp dụng cho: href, src, action và background-image url(...) inline.
 */
function normalizePartialPaths(container) {
  if (!BASE_PATH) return;

  ["href", "src", "action"].forEach((attr) => {
    container.querySelectorAll(`[${attr}]`).forEach((node) => {
      const raw = node.getAttribute(attr);
      if (isRelativePath(raw)) {
        node.setAttribute(attr, resolveFromRoot(raw));
      }
    });
  });

  container.querySelectorAll("[style*='url(']").forEach((node) => {
    const style = node.getAttribute("style");
    const updated = style.replace(
      /url\((['"]?)([^'")]+)\1\)/g,
      (match, quote, urlPath) => {
        if (!isRelativePath(urlPath)) return match;
        return `url(${quote}${resolveFromRoot(urlPath)}${quote})`;
      }
    );
    node.setAttribute("style", updated);
  });
}

/**
 * Cuộn ngang thanh danh mục sản phẩm trên header bằng 2 nút mũi tên.
 * Thanh danh mục ẩn thanh cuộn (overflow-hidden) và được cuộn bằng scrollBy.
 * Nút mũi tên tự mờ/khóa khi danh mục đã ở đầu hoặc cuối.
 */
function initCategoryMenuScroll(container) {
  const menu = container.querySelector("#categoryMenu");
  const buttons = container.querySelectorAll("[data-category-scroll]");
  if (!menu || !buttons.length) return;

  const updateButtons = () => {
    const maxScroll = menu.scrollWidth - menu.clientWidth;
    buttons.forEach((button) => {
      const direction = Number(button.dataset.categoryScroll);
      const atEdge = direction < 0 ? menu.scrollLeft <= 0 : menu.scrollLeft >= maxScroll - 1;
      button.disabled = atEdge;
      button.classList.toggle("opacity-25", atEdge);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const distance = Number(button.dataset.categoryScroll) * 240;
      menu.scrollBy({ left: distance, behavior: "smooth" });
    });
  });

  menu.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);
  updateButtons();
}

/**
 * Nạp một partial HTML vào selector đích.
 * @param {string} selector - CSS selector của thẻ chứa (vd: "#site-header").
 * @param {string} partialPath - Đường dẫn partial tính từ gốc (vd: "include/header.html").
 */
async function loadPartial(selector, partialPath) {
  const target = document.querySelector(selector);
  if (!target) return;

  const response = await fetch(resolveFromRoot(partialPath));
  if (!response.ok) return;

  target.innerHTML = await response.text();
  normalizePartialPaths(target);
  initCategoryMenuScroll(target);
}

// Khởi chạy sau khi DOM đã sẵn sàng; yêu cầu nạp Bootstrap JS trước file này.
document.addEventListener("DOMContentLoaded", () => {
  loadPartial("#site-header", "include/header.html");
  loadPartial("#site-footer", "include/footer.html");
});
