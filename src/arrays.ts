// ! 8. Arrays Types
// Arrays in TS are typed, which means you can specify the type of values that an array can hold.

// ? [] Indentation
// Types decide array elements
const nums: number[] = [1, 2, 3, 4, 5];
const str: string[] = ["one", "two", "three"];
console.log(str);

const items2: string[] = [];
items2.push("Keyboard");
console.log(items2);

const numList: number[] = [];
numList.push(20);
console.log(numList);

// * <type> Indentation (Not recommended)
const items1: Array<string> = [];
console.log(items1);

// ! 9. Multidimensional Arrays
// Multidimensional arrays are arrays of arrays, allowing you to create complex data structures.

const singleDi: number[] = [1, 2, 3];
const multiDi: number[][] = [[1, 2, 3, 4]];
const tripleDi: number[][][] = [[[1, 2, 3, 4, 5]]];

console.log(singleDi);
console.log(multiDi);
console.log(tripleDi);

// ! 16. Tuples
// Tuples are a special type of array that can hold a fixed number of elements with different types.
// The order of types matters in tuples.
// Similar to arrays, but with fixed types and lengths.

let myTuple: [number, string, boolean];
myTuple = [10, "Hello", true]; // Valid assignment

console.log(myTuple);

const products: (number | string)[] = [1, "Laptop", 2, "Mouse"];
console.log(products);

const games: [string, boolean, string, boolean] = ["Chess", true, "Scrabble", false];
console.log(games);
