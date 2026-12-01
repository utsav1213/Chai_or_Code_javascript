// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5];

// for (const num of arr) {
//     console.log(num)
// }
// const greetings = "Hello world!";
// for (const letter of greetings) {
//   console.log(letter);
// }

//Maps
const map = new Map();
map.set("IN", "India");
map.set("USA", "United States of America");
map.set("Fr", "France");
map.set("IN", "India");
//No, a JavaScript Map object is an iterable, not an iterator
// console.log(map)
// for (const [key,value] of map) {
//      console.log(key,value)
//  }  

const myObject = {
  game1: "NFS",
  game2: "Spiderman",
};


// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
    
// }  // throw error because object is not iterable32
