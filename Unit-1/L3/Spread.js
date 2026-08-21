//Spread ... means "unpacked values" or "spread out". It is used to expand an iterable (like an array or object) into individual elements. The spread operator is represented by three dots (...). It can be used in various contexts, such as function calls, array literals, and object literals.
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let combinedArray = [...arr1, ...arr2];
// console.log(combinedArray); // Output: [1, 2, 3, 4, 5, 6]
// const boys = ["John", "Mike", "David"];
// const girls = ["Sarah", "Emily", "Jessica"];
// const child=["anna","bella"];
// boys.concat(girls).concat(child); // Output: ["John", "Mike", "David", "Sarah", "Emily", "Jessica", "anna", "bella"]
// console.log(boys); // Output: ["John", "Mike", "David"]
// console.log(girls); // Output: ["Sarah", "Emily", "Jessica"]

    // const numbers = [6, 2, 3,4, 1, 5];
    // const copy = [...numbers]; // Using spread operator to create a copy of the array
    // copy.sort((a, b) => b - a); // Sorting the copy in descending order
    // console.log(numbers); // Output: [6, 2, 3, 4, 1, 5]
    // console.log(copy); // Output: [6, 5, 4, 3, 2, 1]

const students = {
    name:"Abhishek",
    cgpa: 9.5
};
const updatedStudent = {
    ...students,
    cgpa: 9.8, // Updating the cgpa property
    rollNo: 23 // Adding a new property rollNo
}
console.log(students); // Output: { name: 'Abhishek', cgpa: 9.5 }
console.log(updatedStudent); // Output: { name: 'Abhishek', cgpa: 9.8, rollNo: 23 }



//Rest operator: The rest operator is used to collect multiple elements into a single variable. It is represented by three dots (...) and is used in function parameters or destructuring assignments. It allows you to capture the remaining elements of an array or object into a new array or object.
// function printAll(...numbers){
//     console.log(numbers);
// }
// printAll(1, 2, 3, 4, 5); // Output: [1, 2, 3, 4, 5]

function sum(...numbers){
    let total = 0;
    for(let num of numbers){
        total += num;
    }
    return total;
}
console.log(sum(1, 2, 3, 4, 5)); // Output: 15

