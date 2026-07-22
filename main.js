//question 1
const final_Result = Number ("123") + 7;

console.log(result);

//question 2

function checkValue(val) {
    if (!val)
    {
        return "Invalid";
    }

    return val;
}

console.log(checkValue(0));

//question 3

for (let i=1 ;i<=10 ; i++)
{

    if(i%2==0)
    {
        continue;
    }
    console.log(i);
}

//question 4

const Number = [1,2,3,4,5];
const evenNumbers = Number.filter((Number)  => Number % 2 ==0 );
console.log(evennumbers);

//question 5

const array = [1,2,3];
const array2 = [4,5,6];
const array3 =[...array,...array2];
console.log(array3);

// question 6

function day (day_num)
{
    switch (day_num) {
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid day";
    }
}
console.log(day(4));

//question 7
const words = ["a", "ab", "abcd"];
const wordlengths = words.map((word) => word.length);
console.log(wordlengths);

//question 8
function divisible(num)
{

    return num % 3 === 0 && num % 5 === 0

    return "Divisible by both";

}
return "Not divisible by both";

console.log(divisible(18));

//question 9

const square = (number) => number * number;
console.log(square(8));

//question 10

const person ={name:youssef, age=21};
function example ({name,age})
{
    return  '${name} is ${age} old';
}
console.log(example(person));

//question 11
//

//question 12
function getSuccessMess()
{
    return new Promise((resolve) =>
    {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

getSuccessMess().then((message) => console.log(message));

//question 13

function findlargest(numbers)
{
    return Math.max(...numbers);
}
console.log(findlargest([1, 3, 7, 2, 4]));

//question 14

function getObjectKeys(object)
{
    return Object.keys(object);
}

const pers = { name: "youssef", age: 21 };

console.log(getObjectKeys(pers));

//question 15

function split(sentence)
{
    return sentence.split(" ");
}

console.log(split("my name is youssef tawfeek"));

//////////////////////////////////////////////////////////

//essay questions

//1 -both loop through an array forEach is good when I just want to do something for item while  for...of is more flexible


// 2 -Hoisting means JavaScript knows about variables and functions before the code runs

// 3 -== compares values only and may change the type automatically === compares both the value and the type

//4 - try...catch helps us handle errors without stopping the whole program We put the code that may cause an error inside try
//  and handle the error inside catch.

//5 -type conversion is when we change the type ourselves. Coercion is when JavaScript changes the type automatically