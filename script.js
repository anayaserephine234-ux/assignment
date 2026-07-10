var studentNamesLiteral = [];

var studentNamesObject = new Array();

var stringsArray = ["Apple", "Banana", "Cherry"];

var numbersArray = [10, 20, 30, 40];

var booleanArray = [true, false, true, false];

var mixedArray = ["Anaya", 22, true, null];

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h2>Qualifications:</h2>");
document.write("<ol>");
for (var i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");
document.write("<br>");

var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;
for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + students[i] + " is " + scores[i] + ". Percentage: " + percentage + "%<br>");
}
document.write("<br>");

var colors = ["Red", "Green", "Blue"];
document.write("Initial colors: " + colors.join(", ") + "<br>");

var colorToBeginning = prompt("Enter a color to add to the beginning:");
colors.unshift(colorToBeginning);
document.write("After adding color to beginning: " + colors.join(", ") + "<br>");

var colorToEnd = prompt("Enter a color to add to the end:");
colors.push(colorToEnd);
document.write("After adding color to end: " + colors.join(", ") + "<br>");

colors.unshift("Yellow", "Purple");
document.write("After adding two more colors to beginning: " + colors.join(", ") + "<br>");

colors.shift();
document.write("After deleting first color: " + colors.join(", ") + "<br>");

colors.pop();
document.write("After deleting last color: " + colors.join(", ") + "<br>");

var indexToAdd = parseInt(prompt("Enter the index where you want to add a color:"));
var colorName = prompt("Enter color name to add:");
colors.splice(indexToAdd, 0, colorName);
document.write("After adding color at index " + indexToAdd + ": " + colors.join(", ") + "<br>");

var indexToDelete = parseInt(prompt("Enter the index from where you want to delete color(s):"));
var countToDelete = parseInt(prompt("How many colors do you want to delete?"));
colors.splice(indexToDelete, countToDelete);
document.write("After deleting color(s): " + colors.join(", ") + "<br><br>");

var studentScores = [320, 230, 480, 120];
document.write("Scores of Students : " + studentScores.join(",") + "<br>");
studentScores.sort(function(a, b) { return a - b; });
document.write("Ordered Scores of Students : " + studentScores.join(",") + "<br><br>");

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("Cities list:<br>" + cities.join(",") + "<br><br>");
var selectedCities = cities.slice(2, 4);
document.write("Selected cities list:<br>" + selectedCities.join(",") + "<br><br>");

var arr = ["This ", " is ", " my ", " cat"];
document.write("Array:<br>" + arr.join(",") + "<br><br>");
var singleString = arr.join("");
document.write("String:<br>" + singleString + "<br><br>");

var fifoDevices = [];
fifoDevices.push("keyboard");
fifoDevices.push("mouse");
fifoDevices.push("printer");
fifoDevices.push("monitor");
document.write("Devices:<br>" + fifoDevices.join(",") + "<br><br>");
document.write("Out:<br>" + fifoDevices.shift() + "<br>");
document.write("Out:<br>" + fifoDevices.shift() + "<br>");
document.write("Out:<br>" + fifoDevices.shift() + "<br>");
document.write("Out:<br>" + fifoDevices.shift() + "<br><br>");

var lifoDevices = [];
lifoDevices.push("keyboard");
lifoDevices.push("mouse");
lifoDevices.push("printer");
lifoDevices.push("monitor");
document.write("Devices:<br>" + lifoDevices.join(",") + "<br><br>");
document.write("Out:<br>" + lifoDevices.pop() + "<br>");
document.write("Out:<br>" + lifoDevices.pop() + "<br>");
document.write("Out:<br>" + lifoDevices.pop() + "<br>");
document.write("Out:<br>" + lifoDevices.pop() + "<br><br>");

var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (var i = 0; i < manufacturers.length; i++) {
    document.write("<option value='" + manufacturers[i] + "'>" + manufacturers[i] + "</option>");
}
document.write("</select>");var emptyMultiArray = [[]];

var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
for (var i = 0; i < matrix.length; i++) {
    document.write(matrix[i].join(" ") + "<br>");
}
document.write("<br>");

for (var i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}
document.write("<br>");

var tableNumber = parseInt(prompt("Enter a number to show its multiplication table"));
var tableLength = parseInt(prompt("Enter length multiplication table"));
document.write("Multiplication table of " + tableNumber + "<br>");
document.write("Length " + tableLength + "<br><br>");
for (var i = 1; i <= tableLength; i++) {
    document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
}
document.write("<br>");

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}
document.write("<br>");
for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}
document.write("<br>");

document.write("<h3>Counting:</h3>");
var countingArray = [];
for (var i = 1; i <= 15; i++) {
    countingArray.push(i);
}
document.write(countingArray.join(", ") + "<br>");

document.write("<h3>Reverse counting:</h3>");
var reverseArray = [];
for (var i = 10; i >= 1; i--) {
    reverseArray.push(i);
}
document.write(reverseArray.join(", ") + "<br>");

document.write("<h3>Even:</h3>");
var evenArray = [];
for (var i = 0; i <= 20; i += 2) {
    evenArray.push(i);
}
document.write(evenArray.join(", ") + "<br>");

document.write("<h3>Odd:</h3>");
var oddArray = [];
for (var i = 1; i < 20; i += 2) {
    oddArray.push(i);
}
document.write(oddArray.join(", ") + "<br>");

document.write("<h3>Series:</h3>");
var seriesArray = [];
for (var i = 2; i <= 20; i += 2) {
    seriesArray.push(i + "k");
}
document.write(seriesArray.join(", ") + "<br><br>");

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
var found = false;
var indexFound = -1;
for (var i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        found = true;
        indexFound = i;
        break;
    }
}
if (found) {
    document.write(userInput + " is <b>available</b> at index " + indexFound + " in our bakery<br><br>");
} else {
    document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery<br><br>");
}

var largestArray = [24, 53, 78, 91, 12];
document.write("Array items: " + largestArray.join(",") + "<br>");
var maxNumber = largestArray[0];
for (var i = 1; i < largestArray.length; i++) {
    if (largestArray[i] > maxNumber) {
        maxNumber = largestArray[i];
    }
}
document.write("The largest number is " + maxNumber + "<br><br>");

var smallestArray = [24, 53, 78, 91, 12];
document.write("Array items: " + smallestArray.join(",") + "<br>");
var minNumber = smallestArray[0];
for (var i = 1; i < smallestArray.length; i++) {
    if (smallestArray[i] < minNumber) {
        minNumber = smallestArray[i];
    }
}
document.write("The smallest number is " + minNumber + "<br><br>");

var multiplesOf5 = [];
for (var i = 5; i <= 100; i += 5) {
    multiplesOf5.push(i);
}
document.write(multiplesOf5.join(", ") + ",<br>");