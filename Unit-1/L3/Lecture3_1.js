const student = {
    name: "Abhishek",
    rollNo: 23,
    marks: 424
    
}
//const {useState} = require('react');

// console.log(student.name);
// console.log(student.rollNo);
// console.log(student.marks);

//destructuring

// const {name, rollNo, marks} = student;
// console.log(name);
// console.log(rollNo);
// console.log(marks);

//const{studentname}=student;


// const {name:naam, rollNo:roll,marks:mark} = student;
// console.log(naam);
// console.log(roll);
// console.log(mark);

//nested Desturctuing
//what is Destructuring?:- Ans:- Destructuring is a feature in JavaScript that allows you to unpack values from arrays or properties from objects into distinct variables. It provides a concise and readable way to extract data from complex structures.
const user ={
    id:7,
    profile: {
        fullName: "Abhishek Kumar",
        city: "Patna",
        country: "India"
    }
};

const {profile:{fullName, city, country,pincode="1542465"}} = user;//pincode is default value
console.log(fullName);
console.log(city);
console.log(country);
console.log(pincode); //1542465

//swap these values using destructuring
let a=10;
let b=20;
console.log("Before Swapping: ",a,b);
//destructuring
[a,b] = [b,a];
console.log("After Swapping: ",a,b);