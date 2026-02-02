




// 3.Using Constructer Function
function Person(name, age){
    this.name = name;
    this.age = age;

}
let Person1 = new Person("ROhit",30);
console.log(Person1.name);
console.log(Person1.age);

//2.using new object

let car = new Object();
car.brand = "Toyota";
car.model = "xyz";
car.year = 2022;

console.log(car.brand);
console.log(car["model"]);
//Modifying Objects Properties

car.year = 2023;
car.color = "Red";
console.log(car.color);
delete car.color;

//1.objects 

let car2 = {
    brand:"TOyata",
    car:"xyz"
}
//4.ES6
class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}
let Person3 = new Person("ROhit",34);
console.log(Person3.name);
console.log(Person3.age);

// Nested Object
let User = {
    name: "Abhijit",
    address:{
        city:"New YOrk",
        Zip:1001
    }
};
console.log(User.address.city);

// greet function

let Person = {
    name: "Srk",
    grret: function(){
        return `Hello , i am ${this.name}`;
    }
}
console.log(Person.grret());

// function constructer

function printPerson(person1){
    console.log(person1.name);

}
const person1 = {
    name:"Abhijit",
    age:34
}
printPerson(person1);

//


function UpdateName(student,newname){
   student.name = newName;


}
function increasedMarks(student,value){
 student.marks = student.marks + value;
}
function summary(studnet){
    console.log(student.name);
    console.log(student.age);
    console.log(student.city);
    console.log(student.marks);
}

const student = {
    name:"Amit",
    age:20,
    city:"Delhi",
    marks:75
}
UpdateName(student,"Abhijit");
increasedMarks(student,23);
summary(student);





