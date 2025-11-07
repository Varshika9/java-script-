//Task: Prototype Chaining
//Create a constructor function Animal that has a method speak() that return 'Animal speaking'.
//Then create another constructor Dog that inherits from Animal using prototypes.
//The Dog constructor should add a method bark() that returns 'Woof!'. Demonstrate the prototype chain between Dog and Animal.
function Animal() {
}
Animal.prototype.speak = function() {
  return 'Animal speaking';
};
 
function Dog() {
}
Dog.prototype = Object.create(Animal.prototype);
 
Dog.prototype.bark = function() {
  return 'Woof!';
};
 
Dog.prototype.constructor = Dog;
let dog =new Dog();
//console.log (dog.speak())
//console.log (dog.bark())

//Functional Constructor and Errors
//Task 1: Create a Functional Constructor
//Create a functional constructor Person that takes name and age as parameters. Add a method greet() to the constructor that returns "Hello, my name is [name]".
//Task 2: Handle Errors
//Modify the Person constructor to throw an error if the age is not a positive number.
function Person(name, age) {
  if (age <= 0) {
    throw new Error('Age must be a positive number');
  }
 
  this.name = name;
  this.age = age;
 
  this.greet = function() {
    return `Hello, my name is ${this.name} . I am ${this.age} years old!!!!!!!!`;
  };
}
let newp = new Person("varshika",23)
//console.log (newp.greet())

//Classes, Objects, and Inheritance
//Task 1: Class Inheritance
//Create a class Vehicle with properties make and model, and a method getDetails() that returns a string "Make: [make], Model: [model]". Create a subclass Car that extends Vehicle and adds a method startEngine() that returns "Engine started".
//Task 2: Method Overriding in Inheritance
//Extend the Vehicle class from the previous task to include a method move() that returns "The vehicle is moving". Then, override the move() method in the Car class to return "The car is driving".
//Task 3: Static Methods in Classes
//Add a static method isVehicle(obj) to the Vehicle class that checks if a given object is an instance of Vehicle. The method should return true if the object is a Vehicle or a subclass of Vehicle, and false otherwise.
class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }
 
  getDetails() {
    return `Make: ${this.make}, Model: ${this.model}`;
  }
 
  move() {
    return 'The vehicle is moving';
  }
 
  static isVehicle(obj) {
    return obj instanceof Vehicle;
  }
}
 
class Car extends Vehicle {
  startEngine() {
    return 'Engine started';
  }
 
  move() {
    return 'The car is driving';
  }
}

//Encapsulation, Polymorphism, Abstraction, and Getters/Setters
//Task 1: Encapsulation Using Getters and Setters
//Create a class BankAccount with a private property _balance. Add methods deposit(amount) and withdraw(amount). Use getters and setters to access and modify the _balance while ensuring the balance never goes negative.
class BankAccount {
  constructor(balance) {
    this._balance = balance; // private variable
  }
  // Getter to access balance
  get balance() {
    return this._balance;
  }
  // Setter to update balance safely
  set balance(value) {
    if (value < 0) {
      console.log("Balance cannot be negative!");
    } else {
      this._balance = value;
    }
  }
  // Method to deposit money
  deposit(amount) {
    if (amount > 0) {
      this._balance += amount;
    } else {
      console.log("Deposit amount must be positive!");
    }
  }
  // Method to withdraw money
  withdraw(amount) {
    if (amount > this._balance) {
      console.log("Insufficient balance!");
    } else if (amount <= 0) {
      console.log("Withdraw amount must be positive!");
    } else {
      this._balance -= amount;
    }
  }
}
const account = new BankAccount(1000);
account.deposit(500);     // +500
account.withdraw(200);    // -200
//console.log(account.balance);  // 👉 1300

//Task 2: Polymorphism with Method Overriding
//Create a class Shape with a method area() that returns 0. Create two subclasses Circle and Rectangle that override the area() method to calculate the area of a circle and a rectangle, respectively.
// Base class
class Shape {
  area() {
    return 0;
  }
}

// Circle subclass
class Circle extends Shape {
  constructor(radius) {
    super(); // call parent constructor
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
  }
}

// Rectangle subclass
class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }
}
const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);

console.log(circle.area());     // 👉 78.5398...
console.log(rectangle.area());  // 👉 24
