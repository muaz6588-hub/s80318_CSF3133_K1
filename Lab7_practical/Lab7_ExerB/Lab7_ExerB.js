// Contact button message
document.getElementById("contactBtn").addEventListener("click", function () {
  document.getElementById("contactMsg").textContent = "Contact Coach Aiman: aiman@kampusfit.my";
});

// Form progress bar (25% per filled field)
const inputs = [
  document.getElementById("name"),
  document.getElementById("email"),
  document.getElementById("phone"),
  document.getElementById("activity")
];

const fill = document.getElementById("progressFill");
const percentText = document.getElementById("percentText");
const readyMsg = document.getElementById("readyMsg");

function updateProgress() {
  let done = 0;

  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].value.trim() !== "") {
      done++;
    }
  }

  const percent = done * 25;
  fill.style.width = percent + "%";
  percentText.textContent = percent + "%";
  readyMsg.textContent = percent === 100 ? "Ready to submit!" : "";
}

for (let i = 0; i < inputs.length; i++) {
  inputs[i].addEventListener("input", updateProgress);
  inputs[i].addEventListener("change", updateProgress);
}

// Form submit alert
document.getElementById("joinForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Registration submitted!");
});