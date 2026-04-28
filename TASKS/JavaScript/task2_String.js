// WAP to reverse a string in java script using for loop

let str = "abcde";
let rStr = "";

for (let i = str.length - 1; i >= 0; i--) {
  rStr += str[i];
}

console.log(rStr); 
