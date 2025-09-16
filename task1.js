const currencysymbol = "₹"
const categories = ["rent", "groceries", "EB"];

let currentbalance = 0;
let category = "rent";
let description = "rent";

let income = 9000;
let expense = 2500;

let is_expense = true;

let transaction = {
    id: 1,
    amount: 2500,
    type: expense,
    category: categories,
    date: "13-9-2025",
};

let transactions = [transaction];

let selectedtransaction = null;
let notassigned;

currentbalance = currentbalance + income;
currentbalance = currentbalance-expense;

let bigexpense = expense < 2000;
let validtransaction = expense > 0 && category !== "EB";

console.log("currentbalance:", currencysymbol + currentbalance);
console.log("categories:", categories);
console.log("Transaction:", transaction);
console.log("All Transactions:", selectedtransaction);
console.log("Not Assigned Variable:", notassigned);
console.log("bigexpense > 5000?", bigexpense);
console.log("Is Transaction Valid?", validtransaction);



