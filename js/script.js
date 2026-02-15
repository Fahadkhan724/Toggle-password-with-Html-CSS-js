let password = document.getElementById("password");
let showbtn = document.querySelector("span i");

showbtn.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    showbtn.classList.add("hide-btn");
  } else {
    password.type = "password";
    showbtn.classList.remove("hide-btn");
  }
});
