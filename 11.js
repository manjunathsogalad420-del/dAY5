Area of Triangle in JavaScript:

Formula: `Area = 0.5 _ base _ height`

Copy this code:
let base = 10;
let height = 5;

let area = 0.5 * base * height;

console.log("Base = " + base);
console.log("Height = " + height);
console.log("Area of Triangle = " + area);
Run:
node variablr.js
Output:
Base = 10
Height = 5
Area of Triangle = 25
---

Want the second type also? When 3 sides are given (a, b, c) using Heron's formula:
let a = 5;
let b = 6;
let c = 7;

let s = (a + b + c) / 2;
let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

console.log("Area = " + area);
Which one your sir gave? Base-height wala, or 3 sides wala?