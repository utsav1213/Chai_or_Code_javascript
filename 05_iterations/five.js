const coding = ["js", "ruby", "java", "python", "cpp"];

// forEach() is a method used to execute a function once for every element in an array.
// Think of it as: "Go through every element and perform this action."
coding.forEach(function (val) {
        console.log(val)
})
    

// function printMe(item){
//     console.log(item);
// }

// coding.forEach(printMe)

// coding.forEach( (item, index, arr)=> {
//     console.log(item, index, arr);
// } )

const myCoding = [
  {
    languageName: "javascript",
    languageFileName: "js",
  },
  {
    languageName: "java",
    languageFileName: "java",
  },
  {
    languageName: "python",
    languageFileName: "py",
  },
];

myCoding.forEach((item) => {
  console.log(item.languageName);
});



// 5. forEach() with a Map
// Remember your previous question about Maps? A Map also has its own forEach() method.
// const myMap = new Map();

// myMap.set("name", "Rahul");
// myMap.set("age", 22);

// myMap.forEach((value, key) => {
//     console.log(key, value);
// });


// Output:
// name Rahul
// age 22


// Notice the parameter order:
// - Array forEach: (element, index, array)
// - Map forEach: (value, key, map)
