const marvel_heros = ["thor", "Ironman", "spiderman"];
const dc_heros = ["superman", "flash", "batman"];

// marvel_heros.push(dc_heros)
// console.log(marvel_heros)
// console.log(marvel_heros[3][1]);

// const allHeros = marvel_heros.concat(dc_heros) //concat return new array
// console.log(allHeros)

const all_new_heros = [...marvel_heros, ...dc_heros];
// note-->> by using concat we can only merge 2 array but using spread operator we can merge as many as array we want
// console.log(all_new_heros)

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const real_another_array = another_array.flat(Infinity); // inside the flat we have to give deapth until which deapth we want our array to be get flatten.
// console.log(real_another_array)
// console.log(Array.isArray("HITESH"))
// console.log(Array.from("hitesh")) //it will form array from the string

// console.log(Array.from({ name: "utsav" }))  //it will return empty array

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));


// note->>>>>>>>>>>>>.
// Good question! The reason is that `Array.from()` does not convert an object's property values into an array automatically.

// Let's understand why.

// ### **1. Your code**

// ```
// console.log(Array.from({ name: "utsav" }));
// ```

// Output:  

// ```
// []
// ```

// Why?

// Because `Array.from()` expects one of these:

// 1. An **iterable** (like a string, array, Set, or Map).
// 2. An **array-like object** (an object with a `length` property and indexed elements).

// Your object:

// ```
// {
//     name: "utsav"
// }
// ```

// Has neither:

// - It is not iterable.
// - It doesn't have a `length` property.

// That's why you get an empty array.

// ### **2. Example: Using a string**

// ```
// console.log(Array.from("utsav"));
// ```

// Output:

// ```
// ["u", "t", "s", "a", "v"]
// ```

// Why?

// Because strings are iterable in JavaScript. `Array.from()` takes each character and puts it into an array.

// ### **3. Example: Using an array-like object**

// ```
// console.log(Array.from({
//     0: "utsav",
//     1: "javascript",
//     length: 2
// }));
// ```

// Output:

// ```
// ["utsav", "javascript"]
// ```

// Why?

// Because:

// - `0` represents the first element.
// - `1` represents the second element.
// - `length: 2` tells JavaScript that there are two elements.

// ### **4. What if you actually want to convert your object into an array?**

// You can use `Object` methods:

// ```
// let user = {
//     name: "utsav",
//     age: 25
// };
// ```

// **Object.keys()** – Gets property names.

// ```
// console.log(Object.keys(user));
// ```

// Output:

// ```
// ["name", "age"]
// ```

// **Object.values()** – Gets property values.

// ```
// console.log(Object.values(user));
// ```

// Output:

// ```
// ["utsav", 25]
// ```

// **Object.entries()** – Gets both keys and values.

// ```
// console.log(Object.entries(user));
// ```

// Output:

// ```
// [
//     ["name", "utsav"],
//     ["age", 25]
// ]
// ```

// ### **5. One interesting thing to remember**

// Compare these three:

// ```
// console.log(Array.from("utsav"));
// // ["u", "t", "s", "a", "v"]

// console.log(Array.from({0: "utsav", length: 1}));
// // ["utsav"]

// console.log(Array.from({name: "utsav"}));
// // []
// ```

// | Input                                       | Why?                            |
// | ------------------------------------------- | ------------------------------- |
// | String                                      | Iterable                        |
// | Object with `length` and indexed properties | Array-like                      |
// | Normal object                               | Neither iterable nor array-like |

// **Remember:** `Array.from()` converts iterable or array-like data into an array. It does not simply convert any JavaScript object into an array.

// If you want to convert a normal object, use `Object.keys()`, `Object.values()`, or `Object.entries()`.