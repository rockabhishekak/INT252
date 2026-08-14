const instockproducts = [
    {id:1,name:"laptop",price:55000,instock:true},
    {id:2,name:"mobile",price:15000,instock:true},
    {id:3,name:"tablet",price:25000,instock:false},
    {id:4,name:"desktop",price:35000,instock:true},
    {id:5,name:"smartwatch",price:5000,instock:false},
];
// print the names of all products
instockproducts.forEach((product) => {
    console.log(product.name);
});
