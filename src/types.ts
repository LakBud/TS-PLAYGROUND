// ! 1. Annotations
// Annotations are used to specify the data type of a variable, parameter, function return value, etc.
// Annotations help devs catch erros early in development by allowing them to specifiy what types of values can be assigned to a given varaible or passed as an argument to a function.

// Variable: type = value affirming the type

// ? Strings
let myName: string = "Vince";
myName = "Someone else";
console.log(myName);

// ? Numbers
let favNumber: number = 7;
console.log(favNumber);

// ? Booleans
let tsHard: boolean = false;
tsHard = true;
console.log(tsHard);

// ! 2. Type inference
// Type inference allows the compiler to automatically determine the type of a variable based on its value.
// If you declare a variable without specifying its type, TS will try to infer the type based on the value you assign to it.

let tech = "TypeScript";
let number = 8;
let jsnotsohard = true;

console.log(tech);
console.log(number);
console.log(jsnotsohard);

// * 3. Any Type (WARNING)
// TS has a special any type that can be used to represent any type.
// When a variable is annotated with the any type, TS will allow it to have any value and disable type checking for that variable and its props.
// Any type should be used with caution as it allows you to bypass type checking and can cause runtime errors if used incorrectly.

let color: any = "crimson";
color = 20;
color = true;
// color();
console.log(color);

// ! 11. Type Aliases
// A type alias is a way to create a new name for an existing type.
// It allows you to define a custom type that refers to another type and give it a more descriptive name.
// Type aliases are defined using the type keywoard followed by the name of the alias, an equal sign (=) and the type it refers to.

type User = {
  name: string;
  age: number;
  location: string;
};

const printUserInfo = (user: User) => {
  return `Name: ${user.name}, Age: ${user.age}, Location: ${user.location}`;
};

console.log(printUserInfo({ name: "Vince", age: 30, location: "NYC" }));

// ! 12. Optional Properties + Readonly Properties
// You can make props optional in an object type by adding a question mark (?) after the prop name.

type Username = {
  name: string;
  readonly age: number; // readonly = cannot be modified after, only read
  email?: string; // Optional
};

const user: Username = {
  name: "Rehan",
  age: 10,
  email: "example@outlook.com",
};

console.log(`Name: ${user.name}, Age: ${user.age}, Email: ${user.email}`);

// ! 13. Intersection Types
// A way to combine multiple types into a single type which includes all the props and methods of the combined types.
// Its denoted by the & symbol.

type UserInfo = {
  first: string;
  last: string;
  age: number;
  location: string;
};

type AccountDetails = {
  email: string;
  password: string;
};

// Combine
type Account = UserInfo & AccountDetails;

const Max: Account = {
  first: "Max",
  last: "Khan",
  age: 25,
  location: "Pakistan",
  email: "Max@gmail.com",
  password: "password123",
};

console.log(
  `Name: ${Max.first} ${Max.last}, Age: ${Max.age}, Location: ${Max.location}, Email: ${Max.email}, Password: ${Max.password}`
);

// ! 14. Unions
// Unions declares a type which has several possible types.
// Useful for when a variable needs multiple types.
// Unions are denoted by the | symbol.

let password: string | number = "myPassword123";

type Info = {
  first: string;
  last: string;
  age: string;
};

type Details = {
  email: string;
  password: string;
};

let ImportantUser: Info | Details = {
  email: "Someone@important.com",
  password: "CoolGuy321",
};

const items: (number | string)[] = [1, 2, "three", "four", 5];
console.log(items);

// ! 15. Literal Types
// Allows you to specify the exact and only value a variable can have.
// Cant be changed + uses the the same syntax as unions "|".

let direction: "up" | "down" | "left" | "right";
direction = "up";
console.log(direction);

// Boolean Literal Types
let isActive: true | false;
isActive = true;

// One Value
let password1: "myPassword123" = "myPassword123";
console.log(password1);

// ! 24. Type Narrowing
// The process of refining a variable's type to a more specific type based on certain conditions or checks.

// ? Type Guards
// Mechanisms that help TS understand and narrow down types provided by the user.
// One common type guard is the `typeof` operator, which checks the type of a variable at runtime.

type MyType = string | number;

function exampleFunction(value: MyType): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // Narrowed to string
  } else {
    console.log(value.toFixed(2)); // Narrowed to number
  }
}

exampleFunction("hello");
exampleFunction(42);

// ? instanceof Operator
// Another type guard that checks whether an object is an instance of a particular class or constructor function.

class Dog {
  bark(): void {
    console.log("Woof!");
  }
}

class Cat {
  meow(): void {
    console.log("Meow!");
  }
}

function animalSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark(); // Narrowed to Dog
  } else {
    animal.meow(); // Narrowed to Cat
  }
}

const myDog = new Dog();
const myCat = new Cat();

animalSound(myDog); // Outputs: Woof!
animalSound(myCat); // Outputs: Meow!

// ? Intersection Types &-Operator (13)

type Employee = {
  id: number;
  name: string;
};
type Manager = {
  department: string;
  role: string;
};

type ManagerEmployee = Employee & Manager;

const manager: ManagerEmployee = {
  id: 1,
  name: "Alice",
  department: "Sales",
  role: "Manager",
};

console.log(`Manager: ${manager.name}, Department: ${manager.department}, Role: ${manager.role}`);
