let name = "John Doe";
let age = 30;
let surname="Jane Smith";
const PI=3.14;
let a=5;
let b=10;
let c=a+b;
console.log("Name:",name);
console.log("Age:",age);
console.log("PI:",PI) ;
console.log("name + surname:",name + "" + surname);
console.log(c)

/* 
+ บวก -ลบ 
*/

/*
== คือเท่ากับ =! ไม่เท่ากับ
*/
let num1 = 100
let num2 = 20

//if condition

if (num1 < num2){
    console.log("num1 is less than num2");
}
else if (num1>num2) {
    console.log("num1 is greater than num2"); 
}
else{
    console.log("num1 is equal than num2");
}

let score = 85
if (score >= 90){
    console.log("Grade: A")
}else if (score >= 80){
    console.log("Grade: B")
}else if (score >= 70){
    console.log("Grade: C")
}else if (score >= 60){
    console.log("Grade: D")
}else{
    console.log("Grade: F")
}