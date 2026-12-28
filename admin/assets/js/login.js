/**
 * Xử lý form đăng nhập quản trị — tệp: admin/assets/js/login.js
 * Trang quản trị demo KHÔNG ràng buộc tài khoản/mật khẩu:
 * nhập gì cũng được, để trống cũng vào thẳng dashboard (index.html).
 */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const errorBox = document.getElementById("loginError");
  const passwordInput = document.getElementById("password");
  const toggle = document.getElementById("togglePassword");

  if (toggle && passwordInput) {
    toggle.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      toggle.innerHTML = isPassword ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    });
  }

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (errorBox) {
      errorBox.classList.add("d-none");
      errorBox.classList.remove("d-flex");
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) {
      button.disabled = true;
      button.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span> Đang vào trang quản trị…';
    }

    setTimeout(() => {
      window.location.href = "index.html";
    }, 400);
  });
});
