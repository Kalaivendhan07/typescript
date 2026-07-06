
// <!-- Type Annotations -->

// TypeScript uses type annotations to specify explicit types for identifiers such as variables, functions, objects, etc.

// TypeScript uses the syntax : type after an identifier as the type annotation, which type can be any valid type

// Type Inference

// Type inference occurs when you initialize variables, set parameter default values, and determine function return types.
// TypeScript uses the best common type algorithm to select the best candidate types that are compatible with all variables.
// TypeScript also uses contextual typing to infer types of variables based on the locations of the variables.

//  Number

// All numbers in TypeScript are either floating-point values that get the number type or big integers that get the bigint type.
// Avoid using the Number type as much as possible.

let a : number=123;

console.log(a,'number type');

// String

// In TypeScript, all strings get the string type.
// Like JavaScript, TypeScript uses double quotes ("), single quotes ('), and backtick (`) to surround string literals.

let names : string='kalaivendhan   it profession';

let college : string=" sri ramanujar engineering college";

let office :string =` i  am currently working in amshuhu i tech solutions
  2022- 2026
`


console.log(names+ ' '+ college + ' '+ office)

// Boolean

// TypeScript boolean type has two values true and false.
// Use the boolean keyword to declare boolean variables.
// Do not use Boolean type unless you have a good reason to do so.

let bool : boolean=true;

console.log(bool,typeof(bool));


// object

// The TypeScript object type represents any value that is not a primitive value.
// The Object type, however, describes functionality that is available on all objects.
// The empty type {} refers to an object that has no property on its own.

let b :{
    name:string
    age:number
}={
    name:'kalai',
    age:25
}

console.log(b,'object',b.name);

let c :object;

c={
    state: 'tamilnadu',
    country:'india',
    city:'chennai'
}

console.log(c,'object 2');


// Array 

let d:any[]=['kalai',13122,true]

let e:(number | string)[]=['kalai',1213]

console.log(d,typeof(d),e)

// unknown

let check:any;

let check2:unknown;

check=['test',true,123];

check2=['kalai',false,456];

//  check.for (const key in object) {
//     if (!Object.hasOwn(object, key)) continue;
    
//     const element = object[key];
    
    
//  }


// check2.for (const key in object) {
//     if (!Object.hasOwn(object, key)) continue;
    
//     const element = object[key];
    
    
// }


// The unknown type is like any type but more restrictive.
// Use the unknown type to handle data coming from external sources and requires validation before use.



// Tuple

// A tuple is an array with a fixed number of elements whose types are known.

let tupleCheck:[string,number];

tupleCheck=['kalai',1234]


// Enum

// A TypeScript enum is a group of constant values.
// Under the hood, an enum is a JavaScript object with named properties declared in the enum definition.
// Do use an enum when you have a small set of fixed values that are closely related and known at compile time.

// syntax
// enum name {constant1, constant2, ...};

enum test {
    jan,
    feb,
    mar
}

console.log(test,typeof(test),test.jan);


// any 

// The TypeScript any type allows you to store a value of any type. It instructs the compiler to skip type-checking.
// Use the any type to store a value that you don’t know its type at the compile-time or when you migrate a JavaScript project over to a TypeScript project.

let val:any;

val=123;

val='kalai';

val=[1,2,3];


// void 

// Use the void type as the return type of functions that do not return any value.

// union

// A TypeScript union type allows you to store a value of one or several types in a variable.


// alias

// Use type aliases to define new names for existing types.


// string literals

// A TypeScript string literal type defines a type that accepts specified string literal.
// Use the string literal types with union types and type aliases to define types that accept a finite set of string literals.


// never
// Use the never type that holds no value, denoting an impossibility in the type system.





