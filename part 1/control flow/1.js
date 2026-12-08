// const myobj={
//     "India":"In",
//     "France":"Fr",
//     "Germany":"Gr",
// }

// for(const key in myobj){
//     console.log(`${key} shortcut is ${myobj[key]}`);
// }


//forEach loop
// const coding=["js", "python", "cpp", "java", "ruby"]
// // coding.forEach((i)=>{console.log(i);})

// //it has more parameters like
// coding.forEach((item, index, arr)=>{console.log(item, index, arr );})

//accessing objects in an array through foreach loop
// const arr=[
//     {
//         Language:"Python",
//         Extension:"py"
//     },
//     {
//         Language:"C",
//         Extension:"c"
//     },
//     {
//         Language:"C++",
//         Extension:"cpp"
//     }
// ]

// arr.forEach((obj)=>{console.log(obj.Language);})
// arr.forEach((obj)=>{console.log(obj.Extension);})

//filter is used to get a return value because for each loop can be stored in a variable but it doesnt return values

// const nums=[1, 2, , 3, 4, 5, 6, 7, 8, 9 ]
// const onenums =nums.filter((number)=> number>6)
// console.log(onenums);

// //now lets try same with scope
// const twonums =nums.filter((number)=> {
//     number>6}
// )
// console.log(twonums);

// //It shows undefined because if you have a scope you have to return the value by using the return keyword

// const threenums =nums.filter((number)=> {
//     return number>6}
// )
// console.log(threenums); // now we get the same result

//Same result with forEach is possible! and here's how

// const oldnums=[]
// nums.forEach((num)=>
//     {
//         if (num > 6) {
//             oldnums.push(num)
//         }
//     }
// )
// console.log(oldnums);

//filter usage

// const books = [
//   {
//     id: 1,
//     title: "Dune",
//     author: "Frank Herbert",
//     year: 1965,
//     genre: "Sci-Fi",
//     available: true
//   },
//   {
//     id: 2,
//     title: "Neuromancer",
//     author: "William Gibson",
//     year: 1984,
//     genre: "Sci-Fi",
//     available: false
//   },
//   {
//     id: 3,
//     title: "Project Hail Mary",
//     author: "Andy Weir",
//     year: 2021,
//     genre: "Sci-Fi",
//     available: true
//   },
//   {
//     id: 4,
//     title: "The Hobbit",
//     author: "J.R.R. Tolkien",
//     year: 1937,
//     genre: "Fantasy",
//     available: true
//   },
//   {
//     id: 5,
//     title: "The Name of the Wind",
//     author: "Patrick Rothfuss",
//     year: 2007,
//     genre: "Fantasy",
//     available: false
//   },
//   {
//     id: 6,
//     title: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
//     year: 1925,
//     genre: "Classic",
//     available: true
//   },
//   {
//     id: 7,
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     year: 1813,
//     genre: "Classic",
//     available: true
//   },
//   {
//     id: 8,
//     title: "To Kill a Mockingbird",
//     author: "Harper Lee",
//     year: 1960,
//     genre: "Classic",
//     available: false
//   },
//   {
//     id: 9,
//     title: "The Girl with the Dragon Tattoo",
//     author: "Stieg Larsson",
//     year: 2005,
//     genre: "Mystery",
//     available: true
//   },
//   {
//     id: 10,
//     title: "Gone Girl",
//     author: "Gillian Flynn",
//     year: 2012,
//     genre: "Mystery",
//     available: true
//   }
// ];

// // let userbooks=books.filter((bk)=> bk.genre==="Classic")
// // console.log(userbooks);

// //With scope
// userbooks=books.filter((bk)=> {
//     return bk.genre==="Classic" && bk.year>=200})
// console.log(userbooks);

const myNums=[1, 2, 3, 4, 5, 6, 7, 8, 9]

// const newNums=myNums.map((num)=>{ return num+10})
// console.log(newNums);
const newnums = myNums
                .map((num)=>num*10)
                .map((num)=>num+1)
                .filter((num)=> num>=40)

console.log(newnums);

//this is just nested filter map