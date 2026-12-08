const myNums=[1, 2, 3]
let i=0 //initial value
const myTotal=myNums.reduce((acc,cv)=> acc + cv,i)
console.log(myTotal);