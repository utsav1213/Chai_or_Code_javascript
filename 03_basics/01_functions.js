
// A function is a block of reusable code that performs a particular task.

// Instead of writing the same code again and again, you write it once inside a function and call it whenever you need it.


function sayMyName() {
  console.log("H");
  console.log("I");
  console.log("T");
  console.log("E");
  console.log("S");
  console.log("H");
}

// sayMyName()

// function addTwoNumbers(num1, num2) {
//     console.log(num1 + num2);

// }
// addTwoNumbers()

// function addTwoNumbers(number1, number2) {
//   // let result = number1 + number2
//   // return result
//   return number1 + number2;
// }

// const result = addTwoNumbers(3, 5);
// console.log(result)

function loginUserMessage(username = "sam") {
  if (!username) {
    console.log("PLease enter a username");
    return;
  }
  return `${username} just logged in`; //note----->>> if u don't send any arguments then it will return undefined
}
// console.log(loginUserMessage("hitesh"))
// console.log(loginUserMessage("hitesh"))

function calculateCartPrice(val1, va2, ...num1) {
  return num1;
}
console.log(calculateCartPrice(100, 200, 30, 40, 600));

const user = {
  username: "hitesh",
  prices: 199,
};
function handleObject(anyobject) {
  console.log(
    `Username is ${anyobject.username} and price is ${anyobject.price}`,
  );
}
handleObject(user);

handleObject({
  username: "sam",
  price: 399,
});
const myNewArray = [200, 400, 100, 600];

function returnSecondValue(getArray) {
  return getArray[1];
}

// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 1000]));