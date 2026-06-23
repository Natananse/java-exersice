// // first see the words
// //  ignore the upper case
// //   write together the small lett
// // letters function(a){
// //     let text = "";
// //     let result = text.toLowerCase();
// //     if(i=0)
// // }
// function separateLetters(text) {
//   // 1. Convert the string into an array of individual characters
//   const characters = text.split('');

//   // 2. Filter out the lowercase letters
//   const smallLetters = characters.filter(char => 
//     char >= 'a' && char <= 'z'
//   );

//   // 3. Filter out the uppercase letters
//   const capitalLetters = characters.filter(char => 
//     char >= 'A' && char <= 'Z'
//   );

//   // Return the results as an object
//   return {
//     smallLetters: smallLetters,
//     capitalLetters: capitalLetters
//   };
// }

// // --- Example Usage ---
// const sentence = "Hello Worrrrld! 2026";
// const result = separateLetters(sentence);

// console.log("Small Letters:", result.smallLetters);   // ['e', 'l', 'l', 'o', 'o', 'r', 'l', 'd']
// console.log("Capital Letters:", result.capitalLetters); // ['H', 'W']
// const number=[1,2,3,4,5,6,7,];
// function even(){
//   return number.filter(n => n % 2 === 0);

// }
// console.log(even())
// console.log("abebe", number[2])

// const number=53
// const reversedNumber = parseInt(number.toString().split('').reverse().join(''), 10);
// function reversenumber(num,good){
//   if(number>reversedNumber){
//     return "ok"
//   }
// else{
//   return "not ok"
// }
// }
// console.log(reversenumber(number, "good"))

// function factorial(n){
//   let result=1;
//   for(let i=1; i<=n; i++){
//     result *= i;
//   }
//   return result;
// }
// console.log(factorial(10))
const meera=[3,6,-2];
function two(){
  if(meera*2==meera){
    return "i am a merra array"
  }
  else{
    return "i am not a merra array"
  }
}
console.log(two(0))