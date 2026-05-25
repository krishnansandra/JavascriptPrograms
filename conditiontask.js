//check a number is positive
let num=5
if(num>0)
{
    console.log("The number is positive")
}
else
{
    console.log("The number is not positive")
}
//number is even or odd
let num1=10
if(num1%2==0)
{
    console.log("The number is even")
}
else
{
    console.log("The number is odd")
}
//print pass or fail based on marks
let marks=75
if(marks>=50)
{
    console.log("You passed the exam")
}
else
{
    console.log("You failed the exam")
}


//assign grade a to f from score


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
else if(score>=50)
{
    console.log("Grade D")
}
else
{
    console.log("Fail")
}

//check if leapyear or not

let year=2020
if((year%4==0 && year%100!=0) || (year%400==0))
{
    console.log("The year is a leap year")
}
else
{
    console.log("The year is not a leap year")
}

//classify triagle based on sides
let a=5
let b=6
let c=9
if(a==b && b==c)
{
    console.log("The triangle is equilateral")
}
else if(a==b || b==c || a==c)
{
    console.log("The triangle is isosceles")
}
else
{
    console.log("The triangle is scalene")
}

//determin day from number

let day=4
switch(day)
{
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")
        break;
    case 4:
        console.log("Thursday")
        break;
    case 5:
        console.log("Friday")
        break;
    case 6:
        console.log("Saturday")
        break;
    case 7:
        console.log("Sunday")
        break;
    default:
        console.log("Invalid day")
        break;
    
}
