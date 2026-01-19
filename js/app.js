// Chặn truy cập nếu chưa đăng nhập
if (!localStorage.getItem("login")) {
  window.location.href = "index.html";
}

// Hiển thị MSSV đã đăng nhập
document.getElementById("showMSSV").innerText =
  localStorage.getItem("mssv");

// Mở / đóng menu 3 gạch
function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("active");
}

// Log out
function logout() {
  localStorage.removeItem("login");
  localStorage.removeItem("mssv");
  window.location.href = "index.html";
}
