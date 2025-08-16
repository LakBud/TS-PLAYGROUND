// ! 10. Objects
// A structured type with key–value pairs.
// Keys can have specific types, and objects can be typed via interfaces or type aliases.
// TS uses structural typing—type compatibility depends on an object's shape.
// type varName (annotations/types) = { property: value }

const person: { firstName: string; lastName: string; age: number } = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
};

console.log(`Name: ${person.firstName} ${person.lastName}, Age: ${person.age}`);

// Object Functions

function printUser(): { name: string; age: number; location: string } {
  return {
    name: "Alice",
    age: 25,
    location: "Wonderland",
  };
}

console.log(printUser());

// ! 17. Enums
// Enums are a way to define a set of named constants.
// Define a collection of related values that can be used interchangeably in your code.

enum WeatherConditions {
  Sunny = "Sunny",
  Cloudy = "Cloudy",
  Rainy = "Rainy",
  Snowy = "Snowy",
}

const currentWeather = WeatherConditions.Sunny;

console.log(`The current weather is: ${currentWeather}`);

// ! 25. Axios

import axios, { type AxiosResponse } from "axios";

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const fetchData = async () => {
  try {
    const response: AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
    const todo = response.data;
    console.log(`Todo ID: ${todo.id}`);
    console.log(`Title: ${todo.title}`);
    console.log(`Completed: ${todo.completed}`);
  } catch (e: any) {
    if (axios.isAxiosError(e)) {
      console.error(`Error fetching data: ${e.message}`);
      if (e.response) {
        console.error(`Response status: ${e.response.status}`);
        console.error(`Response data: ${JSON.stringify(e.response.data)}`);
      }
    } else {
      console.error(`Unexpected error: ${e.message}`);
    }
  }
};

fetchData();

// ! 26. Express
import express, { Request, Response } from "express";

const app = express();
const port = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));
