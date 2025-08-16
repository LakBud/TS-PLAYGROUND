// ! 23. Generics
// Generics allow us to create reusable components that can work with any data type.
// Generics defines functions, classes and interfaces that can work with any data type without duplicate code.

// ? Format: function functionName<Type>(parameter: Type): [Type] {}
// Type = T

function uniqueDataTypesFunc<T>(item: T, defaultValue: T): [T, T] {
  return [item, defaultValue];
}

// Example usage of the generic function

const str1 = uniqueDataTypesFunc<string>("hello", "world");
console.log(str1);
const num = uniqueDataTypesFunc<number>(2, 20);
console.log(num);
const bool = uniqueDataTypesFunc<boolean>(false, true);
console.log(bool);

// Example usage with an interface

interface Dog {
  name: string;
  breed: string;
}

const dog1 = uniqueDataTypesFunc<Dog>(
  { name: "Buddy", breed: "Golden Retriever", bark: () => console.log("Woof!") },
  { name: "Max", breed: "Labrador", bark: () => console.log("Woof!") }
);

console.log(dog1);

// Example usage with Random

function getRandomKey<K extends string, T>(obj: Record<K, T>): { key: K; value: T } {
  const keys = Object.keys(obj) as K[];
  const randomKey = keys[Math.floor(Math.random() * keys.length)];

  if (randomKey === undefined) {
    throw new Error("Object has no keys");
  }

  return { key: randomKey, value: obj[randomKey] };
}

const stringObj = { a: "Apple", b: "Banana", c: "Cherry" };
const res = getRandomKey(stringObj);
console.log(res);

const numberObj = { one: 1, two: 2, three: 3 };
const res1 = getRandomKey(numberObj);
console.log(res1);

// Generic function based on a condition

function filterArray<T>(array: T[], condition: (item: T) => boolean): T[] {
  return array.filter((item) => condition(item));
}

const numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = filterArray<number>(numberArray, (num) => num % 2 === 0);
console.log(evenNumbers);

const stringArray = ["apple", "banana", "cherry", "date"];
const shortWords = filterArray<string>(stringArray, (word) => word.length < 5);
console.log(shortWords);

interface Fruit {
  name: string;
  color: string;
}

const fruitArray: Fruit[] = [
  { name: "Apple", color: "Red" },
  { name: "Banana", color: "Yellow" },
  { name: "Cherry", color: "Red" },
];

const redFruits = filterArray<Fruit>(fruitArray, (fruit) => fruit.color === "Red");
console.log(redFruits);

// Example usage of U + T generic function

function reversePair<T, U>(value1: T, value2: U): [U, T] {
  return [value2, value1];
}

const reversePairPrompt = reversePair<string, number>("Hello", 42);
console.log(reversePairPrompt);

// Generic Classes

class Box<T> {
  private content: T;
  constructor(initalContent: T) {
    this.content = initalContent;
  }

  getContent(): T {
    return this.content;
  }
  setContent(newContent: T): void {
    this.content = newContent;
  }
}

const stringBox = new Box<string>("Hello, TypeScript");
stringBox.setContent("Updated content");
console.log(stringBox.getContent());

const numberBox = new Box<number>(42);
numberBox.setContent(100);
console.log(numberBox.getContent());
