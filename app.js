const chocolatePrice = 5;

// Ask user for total bill and payment
const billAmount = Number(prompt("Enter total bill amount:"));
const paidAmount = Number(prompt("Enter paid amount:"));

if (paidAmount < billAmount) {
  console.log("Insufficient payment!");
} else {
  let remaining = paidAmount - billAmount;

  let chocolates = Math.floor(remaining / chocolatePrice);
  let cashReturn = remaining % chocolatePrice;

  if (remaining === 0) {
    console.log("No return amount.");
  } else {
    console.log("Return details:");
    console.log("Chocolates:", chocolates);
    console.log("Cash:", cashReturn, "rs");
  }
}


