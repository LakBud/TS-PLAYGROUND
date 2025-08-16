// ! 21. Interfaces
// Interfaces define the structure of an object, allowing for type-checking and code organization.
// Can also be used to descripe the shape of functions + classes.

// ? Interface definiton

interface Computer {
  name: string;
  ram: number;
  hdd: number;
}

const computerExample: Computer = {
  name: "Gaming PC",
  ram: 16,
  hdd: 512,
};

console.log(computerExample.name);
console.log(computerExample.ram);
console.log(computerExample.hdd);

// ? Interface with Readonly & Optional Properties

interface Movie {
  readonly name: string;
  year: number;
  genre?: string;
}

const movieExample: Movie = {
  name: "Inception",
  year: 2010,
  genre: "Science Fiction",
};

const movieExample2: Movie = {
  name: "Matrix",
  year: 2014,
};

console.log(`Movie: ${movieExample.name}, Year: ${movieExample.year}, Genre: ${movieExample.genre}`);

console.log(`Movie: ${movieExample2.name}, Year: ${movieExample2.year}, Genre: ${movieExample2.genre}`);

// ? Interface Function

interface MathOperation {
  (x: number, y: number): number;
}

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;

console.log(`Addition Result: ${add(5, 10)}`);
console.log(`Subtraction Result: ${subtract(5, 10)}`);

// ? Interface Objects with Methods

interface Person {
  firstName: string;
  lastName: string;
  age: number;
  greet(): void;
}

function greet(person: Person) {
  console.log(`Hello, ${person.firstName} ${person.lastName}!`);
  person.greet();
}

const john: Person = {
  firstName: "Kaiser",
  lastName: "William",
  age: 10,
  greet() {
    console.log("Hi There");
  },
};

const huxn: Person = {
  firstName: "HuXn",
  lastName: "WebDev",
  age: 10,
  greet() {
    console.log("Sup homie");
  },
};

greet(john);
greet(huxn);

// Another Example of Interface with Methods

interface Song {
  title: string;
  artist: string;
  printSongInfo(title: string, artist: string): string;
}

const song1: Song = {
  title: "Bohemian Rhapsody",
  artist: "Queen",
  printSongInfo(title: string, artist: string): string {
    return `Song: ${title}, Artist: ${artist}`;
  },
};

console.log(song1.printSongInfo("Bohemian Rhapsody", "Queen"));

// ? Interface Inheritance (Extends)

interface MovieDetails {
  readonly name: string;
  ratings: number;
  printDetails(name: string, price: number, ratings: number): string | number;
}

interface MovieGenre extends MovieDetails {
  genre: string;
}

const movie1: MovieGenre = {
  name: "Inception",
  ratings: 8.8,
  genre: "Science Fiction",
  printDetails(name: string, price: number, ratings: number): string | number {
    return `Movie: ${name}, Price: $${price}, Ratings: ${ratings}`;
  },
};

const res5 = movie1.printDetails("John Wick", 10, 9.5);
console.log(res);

//  ? Interface with Classes

interface Vehicle {
  start(): void;
  stop(): void;
}

class Car implements Vehicle {
  start(): void {
    console.log("Car started..");
  }

  stop(): void {
    console.log("Car stopped...");
  }
}

const myCar = new Car();
myCar.start();
myCar.stop();

// ! 22. Declaration Merging
// Once an interface is defined, it can be extended by declaring it again with the same name.
// Refers to the ability to extend an interface by declaring it multiple times.

interface Car {
  brand: string;
  model: string;
}

// Declearation mergin (interface extension)
interface Car {
  year: number;
  start(): void;
}

const myCar2: Car = {
  brand: "Tesla",
  model: "Model S",
  year: 2022,
  start() {
    console.log("Start");
  },
  stop() {
    console.log("Stop");
  },
};

myCar2.start();
myCar2.stop();
