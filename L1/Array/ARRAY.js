let marks = [100,50,70,80,90,60,40,30,20,10];
// console.log(marks);
// console.log(marks.length);

let newmarks = marks.slice(0,3);
// console.log(newmarks);
// console.log(marks);
// marks.splice(0,3);
console.log(marks);
marks.push(200);
console.log(marks);
marks.pop();
console.log(marks);
marks.unshift(300);
console.log(marks);
marks.shift();
console.log(marks);
marks.sort();
console.log(marks);
marks.sort((a,b)=>a-b);
//if a-b is negative then a will come before b
//if a-b is positive then b will come before a
//if a-b is 0 then a and b will remain unchanged
console.log(marks);
marks.reverse();
console.log(marks);


// let arr = [100,30,"hello",true,undefined,null,{},[],function(){},Symbol("id")];
// console.log(arr);
