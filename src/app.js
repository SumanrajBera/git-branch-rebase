const tasks = require("./task");
const users = require("./user");

console.log("Task Management Application");

console.log("Users:", users.getUsers());
console.log("Tasks:", tasks.getTasks());