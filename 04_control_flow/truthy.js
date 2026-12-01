const userEmail = [];
if (userEmail) {
  console.log("Got user email");
} else {
  console.log("Don't have user email");
}
// falsy values
// false,0,-0,BigInt 0n,"",null,undefined,NaN

//truthy values
// "0", 'false', " ", [], {}, function(){}

if (userEmail.length === 0) {
  console.log("Array is empty");
}

// const emptyObj = {};
// if (Object.keys(emptyObj).length === 0) {
//     console.log("Object is empty")
// }

// Nullish Coalescing Operator (??): null undefined

// The nullish coalescing operator (??) is used to provide a default value when the left-hand value is either null or undefined.
// let val1;
// // val1 = 5 ?? 10
// // val1 = null ?? 10
// // val1 = undefined ?? 15
// val1 = null ?? 10 ?? 20;

// console.log(val);

// console.log(val1);

// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");

//diff between ?? and ||

// || will check about falsy value in left side. if it's falsy value then it will return the value metion in right side.

// Optional Chaining (?.) in JavaScript
// Optional chaining lets you safely access a property inside an object without getting an error if something along the way is null or undefined.
// const user = {
//   name: "Rahul",
// };

// console.log(user.address.city); syntex error
// console.log(user?.address?.ciy); //undefined

// // const users = [{ name: "Rahul" }, { name: "Amit" }];

// console.log(users[0]?.name); // Rahul
// console.log(users[5]?.name); // undefined

const user = {};

const city = user.address?.city ?? "Unknown";

console.log(city);