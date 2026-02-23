let maxAttempts = 4;
let pin = "1234";
let attempts = 0;
let balance = 4000;
let sessionRunning = false;

while (attempts < maxAttempts) {
  let pinInput = prompt("Enter your PIN:");

  if (pinInput === pin) {
    console.log("PIN accepted. Welcome!");
    sessionRunning = true;
    break; // Exit PIN loop
  } else {
    attempts++;
    console.log("Incorrect PIN.");
  }
}

if (!sessionRunning) {
  console.log("Card blocked. Too many incorrect attempts.");
} else {

  let choice = prompt(
    "ATM Menu:\n1 - Check Balance\n2 - Withdraw Cash\n3 - Exit"
  );

  if (choice === "1") {
    console.log(`Your balance is: ${balance}`);
  } else if (choice === "2") {
    let amount = Number(prompt("Enter amount to withdraw:"));

    if (amount <= 0 || isNaN(amount)) {
      console.log("Invalid amount.");
    } else if (amount > balance) {
      console.log("Insufficient balance.");
    } else {
      balance -= amount;
      console.log(`Withdrawal successful\nNew balance: ${balance}`);
    }
  } else if (choice === "3") {
    console.log("Thank you for using the ATM.");
  } else {
    console.log("Invalid choice. Please select 1, 2, or 3.");
  }
}