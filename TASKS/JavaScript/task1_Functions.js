// Ques1

function welcomeMsg(msg){
    return msg;
}

console.log(welcomeMsg("Welcome everyone to LPU"))

// ****************************************************

// Ques2

let table = function(num){
    for(i=1; i<10; i++){
        console.log( num + " X " + i + " = " + (num*i));
    }
}

table(5);

// ****************************************************

// Ques3

function parent(parentName){
    function child(childName){
        function grandChild(grandChildName){
            let familyTree = parentName + " | " + childName + " | " + grandChildName;
            return familyTree
        }
        return grandChild("Rohit");
    }
    return child("Rohan");
}

console.log(parent("Raj"));

// ****************************************************

// Ques4

function callbackFunc(){
    return "Hi ";
}

function higherOrderFunc(name, callback){
    return callback() + name;
}

console.log(higherOrderFunc("Amit", callbackFunc));


// ****************************************************


// Ques5

let multiply = (a,b) => {
    return a*b;
}

console.log(multiply(5,6));


// ****************************************************


// Ques6

function compareValues(a,b){
    if(a > b){
        return a + " is greater";
    }
    else if(b > a){
        return b + " is greater";
    }
    else{
        return "Both are equal";
    }
}

console.log(compareValues(10,20));


// ****************************************************


// Ques7

function checkEvenOdd(num){
    if(num % 2 === 0){
        return "Even Number";
    }
    else{
        return "Odd Number";
    }
}

console.log(checkEvenOdd(7));







