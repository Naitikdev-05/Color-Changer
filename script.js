const box = document.querySelectorAll(".box");
const body = document.querySelector("body");

box.forEach(function (box) {
  box.addEventListener("click", function (e) {
    if (e.target.id == "gray") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "white") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "blue") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "yellow") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "pink") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "orange") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "green") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == "brown") {
      body.style.backgroundColor = e.target.id;
    }
  });
});
