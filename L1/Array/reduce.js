let marks = [1,2,3,4,5,6,7,8,9,10];

let newmarks = marks.reduce((accumulator,currentvalue)=>{
    return accumulator+currentvalue;
},0);
console.log(newmarks);