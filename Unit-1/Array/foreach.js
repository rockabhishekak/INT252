    let marks = [100,50,70,80,90,60,40,30,20,10];
    //forEach method is used to iterate over each element of the array and perform a specific action on each element. It does not return a new array or value, but simply executes the provided function for each element in the array.
    marks.forEach((value,index)=>{
        console.log(value);
    });
    // for of loop
    for (let value of marks){
        console.log(value);
    }
    