
// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text to number
const bill = Number(billText);

// Calculate leftover and each friend's share
const leftover = bill % friends;
const share = (bill - leftover) / friends;

// Check whether friends count is even or odd
const friendsCountIsEven = friends % 2 === 0;

// Check whether wallet has enough money
const canPay = wallet >= share && bill > 0;

// Test invalid number conversion
const invalidNumber = Number("ten");

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Friends count is even:", friendsCountIsEven);
console.log("Wallet is enough and bill is positive:", canPay);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" cannot be converted into a valid number.
