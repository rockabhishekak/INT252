let marks = [100,50,70,80,90,60,40,30,20,10];

let newmarks = marks.every((value,index)=>{
    return value>50;
});
console.log(newmarks);