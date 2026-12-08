const username = document.getElementById("username");
const password = document.getElementById("password");
const result = document.getElementById("result");

result.addEventListener("click", function () {
  if (username.value === "" || password.value === "") {
    result.textContent = "Iltimos, hamma joyni to'ldiring!";
    result.style.color = "red";
  } else {
    result.textContent = "Login muvaffaqiyatli!";
    result.style.color = "green";
  }
});
