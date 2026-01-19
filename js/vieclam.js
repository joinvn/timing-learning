let danhSach = JSON.parse(localStorage.getItem("tietkiem")) || [];
hienThi();

function themTietKiem() {
  const ngay = document.getElementById("ngay").value;
  const tien = Number(document.getElementById("tien").value);

  if (!ngay || !tien) return;

  danhSach.push({ ngay, tien });
  luu();
}

function xoa(index) {
  danhSach.splice(index, 1);
  luu();
  thongBao("Đã xóa dữ liệu");
}

function sua(index) {
  const tienMoi = prompt("Nhập số tiền mới:");
  if (tienMoi) {
    danhSach[index].tien = Number(tienMoi);
    luu();
    thongBao("Đã sửa dữ liệu");
  }
}

function luu() {
  localStorage.setItem("tietkiem", JSON.stringify(danhSach));
  hienThi();
}

function hienThi() {
  const ul = document.getElementById("danhsach");
  ul.innerHTML = "";
  let tong = 0;

  danhSach.forEach((item, index) => {
    tong += item.tien;
    ul.innerHTML += `
      <li>
        Ngày ${item.ngay}: ${item.tien} VNĐ
        <button onclick="sua(${index})">Sửa</button>
        <button onclick="xoa(${index})">Xóa</button>
      </li>
    `;
  });

  document.getElementById("tong").innerText = tong;
}

function thongBao(msg) {
  document.getElementById("thongbao").innerText = msg;
}
