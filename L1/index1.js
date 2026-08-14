// var name = "Abhishek";
// let rollno = 101;
// const marks = 424;
// var name = "Abhi";
// rollno = 15;


// if(true)
// {
//     var name = "kabhi";
//     let rollno = 26;
//     const marks = 45;
// }
// console.log(name);
// console.log(rollno);
// console.log(marks);

const student = {
    name: "Abhishek",
    rollno:23,
    marks:424
}
// const student = {
//     name: "Abhi",
//     rollno: 15,
//     marks: 45
// }// don't use const for object if you want to reassign it
// console.log(student.name);
// student.name="kabhi";
// console.log(student.name);

// function add(a,b){
//     return a+b;
// }
// console.log(add(2,3));
// const add1 = (a,b) =>{
//     return a+b;
// }
// console.log(add1(2,3));


//output is 0,1,2,3,4 because of closure and let is block scoped
for(let i=0;i<5;i++){
    setTimeout(()=>{
        console.log(i);
    },1000);
}
// output is 5,5,5,5,5 because of closure and var is function scoped
for(var i=0;i<5;i++){
    setTimeout(()=>{
        console.log(i);
    },1000);
}
