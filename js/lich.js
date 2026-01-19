function diemDanh(thu, trangThai) {
  if (trangThai === "") {
    localStorage.removeItem("diemdanh_" + thu);
    thongBao("Đã xóa điểm danh " + thu);
  } else {
    localStorage.setItem("diemdanh_" + thu, trangThai);
    thongBao("Điểm danh " + thu + ": " + trangThai);
  }
}

function thongBao(msg) {
  document.getElementById("thongbao").innerText = msg;
}
