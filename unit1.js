// let a = 20;
// console.log(a)
// function abc(){
//     console.log("hello")
// }
// abc();
// //Anonymous function
// let show= function(){
//     console.log("I am aryan Jha")
// }
// show();
//Anonymous function -> method 2
//1st example
// let add=(a,b)=>  a+b
// add();
// console.log(add(2,4))

// const { useCallback } = require("react")



// class Student{
//     constructor(name, marks){
//         this.name=name;
//         this.marks=marks;
//     }
// }
// const s1 = new Student("Aryan","44");
// const s2 = new Student("Arpit","54");
// const s3 = new Student("Archit","04");
// const s4 = new Student("Arya","94");
// const s5 = new Student("Ankit","34");


// let Studentt=[s1,s2,s3,s4,s5];
// Studentt.sort((a, b) => b.marks - a.marks);
// let fourth=Studentt[4];
// console.log(fourth)



// let num = 7;

// if (num % 2 === 0) {
//     console.log("Even number");
// } else {
//     console.log("Odd number");
// }
// let gre=function(a,b){
// return a>b ? a:b;
// };
// console.log(gre(10,30))




// let calc = (a, b, op) =>
//     op === "+"
//         ? a + b
//         : op === "-"
//         ? a - b
//         : op === "*"
//         ? a * b
//         : op === "/"
//         ? a / b
//         : "Invalid operator";

// console.log(calc(10, 50, "+"));
// console.log(calc(10, 5, "*"));

//-------------------------------object creation-----------------------------//

// const user = {
//     name: "Aryan",
//     age: 40,
//     welcome: function () {
//         console.log(`${this.name}, welcome to E57`);
//         console.log(this);
//     }
// };
// user.welcome();
// user.name = "test";
// user.welcome();
// console.log(this.name);

//---------------------------------- inner function------------------------//


    // function outer() {
    //     let x=10;
    //     function inner() {
    //         console.log("outer ",x); //accesiable
    //     }
    //     inner();
    // }
    // outer();

    // lexical access code for it


    //--------------lexical this using arrow----------------------

//    let abc={
//     name : "Aryan",
//     outer : function()
//     {
//         console.log("here in log",this.name),
//         inner =()=>
//         {
//             console.log("here in inner",this.name)
//         }
//         inner();
//     }
//    }
// abc.outer()

//----------destructing of array---------------------//

// let arr = [10, 20, 30];

// let [a, b, c] = arr;

// console.log(a); 
// console.log(b); 
// console.log(c); 

// const arr = [10,20,30]
// const [a1,b1,c1,d1] = arr
// const[x1,...y1] = arr //rest operator
// console.log(a1,b1,c1,d1)
// console.log(x1,y1)



// object clone ** to learn about the chaging values in object

// let myobj = {
//     name: "Aryan",
//     age : 20,
//     key : "XYZ"
// }
// let duplicate = {...myobj,key : "ABC"} //default value
// duplicate["ADD"] = "G2B"

// console.log(myobj)
// console.log(duplicate)


//call-back function
// function Callback() {
//     console.log("callback called");
// }

// setTimeout(() => {
//     console.log(2);
//     Callback();
// }, 100);


// function bakecake(mycallback){
//     console.log("1. Cake is in oven");
//     setTimeout(() => {
//         console.log("2. cake is baked")
//         mycallback()
//     },2000)
// }
// bakecake(() =>{
//     console.log("3. now i can eat the cake")
// })



// Use of promise using then and catch

function bakecake(){
    return new Promise((myResolve, myReject) =>{
        console.log("1. Baking cake");
        setTimeout(()=> {
            let flag= false;
            if(flag)
                myResolve("2. cake is ready")
            else
                myReject("2. cake is burnt")
        },2000)
    })
}

bakecake().then((msg)=>{
    console.log(msg)
    console.log("3. lets eat cake")
}).catch((error) =>{
    console.log(error)
    console.log("not eat")
})