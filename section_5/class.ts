
// JavaScript does not have a concept of class like other programming languages such as Java and C#. In ES5, you can use a constructor function and prototype inheritance to create a “class”.

// ES6 allows you to define a class, which is simply syntactic sugar for creating constructor functions and prototypal inheritance:

// Use class keyword to define a class in TypeScript.
// TypeScript leverages the ES6 class syntax and adds type annotations to make the class more robust.

class Test{
    firstName:string;
    lastName:string;

    constructor (firstName:string,lastName:string){
        this.firstName=firstName;
        this.lastName=lastName;
    }

    getFullName():string{
        return  `${this.firstName + this.lastName}`
    }
}

let fullName=new Test('kalai','vendhan');

console.log(fullName,'...',fullName.getFullName());


// Access Modifiers

// TypeScript provides three access modifiers to class properties and methods: private, protected, and public.
// The private modifier allows access within the same class.
// The protected modifier allows access within the same class and subclasses.
// The public modifier allows access from any location.
// Properties and methods have public access if you omit the access modifiers.

// readonly 

// Use the readonly access modifier to mark a class property as immutable.
// A readonly property must be initialized as a part of the declaration or in the constructor of the same class.

class Checking{
    readonly userName:string;

    userName2:string;

    constructor(name:string){
        this.userName=name;
        this.userName2=name;
    }

    getName(){
        return this.userName
    }
}

let uname=new Checking('kalaivendhan');

console.log(uname.getName(),'..',uname.userName2,'...',uname.userName);

uname.userName2='vishnu';

// uname.userName='vishnu';


console.log(uname.getName(),'..',uname.userName2,'...',uname.userName);



// Getters/setters

// Use TypeScript getters/setters to control the access properties of a class.
// The getter/setters are also known as accessors/mutators.

// inheritance

// Use the extends keyword to allow a class to inherit from another class.
// Use super() to call the constructor of the parent class in the constructor of the child class. Also, use the super.methodInParentClass() syntax to invoke the methodInParentClass() in the method of the child class.

// static
// Static properties and methods are shared by all instances of a class.
// Use the static keyword before a property or a method to make it static.


// Abstract class

// Abstract classes cannot be instantiated.
// An Abstract class has at least one abstract method.
// To use an abstract class, you need to inherit it and provide the implementation for the abstract methods.