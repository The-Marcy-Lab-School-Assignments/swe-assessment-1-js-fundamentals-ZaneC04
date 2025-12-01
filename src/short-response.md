# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1
#### IsReuben Function: Type of Error 
I believe the type of error that is given once this function is invoked is a ```ReferenceError```. 
#### IsReuben Function: Why this Error?
This error is given because the scope of the ```currentStatus``` variable is **only** inside of the if statement, and doesn't exist outside of it. Once the ```currentStatus``` variable is referenced in the last line of the function **outside** of the if statement through ```console.log```, **the program cannot access the value of the ```currentStatus``` variable or the variable itself**, hence the error.    
#### IsReuben Function: How to Fix
A simple way to fix this error would to move the first declaration of ```currentStatus``` to be **outside and before** the if statement. We can set this declaration to be empty, then be **reassigned** in the if statement, then finally to be printed to the console. 

### Question 2
The following code would log to the console the value of the key ```name``` in the ```theGOAT``` variable which would be ```Michael Jordan``` and **not** ```Lebron James```. This is because of the reassignment of the ```name``` property in the line right before the use of ```console.log```. Setting `theGoat` variable to reference the existing `bestPlayer` variable does **not** clone the object, and instead holds the same reference to the original object, making it just another variable name for the same object. 

### Question 3
The following code logs to the console, ```Paul is the hardest working person in the room.``` **and** ```Laisha is also the hardest working person in the room.```. This happens because even though there is two constant declarations of ```theHustler```, **each declaration has different scope in the program which makes them separate variables of the same name.** Although this is a bad practice since having two variables with the same name but different scope could potentially get confusing, it is possible. The first declaration of ```theHustler``` is **outside** of the ```shoutOut``` function, while the second is within said function. Once the function is invoked, it refers back to the ```theHustler``` variable within the function, while the ```console.log``` statement after refers to the declaration **outside** of the function. 

### Question 4
####  Rest Parameters: What are They?
What happens when a programmer does not know the amount of parameters that will be in a function's call? Alternatively, what syntax can programmers use to add potentially infinite parameters to a function's declaration? The concept being referred to here are ***Rest parameters**. [According to MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters), Rest parameters allow "a function to accept an indefinite number of arguments", which solves the issues mentioned above. 
#### Rest Parameters: How to Use
Rest parameters are simple to implement into the declaration of a function. To do this, we use the syntax ```...``` and the name of our Rest parameters as the **last parameter** in our function. This is shown below. 
```js
const exampleFunction = (...Rest) => {

}; 
// Rest parameters can be the first parameter in a function as long as they're the only parameter! 

const exampleFunction2 = (a, b, ...xYZ) => {

};
// Can also be used as the last parameters which makes a and be REQUIRED before our extra parameters. 
```
#### Rest Parameters: sum Function
Another example of how to use rest parameters is illustrated below. In this function called ```sum```, we use rest parameters to allow the invocation of our function to sum together as many numbers as we might need!
```js
 const sum = (...nums) => {
   let total = 0; // declaring our total to be returned later with our summed numbers
   for (const num of nums) { /// iterating through each parameter given 
    total += num; // adding said parameter to our total sum
   };
    return total; // returning our total sum
 };
console.log(sum(2, 3)); // 5
console.log(sum(4, 2, 4)); // 10
```

