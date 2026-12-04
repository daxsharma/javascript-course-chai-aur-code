// Stack--> primitive
// let myName="Daksh";
// let otherName=myName;
// othername="Rahul";
// console.log(myName);
// console.log(othername);
/* here the last value of othername was printed because primitive datatypes work on the
stack model where they pull the last value of the data type up and notice the the variable
myName didnt change because when put in front of a operator it just gives you a copy of the 
varaiable myName not the variable itself so the variable myName stays the same*/
// Heap--> Non primitive
// let obj1={
//     daksh:34,
//     Nitin:43,
//     aman:64

// };

// obj1={
//     daksh:3478,
//     Nitin:4873,
//     aman:6754

// };
// let obj2=obj1;
// console.log(obj1);
// console.log(obj2);


/* Here both wil print the same value even though obj1 was on the right
hand side of the operator since objects being a non primitive datatype they
draw memory from a heap which gives them both the same value and changes the
obj1 as well*/


//------------------------------------------------------------------------------------
//Arrays
