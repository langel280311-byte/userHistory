let name = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));

if (isNaN(age)) {
    console.error("Error: Please enter a valid age in numbers.");
} else if (age < 18) {
    alert("Hello " + name + ", you are underage. Keep learning and enjoying coding");
} else {
    alert("Hello " + name + ", you are an adult. Get ready for great opportunities in the programming world");
}