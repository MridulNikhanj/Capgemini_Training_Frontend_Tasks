export{}

// Interface

// 1) create an interface Person with
// name (string)
// age (number)
// Then create one object using it

interface Person {
    name: string;
    age: number;
}

let p1: Person = {
    name: "Mridul",
    age: 22
};


// 2) Create a variable status that only allows:
// "active" or "inactive"
// Try assigning a wrong value and observe the error

let status: "active" | "inactive";

status = "active";
// status = "wrong"; // error


// 3) create an interface Car with:
// brand
// model
// Then create 2 cat objects 

interface Car {
    brand: string;
    model: string;
}

let car1: Car = {
    brand: "Toyota",
    model: "Fortuner"
};

let car2: Car = {
    brand: "Honda",
    model: "City"
};


// 4) create an interface user:
// name
// role -> only "admin" or "user"
// create one object 

interface user {
    name: string;
    role: "admin" | "user";
}

let u1: user = {
    name: "Mridul",
    role: "admin"
};


// 5) create an interface Button:
// text
// type -> "primary" or "secondary"

interface Button {
    text: string;
    type: "primary" | "secondary";
}


// 6) create an interface Order:
// id
// status -> "pending" or "completed"

interface Order {
    id: number;
    status: "pending" | "completed";
}