// Fixed automatic slideshow
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

// New section: Progress bar with percentage text, Reset button, and full message
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const message = document.getElementById("message");

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    bar.style.width = progress + "%";
    percent.textContent = progress + "%";
  }

  if (progress === 100) {
    message.textContent = "Registration full!";
    joinBtn.disabled = true;
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  bar.style.width = "0%";
  percent.textContent = "0%";
  message.textContent = "";
  joinBtn.disabled = false;
});

// New section: Independent FAQ collapsibles
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});