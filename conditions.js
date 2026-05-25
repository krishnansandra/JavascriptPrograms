//if statement
/* if(condition)
        {
            //code to be executed if the condition is true
        } 
if-else statement
if(condition)
        {
            //code to be executed if the condition is true
        }
        else
        {
            //code to be executed if the condition is false
            }
if-else if statement used when we have more than two conditions
if(condition1)
        {
            //code to be executed if condition1 is true
        }
        else if(condition2)
        {
            //code to be executed if condition2 is true
        }
        else
        {
            //code to be executed if both condition1 and condition2 are false
        }
nested if statement
if(condition1)
        {
            if(condition2)
            {
                //code to be executed if both condition1 and condition2 are true
            }
            else
            {
                //code to be executed if condition1 is true and condition2 is false
            }
        }
        else
        {
            //code to be executed if condition1 is false
 }
switch statement
switch(value)
{
    case 1:
        //code to be executed if value is 1
        break;
    case 2:
        //code to be executed if value is 2
        break;
    default:
        //code to be executed if value doesn't match any case
}
*/


let num1=20
let num2=30
if(num1>num2)
    {
        console.log( "Num1 is greater than")
    } 
else
{
    console.log("Num2 is greater than")
}

let score=95
if(score>=90)
{
    console.log("Grade A")
}
else if(score>=75)
{
    console.log("Grade B")
}
else if(score>=60)
{
    console.log("Grade C")
}
else
{
    console.log("Fail")
}

let age=22
let hasid=true
if(age>=18)
{
    if(hasid)
    {
        console.log("Entry Allowed")
    }
    else
    {
        console.log("Not Allowed")
    }
}
else
{
    console.log("Under Age Not Allowed")
}

let grde='C'
switch(grde)
{
    case 'A':
        console.log("Excellent")
        break;
    case 'B':
        console.log("Good")
        break;
    case 'C':
        console.log("Average")
        break;
    default:
        console.log("Invalid grade")
}