### Question 5
#### Scope: What does it mean? 
Organization is a fundamental part of programming. The better the organization of our code in a program, the more smooth the process is of adding and fixing code later on. One way organization is achieved is using scope. The [official definition](https://developer.mozilla.org/en-US/docs/Glossary/Scope) of scope is "the current context of execution in which values and expressions are "visible" or can be referenced." but in simpler terms, **it is the location of a value in a program**. Some values only exist and can be used inside of a function which is called *function* scope. Other values or variables can be remembered throughout the program and are referred to as *global* scope.
#### Scope: A Metaphor to Think About
You can think of scope as your personality around others. Wherever you go, you are kind. Anyone who knows you knows that kindness is a part of your personality. Here, your kindness is your *global scope* as everyone you know can remember that part of you. Yet, at work you act professional *and* kind. The professional part of your personality is *only* at work though. Those who know you outside of work will *not* refer to you as professional. Similarly, *function* scope means a value or variable **only** exists in a function and nowhere else. 
### Scope: Example and Explanation
Here is a short code example of scope in a program. 
```js
const exampleFunction = () => {
    const x = "I have only function scope!";
    console.log(x);
}
exampleFunction(); // terminal output: I have only function scope!
console.log(x) // This will throw an error!
``` 
Here we can see that using ```console.log``` on our ```x``` variable *inside* our function works, but outside the function we get an error. As mentioned before, our ```x``` variable does not exist outside of the function so trying to have the program reference it will give us nothing, hence the error. 

### Question 6
#### Modules: Definition 
Sometimes, programmers will write parts of their code on different files, so how do programmers use code from one file on another without repeating code? This is done by using **modules**. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) explains modules as the following: "Complex projects necessitate a mechanism for splitting JavaScript programs into separate modules that can be imported when needed." In simpler terms, **Javascript programs can add and send out code to other files in a program**. 
#### Modules: Benefits
The benefits of using modules mainly comes out to **organization and readability**. Having a small amount of files that are packed with code can get extremely cluttered very quickly. By importing code and exporting code to other parts of our program, we instead have many files that are more simple to read and keep track of in a program. 
#### Modules: Example 
Heres an example on how to import and export code in programs. 
```js
// code in "hello.js"
const helloFunction = () => {
    return 'hello ';
};
module.exports = helloFunction; 
```
In this example, we are exporting our function ```helloFunction```. Since we are only exporting *one* function, this would be referred to as a default export. Now that we've exported our code, we can use it in another file without copying said code.
```js
// code in "greeting.js"
const hello = require('./hello.js')

const greeting = (name) => {
    console.log(helloFunction() + name)
}
```
Now, we can import our code to our ```greeting.js``` file. As shown above, we do this by using ```require(filename)``` and replacing filename with the file we previously exported code from. In our case, this is ```hello.js``` and we save this requirement to a variable called ```hello```.
### Question 7
After this code runs, the values held by the ```fruits``` array will be the same as the initial declaration of the array and ```fruitsMinusOne``` array will have ```"date"``` removed from it. This is because our function ```removeLastPurely``` makes a copy of the array used in its arguments, instead of mutating said array. 
Because arrays are reference types, the parameter holds the reference to the provided array, not a copy of the array's data. Therefore, mutating the input array would cause the side effect of mutating a value outside of the function's scope, making the function impure.
Making pure functions and avoiding mutation of arrays is important if the function being called needs to return the same output every time, or the values of the array used in the arguments can *not* be changed for any reason.  

### Question 8
#### Data Types for a Shopping Cart and its Items
The data types I would use to represent a singular item in a cart for a website similar to Amazon would be an **object**. My reasoning for this is one item can hold many different properties such as color, price, name, etc. It would be important to highlight such properties for the user as well as the programmers to understand each item thoroughly. The data type I would use to represent the cart full of our item objects would be an array. the items themselves hold their properties, so to make it simple for both the user and the programmer it would be efficient to then store these objects in a list. Additionally, using an array could allow us to see which items were added recently depending on the order of the item objects in the cart array.
 #### Data Types for a Shopping Cart and its Items: Example
 This can be shown in a hard-coded example below. 
 ```js
 const shoppingCart = [
    {name: "apple", price: 0.50, color: 'red',}
    {name: "bag", price: 10.25, color: 'brown',}
    {name: "headphones", price: 20.75, color: 'white',}
 ]
 ```
 In this example, we have our ```shoppingCart``` array with all our item objects. Each item object has keys that are named ```name```,```price```, and ```color```. The values of these keys varies with each object, but the ```name``` key holds a string, the ```price``` key holds a integer and the ```color``` key also holds a string.

