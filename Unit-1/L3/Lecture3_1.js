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
const user ={
    id:7,
    profile: {
        fullName: "Abhishek Kumar",
        city: "Patna",
        country: "India"
    }
};

const {profile:{fullName, city, country}} = user;
console.log(fullName);
console.log(city);
console.log(country);