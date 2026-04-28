// Finding Max element of Array

let arr1=[1,2,3,4,55,6,7,8]

let max = Number.MIN_SAFE_INTEGER

function maxElement(arr){
    for (num of arr1) {
        if (num > max)
            max = num
    }
    console.log(max);
}

maxElement(arr1)



// *************************


// Finding Min element of Array

let arr2=[1,2,3,4,55,6,7,8]

let min = Number.MAX_SAFE_INTEGER

function minElement(arr2){
    for (num of arr2) {
        if (num < min)
            min = num
    }
    console.log(min);
}

minElement(arr2)



// *************************


// Separating Even and Odd

function separatingEvenOdd(arr3){

let evenarr = [];
let oddarr = [];

for (num of arr3) {

    if(num%2==0){
        evenarr.push(num);
    }
    else{
        oddarr.push(num);
    }
}

console.log(evenarr);
console.log(oddarr);

}

let arr3=[1,2,3,4,55,6,7,8]
separatingEvenOdd(arr3)