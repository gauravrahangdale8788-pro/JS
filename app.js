// const person ={
//     name:"gaurav ",
//     age:20,
//     city:" delhi",
// };
// console.log(name,age ,city);


const arrayAverage = (arr) => {
  let sum = arr.reduce((total, num) => total + num, 0);
  return sum / arr.length;
};
console.log(arrayAverage([1,25545,56565,455445,556454]));
