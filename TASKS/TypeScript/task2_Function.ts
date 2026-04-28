export{}

// create a function type that accepts two numbers and returns a number
type Calc = (a: number, b: number) => number;


// create a variable multiply using a function type and implement it using an arrow function
let multiply: Calc = (a, b) => a * b;


// create a function type that accepts a string and returns void. Store it in a variable called printMessage
type PrintMsg = (msg: string) => void;

let printMessage: PrintMsg = (msg) => {
    console.log(msg);
};


// create a function add with two overload signatures:
// accepts two numbers
// accepts two strings

function add(a: number, b: number): number;

function add(a: string, b: string): string;

function add(a: any, b: any): any {
    return a + b;
}


// create an overloaded function print:
// accepts string
// accepts number
// it should print the value in the console

function print(value: string): void;

function print(value: number): void;

function print(value: any): void {
    console.log(value);
}


// create an overloaded function getLength:
// accepts string
// accepts array
// returns the length

function getLength(value: string): number;

function getLength(value: any[]): number;

function getLength(value: any): number {
    return value.length;
}
