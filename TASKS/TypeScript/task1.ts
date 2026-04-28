export{}

// Primitive: Define a type alias Username that represents a simple string
// Object: create a type alias Car with two properties: brand(string) and year(number)
// Optional Property: Define a Profile type where bio is an optional string and id is a number
// Function: create a type alias MathOp for a function that takes two numbers and returns a 'number'
// Array: Define a type alias PriceList that represents an array of numbers


type username=string;
let m:username="Mridul Nikhanj";


type Car={
    brand:string;
    year:number;
}


let vehicle:Car={
    brand:"toyota",
    year:2024
}



type Profile = {
    id: number;
    bio?: string;
}

type MathOp = (a: number, b: number) => number;

type PriceList = number[];
