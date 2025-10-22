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
The following code would log to the console the value of the key ```name``` in the ```theGOAT``` variable which would be ```Michael Jordan``` and **not** ```Lebron James```. This is because of the reassignment of the ```name``` value in the line right before the use of ```console.log```. Setting another variable to reference an already existing variable holding an object does **not** clone the object, and instead holds the same address to the original object, making it just another variable name for the same object. 

### Question 3
The following code logs to the console, ```Paul is the hardest working person in the room.``` **and** ```Laisha is also the hardest working person in the room.```. This happens because even though there is two constant declarations of ```theHustler```, **each declaration has different scope in the program which makes them separate variables of the same name.** Although this is a bad practice since having two variables with the same name but different scope could potentially get confusing, it is possible. The first declaration of ```theHustler``` is **outside** of the ```shoutOut``` function, while the second is within said function. Once the function is invoked, it refers back to the ```theHustler``` variable within the function, while the ```console.log``` statement after refers to the declaration **outside** of the function. 

### Question 4


### Question 5


### Question 6


### Question 7


### Question 8

