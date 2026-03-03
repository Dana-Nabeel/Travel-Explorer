// const ageInDays = (obj) => {
//     const age = obj.age;
//     return age !== undefined ? (typeof age === 'number' && age > 0 ? age * 365 : "Your age should be a positive number!") : "Invalid input!";
// }
   
// console.log(ageInDays({name: "Dana", age: 28}))
// console.log(ageInDays({name: "Tameem", age: 2}))
// console.log(ageInDays({name: "Alex", age: -5}))
// console.log(ageInDays({name: "Sam"}))


const calc = (x , y, operation) => {
    return (typeof x !== 'number' || (operation !== 'sqrt' && typeof y !== 'number')) ? "Invalid input! Please enter numbers for x and y (except for sqrt, which only needs x)" : (
        (operation.toLowerCase() == "sum" || operation === "+") ? x + y :
        (operation.toLowerCase() === "subtract" || operation === "-") ? x - y : 
        (operation.toLowerCase() === "multiply" || operation === "*") ? x * y :
        (operation.toLowerCase() === "modulus" || operation === "%")? (y !== 0 ? x % y : "Division by zero is not allowed!") :
        (operation.toLowerCase() === "power" || operation === "^") ? Math.pow(x, y) :
        (operation.toLowerCase() === "divide" || operation === "/") ? (y !== 0 ? x / y : "Division by zero is not allowed!") :
        (operation.toLowerCase() === "sqrt") ? (x >= 0 ? Math.sqrt(x) : "x must be a positive number!") : "Invalid operation! Supported: sum/+, subtract/-, multiply/*, modulus/%, power/^, divide//, sqrt."
    );
}

console.log(calc(4, 5, "sum"))

console.log(calc(4, 5, "-"))
console.log(calc(4, 5, "MULTIPLY"))
console.log(calc(4, 0, "%"))
console.log(calc(4, 3, "power"))
console.log(calc(4, 0, "/"))
console.log(calc(16, null, "sqrt"))
console.log(calc(-16, null, "sqrt"))
console.log(calc(4, 5, "Sum"))
console.log(calc(3, 3, 'any thing'))
console.log(calc(4, "6", "sum"))