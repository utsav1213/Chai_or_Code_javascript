const user = {
    username: "hitesh",
    price:999,
    welcomeMessage: function () {
//    console.log(`${this.username} , welcome to website`);
   console.log(this);
    }
}
// out:::
// {
//     username: "hitesh",
//     price: 999,

//     welcomeMessage: [Function: welcomeMessage]
// }
// user.welcomeMessage()

// console.log(this) //note--> in nodejs this will return {} when pointing to global scope and in browser it will point to window object

// function chai() {
//     let username = "hitesh"
//     console.log(`my name is ${this.username}`)
 
// }

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
//     console.log(this)
// }
const chai = () => {
  let username = "hitesh";
  console.log(this);
};

// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )

const addTwo = (num1, num2) => ({username: "hitesh"})


console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()
