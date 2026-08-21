const order = {
    orderID: 12345,
    customer:{name: "John Doe", phone: "123-456-7890"},
    items: [
        {itemID: 1, name: "Laptop", quantity: 1, price: 1000} 
    ], totoalAmount: 1000,
};
// Q1: Destructure orderId, customer'name, and the first item - in one statement
const { orderID, customer:{name},items:[firstItem]} = order;
console.log(orderID); // Output: 12345

// Q2: Create discounted = same order but total =500000, without changing order
const discounted = {...order, totalAmount: 500000};
console.log(discounted); // Output: { orderID: 12345, customer: { name: 'John Doe', phone: '123-456-7890' }, items: [ { itemID: 1, name: 'Laptop', quantity: 1, price: 1000 } ], totalAmount: 500000 }
// Q3: Split order into orderID, and everything else
    const {orderID:id, ...rest} = order;
    console.log(id);
    