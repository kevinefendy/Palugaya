const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e) {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword =
    document.getElementById("confirmPassword").value;

  if (
    !name ||
    !email ||
    !password ||
    !confirmPassword
  ) {
    alert("Semua field wajib diisi!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Password tidak sama!");
    return;
  }

  let users =
    JSON.parse(localStorage.getItem("users")) || [];

  const emailExist = users.find(
    user => user.email === email
  );

  if (emailExist) {
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({
    name,
    email,
    password
  });

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  alert("Registrasi berhasil!");

  window.location.href = "login.html";

});