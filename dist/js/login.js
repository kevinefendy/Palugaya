const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {

  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {

    alert("Email dan password wajib diisi!");
    return;

  }

  if (
    email === "saklar550@gmail.com" &&
    password === "123"
  ) {

    alert("Login berhasil!");

    window.location.href = "home.html";

  } else {

    alert("Email atau password salah!");

  }

});