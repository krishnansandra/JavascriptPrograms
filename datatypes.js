//datatypes

let student="Sandra" //string data type
console.log(student)
console.log(typeof student)

let marks=75 //number data type
console.log(marks)
console.log(typeof marks)


let a //undefined data type
console.log(a)
console.log(typeof a)

let name=null //null data type
console.log(name)
console.log(typeof name) //typeof null is object which is a bug in javascript

//object creation always use key value pair

let student1={
    name:"Sandra",
    age:20,
    course:"MCA"
}
console.log(student1)


//TO CALL ONLY NAME OF THE STUDENT
console.log(student1.name)

//array is a collection of data types
let numbers=[1,2,3,4,5]
console.log(numbers)

let data=[1,"Sandra","MCA","CHRY","S"]
console.log(data)