function compute() {
  var principal = Number(document.getElementById("principal").value);
  var rate = Number(document.getElementById("rate").value);
  var years = Number(document.getElementById("years").value);

  if (principal <= 0 || isNaN(principal)) {
    alert("Enter a positive number");
    document.getElementById("principal").focus();
    return;
  }

  var interest = calculate(principal, rate, years);
  var amount = principal + interest;
  var year = new Date().getFullYear() + years;

  document.getElementById("result").innerHTML =
    "If you deposit <mark>$" + principal + "</mark>,<br>" +
    "at an interest rate of <mark>" + rate + "%</mark>.<br>" +
    "You will receive an amount of <mark>$" + amount + "</mark>,<br>" +
    "in the year <mark>" + year + "</mark><br>";
}

function calculate(principal, rate, years) {
  return (Number(principal) * Number(rate) * Number(years)) / 100;
}

function updateRate() {
  var rateval = document.getElementById("rate").value;
  document.getElementById("rate_val").innerText = rateval + "%";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculate };
}
