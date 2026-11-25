/*
  Errors Found & Fixed:
  (grade.html, Line 9): onsubmit="checkMark()" did not return false, causing the form to refresh and wipe out the result.
  (grade.html, Line 17): onclick="showtable()" had a lowercase "t" instead of matching showTable().
  (grade.html, Line 19): <script src="grades.js"> pointed to a non-existent file instead of grade.js.
  (grade.js, Line 5): if (name = "") used single "=" assignment instead of "===" comparison, making empty names pass.
  (grade.js, Line 14): if (mark < 0 && mark > 100) can never be true at once; should be "||" (or) to reject marks outside 0-100.
  (grade.js, Line 30): style.colour used British spelling instead of valid CSS property style.color.
  (grade.js, Line 38): loop started at i = 1 instead of i = 0, skipping grade "A" (index 0) in the table.
  (grade.js, Line 42): .innerHtml used wrong capitalization instead of .innerHTML.
*/

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markRaw = document.forms["gradeForm"]["mark"].value.trim();
  const resultEl = document.getElementById("result");
  const timeEl = document.getElementById("checkedTime");

  // Check for empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Check for empty mark field (Part 2, Step 5)
  if (markRaw === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Reject non-numeric input (also guard against values like "12abc" via Number)
  const markNum = Number(markRaw);
  if (isNaN(markNum)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = parseInt(markNum, 10);

  // Check valid mark range (0 to 100 inclusive)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine letter grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Display result and set color by grade (Part 2, Step 6)
  resultEl.innerHTML = name + " got grade " + grade;
  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Display current date and time of the check (Part 2, Step 8)
  timeEl.innerHTML = "Checked on: " + new Date();

  // Keep the page from reloading
  return false;
}

// Fill the mark input with a random integer from 0 to 100 (Part 2, Step 7)
function randomMark() {
  const randomValue = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomValue;
}

function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table>";
  tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

  // Start at index 0 so all grades (A, B, C, F) are included
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}