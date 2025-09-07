//?REDUCE JS MTHOD 
// bilkull kuch esa hi hai jesa ek fake storage hota hai ...

// const myNums=[1,2,3,4,5]
// const mytotal = myNums.reduce(function(acc, curr){
//     return acc+curr;
// },0/* ye o initialize kar rha hai accumulator ko 0 se */)
// console.log(mytotal);
const myNums=[1,2,3,4,5]
const mytotal = myNums.reduce((acc, curr)=> acc+curr,0)
console.log(mytotal);


const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(priceToPay);