// Immediately Invoked Function Expressions (IIFE)
(function chat() {
    //named IIFE
    console.log('DB connected')
})();

//note --->>> we put the function in () because if we don't put then it won't exceucte other thing because it doesn't know when to stop .



((name) => {
  console.log(`DB CONNECTED TWO ${name}`);
})("hitesh");