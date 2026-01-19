let captchaValue = "";

// MSSV + mật khẩu mẫu (demo)
const STUDENT = {
  mssv: "DE200140",
  password: "123456"
};

function genCaptcha() {
  captchaValue = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("captchaText").innerText = captchaValue;
}

function login() {
  const mssv = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const captcha = document.getElementById("captcha").value;

  // Kiểm tra captcha
  if (captcha != captchaValue) {
    alert("Sai mã xác minh!");
    genCaptcha();
    return;
  }

  // Kiểm tra MSSV + mật khẩu
  if (mssv === STUDENT.mssv && pass === STUDENT.password) {
    localStorage.setItem("login", "true");
    localStorage.setItem("mssv", mssv);
    window.location.href = "dashboard.html";
  } else {
    alert("Sai MSSV hoặc mật khẩu!");
  }
}

genCaptcha();
