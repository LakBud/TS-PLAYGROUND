// ! 4. Function Parameters Annotations
// Function parameters can be annotated to specify their type.

// ? Regular func

function addone(num: number) {
  return num + 1;
}

console.log(addone(5));

// ? Arrow Func

const double = (x: number, y: number) => x * y;
console.log(double(2, 10));

// !  5. Default Params Value

function greet(person: string = "Annonymous") {
  return `"Hello, ${person}!"`;
}

console.log(greet("John"));

// ! 6. Return Annotations

// ? Regular Function

function double1(x: number): number {
  return x * x;
}

console.log(double1(2));

// ? Arrow Function

const double2 = (x: number): number => x * x;

console.log(double2(3));

// ! 7. Void functions
// Void functions are functions that do not return a value.
// They can be annotated with the `void` type.

function printMessage(message: string): void {
  console.log(`This is my ${message}`);
}

printMessage("message");

// ! 8. Never
// Never is used to indicate that a function will not return anything, or that a variable will never have a value.
// It is often used for functions that throw an error or have an infinite loop.

function throwError(msg: string): never {
  throw new Error(msg);
}

function infiniteLoop(): never {
  while (true) {}
}

let x: never;

function neverReturn(): never {
  while (true) {}
}

x = neverReturn(); // This will never return, so x will never be assigned a value.
