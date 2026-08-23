// const student1={
//     name:"John",
//     age:20
// }
//shallow copy
// const student2=student1;
// student2.name="Jane";
// console.log(student1.name); // Output: Jane
// console.log(student1===student2); // Output: true
// //deep copy
// const student3={...student1};
// student3.name="Mike";
// console.log(student1.name); // Output: Jane
// console.log(student1===student3); // Output: false

const userdetails = {
    name: "Alice",
    rollNo: 101,
    address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
    }
}

//how to check if two objects are same or not ? ans: Use === to check if two variables reference the same object in memory
const userdetails2 = {...userdetails};
userdetails2.name = "Bob";
userdetails2.address = "Los Angeles";
console.log(userdetails.name); // Output: Alice
console.log(userdetails===userdetails2); // Output: false
console.log(userdetails.name===userdetails2.name); // Output: true why? reference is same ?
console.log(userdetails.address.city===userdetails2.address.city); // Output: true