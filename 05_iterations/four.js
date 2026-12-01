const myObject = {
  js: "javascript",
  cpp: "C++",
  rb: "ruby",
  swift: "swift by apple",
};
// for (const key in myObject) {
//   console.log(`${key} shortcut is for ${myObject[key]}`);
// }
const programming = ["js", "rb", "py", "java", "cpp"]

// for (const key in programming) {
//     console.log(key,'->',programming[key]);
// }
// for in return index in the array. and key in the object

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const key in map) {
    console.log(key);
}

// it will return nothing in map
//Because in JavaScript, for...in is designed to iterate over an object's enumerable property keys, not a Map's entries.

// A Map is a special data structure, so for...in won't normally print its contents.