let marks = [100,50,70,80,90,60,40,30,20,10];

//filter
let newmarks = marks.filter((value,index)=>{
    return value>50;
});
console.log(newmarks);

// difference between map and filter 
//map method is used to create a new array by applying a function to each element of the original array. It returns a new array with the same number of elements as the original array, but with the values transformed according to the provided function.
//filter method is used to create a new array by filtering out elements from the original array based on a condition. It returns a new array with only the elements that satisfy the provided condition, and the number of elements in the new array may be less than or equal to the number of elements in the original array.