let studentProfile = {};

function saveProfile() {
  const name = document.getElementById("name").value.trim();
  const birthYear = document.getElementById("birthYear").value;
  const city = document.getElementById("city").value.trim();

  if (!name || !birthYear || !city) {
    alert("Please fill in all fields!");
    return;
  }

  studentProfile = {
    name: name,
    birthYear: parseInt(birthYear),
    city: city,
  };

  document.getElementById("profileOutput").innerHTML = `
    <strong>Profile Saved:</strong><br>
    Name: ${name}<br>
    Birth Year: ${birthYear}<br>
    City: ${city}
  `;
}

function checkAge() {
  if (!studentProfile.birthYear) {
    alert("Please save your profile first!");
    return;
  }

  const currentYear = new Date().getFullYear();
  const age = currentYear - studentProfile.birthYear;
  let eligibility = age >= 18 ? " Eligible for college registration" : "❌ Not eligible yet";

  document.getElementById("ageOutput").innerHTML = `
    Your age: <strong>${age}</strong><br>${eligibility}
  `;
}

function showGreeting() {
  if (!studentProfile.name) {
    alert("Please save your profile first!");
    return;
  }

  const hours = new Date().getHours();
  let greet = "";

  if (hours < 12) greet = "Good Morning 🌞";
  else if (hours < 18) greet = "Good Afternoon ☀️";
  else greet = "Good Evening 🌙";

  document.getElementById("greetOutput").innerHTML = `
    ${greet}, <strong>${studentProfile.name}</strong> from ${studentProfile.city}!
  `;
}

function calculate(operator) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const output = document.getElementById("calcOutput");

  if (isNaN(num1) || isNaN(num2)) {
    output.innerText = "Please enter both numbers!";
    return;
  }

  let result;
  switch (operator) {
    case "+": result = num1 + num2; break;
    case "-": result = num1 - num2; break;
    case "*": result = num1 * num2; break;
    case "/":
      result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero!";
      break;
    default:
      result = "Invalid operator!";
  }

  output.innerHTML = `Result: <strong>${result}</strong>`;
}

const quotes = [
  "Believe you can and you're halfway there. ",
  "Success doesn’t come to you, you go to it. ",
  "Do something today that your future self will thank you for. ",
  "Dream big, work hard, stay humble. ✨",
  "Push yourself, because no one else is going to do it for you. "
];

function showQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quoteOutput").innerHTML = quotes[randomIndex];
}

function viewJSON() {
  if (Object.keys(studentProfile).length === 0) {
    alert("Please save your profile first!");
    return;
  }

  document.getElementById("jsonOutput").innerText = JSON.stringify(studentProfile, null, 2);
}
