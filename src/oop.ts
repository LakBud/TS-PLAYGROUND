// Object-Oriented Programming in TypeScript

// ! 18. Class Properties Annotations

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

const person = new Person("John", 30);
console.log(person);

// ! 19. Access Modifiers
// You can use access modifiers to control the visibility of class members.
// Determines the ways in which class members can be accessed.
// Three types: public, private, and protected.

// Categories of Access Modifiers:
// ? - public: accessible from anywhere
// ? - private: accessible only within the class
// ? - protected: accessible within the class and its subclasses

class Human {
  private first: string;
  public last: string;
  protected age: number;

  constructor(first: string, last: string, age: number) {
    this.first = first;
    this.last = last;
    this.age = age;
  }

  // Private = HAS TO BE INSIDE THE CLASS: NOT OUTSIDE
  getName(): string {
    return `${this.first} ${this.last} ${this.age}`;
  }
}

// EXTENDS THE CLASS TO TO MODIFY PROTECTED PROPERTIES
class Person1 extends Human {
  constructor(first: string, last: string, age: number) {
    super(first, last, age);
  }

  // This method can access the protected property 'first' from the parent class
  getName1(): string {
    return `Person: ${super.getName()}`;
  }
}

// Publicly accessible instance
const Johnny = new Person1("Johnny", "Doe", 15);
console.log(Johnny);

// ! 20. Getters and Setters
// Getters and setters allow you to define methods that can be used to get or set the value of a property.
// They provide a way to control access to class properties and can include additional logic when getting or setting values.

class MyClass {
  private _myProperty: number = 0;

  get myProperty(): number {
    return this._myProperty;
  }

  set myProperty(value: number) {
    this._myProperty = value;
  }
}

const myInstance = new MyClass();

console.log(`Current value: ${myInstance.myProperty}`); // Accessing the property using the getter
myInstance.myProperty = 42; // Setting the property using the setter
console.log(`Current value: ${myInstance.myProperty}`);
