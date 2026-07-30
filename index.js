// // 1st class

// alert("Hello World");

// console.log("Code is running...")
// console.log("Code is also running...")
// console.log("Code is looking like a wow...")

// var a = prompt("Enter your number")
// var isTrue = confirm("Are you sure you want to leave this page and blast your computer ")

// if(isTrue){
//     console.log("Computer is blasting")
// }

// else{
//     console.log("Computer is not blasting")

// }
// console.log("Your number is " + a)

// document.title = "Hey I am good"

// // document.body.style.backgroundColor = "red"



// // 2nd class variable

// console.log("Hey this is tutorial 55");

// var a = 5;
// // a = a + 1
// let b = 6;
// let c = "Harry";
// let _a = "Shubham";
// // var 55a = "Rohan"; // Not Allowed

// // console.log(a +  b + 8);
// // console.log(typeof a, typeof b, typeof c);
// {
//     // let a = 66;
//     console.log(a)
// }
// console.log(a)
// // const a1 = 6;
// // a1 = a1 + 1;  // Not Allowed because a1 is constant


// let x = "Harry bhai";
// let y = 22;
// let z = 3.55;
// const p = true;
// let q = undefined;
// let r = null;

// console.log(x, y, z, p, q, r)
// console.log(typeof x, typeof y, typeof z, typeof p, typeof q, typeof r)


// let o = {
//     "name": "Harry",
//     "job code": 5600,
//     "is_handsome": true
// }

// console.log(o);
// o.salary = "100crores";
// console.log(o);
// o.salary = "500crores";
// console.log(o);



// // 3rd class if else if else


//     console.log("Hello I am conditional tutorial")

// let age = 1;
// // let grace = 2;

// // age += grace
// // console.log(age)
// // console.log(age + grace)
// // console.log(age - grace)
// // console.log(age * grace)
// // console.log(age / grace)
// // console.log(age ** grace)
// // console.log(age % grace)

// /*
// I am a 
// multiline 
// comment
// */

// if (age == 18) {
//     console.log("You can drive");
// }

// else if (age == 0) {
//     console.log("Are you kidding?")
// }

// else if (age == 1) {
//     console.log("Are you again kidding?")
// }

// else {
//     console.log("You cannot drive");
// }


// a = 6;
// b = 8;
// let c = a > b ? (a - b) : (b - a);

// /*
// translates to:
// if(a>b){
//     let c = a - b;
// }
// else {
//     let c = a - b;
// }

// */


// // 4th class

// console.log("I am a tutorial on Loops")

// let a = 1;
// // console.log(a)
// // console.log(a+1)
// // console.log(a+2)

// // for (let i = 0; i < 100; i++) { 
// //     console.log(a + i); 
// // }

// // let obj = {
// //     name: "Harry",
// //     role: "Programmer",
// //     company: "CodeWithHarry AI"
// // }

// // for (const key in obj) {  
// //         console.log(key)
// // }

// // for (const c of "Harry") {
// //     console.log(c)
// // }

// // let i = 0;
// // while (i<60000) {
// //     console.log(i)
// //     i++;
// // }

// let i = 10;
// do {
//     console.log(i)
//     i++;
// } while (i<6);


// // 5th class

// function nice(name) {
//     console.log("Hey " + name + " you are nice!")
//     console.log("Hey " + name + " you are good!")
//     console.log("Hey " + name + " your tshirt is nice!")
//     console.log("Hey " + name + " your course is good too!")
// }

// function sum(a, b, c = 3) {
//     // console.log(a + b)
//     console.log(a, b, c)
//     return a + b + c
// }


// result1 = sum(3, 2)
// result2 = sum(7, 5)
// result3 = sum(3, 13, 1)

// console.log("The sum of these numbers is: ", result1)
// console.log("The sum of these numbers is: ", result2)
// console.log("The sum of these numbers is: ", result3)


// const func1 = (x)=>{
//     console.log("I am an arrow function", x)
// }

// func1(34);
// func1(66);
// func1(84);


// practice or class for 7
/* Create a faulty calculator using JavaScript

This faulty calculator does following:
1. It takes two numbers as input from the user
2. It perfoms wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

It performs wrong operation 10% of the times

*/

// let random = Math.random()
// console.log(random)
// let a = prompt("Enter first number")
// let c = prompt("Enter operation")
// let b = prompt("Enter second number")

// let obj = {
//     "+": "-",
//     "*": "+",
//     "-": "/",
//     "/": "**",
// }



// if (random > 0.1) {
//     // Perform correct calculation
//     console.log(`The result is ${a} ${c} ${b}`)
//     alert(`The result is ${eval(`${a} ${c} ${b}`)}`)

// }

// else {
//     // Perform wrong calculation
//     c = obj[c]
//     alert(`The result is ${eval(`${a} ${c} ${b}`)}`)

// }

// //class 06

// console.log("This is strings tutorial")
// let a = "Harry";
// console.log(a[0]);
// console.log(a[1]);
// console.log(a[2]);
// console.log(a[3]);
// console.log(a[4]);
// // console.log(a[5]);

// console.log(a.length)

// let real_name = "Harry"
// let friend = "Rohan"
// console.log("His name is " + real_name + " and his friends name is " + friend)
// console.log(`His name is ${real_name} and his friends name is ${friend}`)

// let b = "ShivamSh"
// console.log(b.toUpperCase())
// console.log(b.toLowerCase()) 
// console.log(b.length) 
// console.log(b.slice(1, 5))
// console.log(b.slice(1)) 

// console.log(b.replace("Sh", "77"))
// console.log(b.concat(a, "Aishwariya", "Rahul", "Priya"))

// console.log(b)

// class 8 and 10 practice

// Create a business name genrator
// Adjective : Crazy, Amazing, Fire 
// Name : Engine, Food ,Garment
// Another Word : Bros, Limited, Hub

// let random=Math.random()
// let first,Second,Third;

// if(random < 0.33){
//     first="Crazy";
// }
// else if(random< 0.66 && random>=0.33){
//   first="Amazing";
// }
// else{
//     first="Fire";
// }

//  random=Math.random() // every single dici jatea repate na hoi

// if(random < 0.33){
//     Second="Engine";
// }
// else if(random< 0.66 && random>=0.33){
//   Second="Food";
// }
// else{
//     Second="Garment";
// }


//  random=Math.random()

// if(random < 0.33){
//     Third="Bros";
// }
// else if(random< 0.66 && random>=0.33){
//   Third="Limited";
// }
// else{
//     Third="Hub";
// }

// console.log(`Your Business Name is : ${first} ${Second} ${Third}`)




// class 9 array

// let arr = [1, 2, 4, 5, 7]
// //  Index  0, 1, 2, 3, 4

// arr[0] = 5666;
// console.log(arr, typeof arr);
// console.log(arr.length)

// console.log(arr[0])
// console.log(arr[2])
// console.log(arr[4])

// console.log(arr.toString())
// console.log(arr.join(" and "))

// push & unshift 2 tai aksattea array tea add korea push piconea unshift samnea

// pop picon takea remove korea shift 1st takea remove korea

// delete korlea delete(1) dilea delete hobea but jaiga undifined hoea length soho nibea

// a concat(b,c) 3 ta array aksattea hoi
// short() moddea arary a=[4 ,5,7,6] dici ata sajia dibea
// splice(1,3, 22,24) manea 1 Number array soho por por ar 2 ta kata and 22,24 add korbea
//  iteam.splice(2,0,101);//akanaea first a koto number a bosbea 0 to start,tarporea koitai deleted korbo and tarpor konta add korbo atai ar niom
// slice() manaea 1 array takea 2 array tea convert korbea kora arr[2,3,4,5] num.slice[2] 2 number takea 4 hoccea 2 number a [4,5] new array hobea 

// let numbers = [1, 2, 3, 4, 5] 
// numbers.splice(1, 2)    
// numbers.splice(1, 3)  
// numbers.splice(1, 3, 222, 333) 
// (4) [1, 222, 333, 5]



//loops

// let a = [1, 93, 5, 6, 88]


// // for (let index = 0; index < a.length; index++) {
// //     const element = a[index];
// //     console.log(element);  // array print korci only

// // }

// a.forEach((value ,index ,Array) => {
//     console.log(value,   index,      Array)
//            //  mangola, array num, full aray
// });


// let obj = {
//     a: 1,
//     b: 2,
//     c: 3
// }
// for (const key in obj) {
//     if (obj.hasOwnProperty.call(obj, key)) // akanea a 1 b 2 c 3 ababea dakabea 

//      element = obj[key];
//     console.log(key,element)


// }
// for (const value of a) { // a value gola dakabea 
//     console.log(value)
// }


// // important tropic

// let arr = [1, 13, 5 ,7, 11];
// // let newArr=[]
// // for (let index = 0; index < arr.length; index++) {
// //     const element = arr[index];
// //     newArr.push(element**2); // pow kora

// // }

// // use map

// let newArr = arr.map((element,index,Array)=>{ //operar ta easy version use map
//     return element**2
// })
// console.log(newArr)



// // use filter


// const graterthanSeven=((amdad)=>{
//     if(amdad>7){
//        return true ;
//     }
//         return false;
// })
// console.log(arr.filter(graterthanSeven));


// // use reduce

// let arr2=[1,2,3,4,5];

// const amdad=((a,b)=>{
//    return a*b
// })
// console.log(arr2.reduce(amdad));        // all multiplite korci 1*2*3*4*5




// // use factorial use on for loop and reduce class 10 and 14

// let num = Number(prompt("Enter any Number:"));

// let result = 1;

// for (let i = 1; i <= num; i++) {
//     result = result * i;
// }
// console.log(result);


// let array = [1, 2, 3, 4, 5, 6];
// const result1 = ((a, b) => {
//     return a * b
// })
// console.log(array.reduce(result1));

// let a = 7

// function factorial(number){
// let arr=Array.from(Array(number+1).keys()) // akanea array(number +1 dilea gona 1 takea start hobea j )
// let c=arr.slice(1,).reduce((a,b)=>{    // c= arr.slice (1,) manea akta katea dibea 
//   return a*b
// })
// return c;
// }

// console.log(factorial(a))





// // Dom use Docoment object model class 11-13


// document.title = "Harry is good"
// console.log(document.title)
// console.log(document.body)
// document.body.style.backgroundColor = "green";

// // use child in js

// console.log("Hello world")
/* <div class=container>
    <div class=box> box1 <div>
    <div class=box> box1 <div>
    <div class=box> box1 <div>
    <div class=box> box1 <div>
    <div>
    docoment.body . childnotes 1 hoccea container akanea body por a 
    spacea acea ata text dorbea and ata 0 takea start hoi*/

// let cont = document.body.childNodes(1) // ata html ar first child hobea container
// cont.lastElmentChild.style.color="red" // ata manea last box ta color red hobea
// document.body.firstChild.childNodes(1 )// kali spacea dakabea box agea ata text dorbea
// document.body.firstElementChild // ata manea container asbea j
// document.body.firstElementChild.childNodes // ata manea container moddea text div text div ay babyea asbea j
// document.body.firstElementChild.children // ata manea only all box [0] [1] ay babea dao jai

// document.body.firstElementChild.children[3].nextElementSibling // ata manea box 5 asbea 0 to start and sibiling a porer ta asbea
// document.body.firstElementChild.children[3].previousElementSiblingElementSibling // ata manea box 2 asbea 0 to start and sibiling a ager ta asbea
// document.body.firstElementChild.children[3].parentElement // ata manea box 4 ar parent cobtainer

// table mathod 
/*<table>
        <tr>
          <th>Name</th>
          <th>Age</th>
        </tr>
        <tr>
          <td>Harry</td>
          <td>100</td>
        </tr>
      </table> */

//  document.body.children[1] //manea table html a container porea
//  document.body.children[1].row //.capion,thead tfoot bodies,cells // row dakabea 

//  console.log("Harry")

// let boxes = document.getElementsByClassName("box")
// console.log(boxes)

// boxes[2].style.backgroundColor = "red"

// document.getElementById("redbox").style.backgroundColor = "red"

// document.querySelector(".box").style.backgroundColor = "green";
// console.log(document.querySelectorAll(".box"))

// document.querySelectorAll(".box").forEach(e =>{
//     e.style.backgroundColor = "green";
// }) 


// practice using dom for random color and random background

// let boxs=document.querySelectorAll(".box");

// function getChangeColor(){
//    let val1=Math.ceil(0 +Math.random()*255); // celi manea intjer number dibea 1 barie dibea 0-255 moddea all color ar akta int number dibea
//    let val2=Math.ceil(0+Math.random()*255);
//    // random number between two numbers javascript
// //    function getRandomInt(min, max) {
// //   const minCeiled = Math.ceil(min);
// //   const maxFloored = Math.floor(max);
// //   return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
// // }
//    let val3=Math.ceil(0+Math.random()*255);
//    return `rgb(${val1},${val2},${val3})`  // rgb dici jatea jea kono akta number daor jonno 
// }

// Array.from(boxs).forEach((e)=>{
// e.style.color=getChangeColor();
// e.style.backgroundColor=getChangeColor();
// })

// class 15

// document.querySelector(".box").innerHTML // boxer bittorea html tag ta dakabea

// document.querySelector(".box").innerText // boxer bittorea  text ta dakabea

// document.querySelector(".box").outerHTML  // sob dakabea div takea soro korea all

// document.querySelector(".container").tagName //  box ar tag div holea div dakbea ude only element

// document.querySelector(".container").nodeName      //  box ar tag div holea div dakbea defined any node text & comments
// document.querySelector(".container").hidden=true   //  box ar bitorea hidden na takla ata dia true kortea pari
// document.querySelector(".box").hasAttribute("style")  //  box ar tag a style acea kina dakbea takle true
// document.querySelector(".box").getAttribute("style")  //  box ar tag style takea sata ki acea dakabea
// document.querySelector(".box").setAttribute("style","display: inline")  //  box ar tag a style change korbea
// document.querySelector(".box").removeAttribute("style") //  box ar tag style remove hobea j
// document.designMode="on" // console a laka ja kono design kortea parbo
// document.querySelector(".box").dataset //  at dia createed ar name pabo but name ta html a ditea hobea (data-creteby="AmDaD" data-concept="tasrif") dakabea


// // js dia element create korbo

// let div= document.createElement("div")
// div.innerHTML="I am AmDaD<b> created </b>";
// div.setAttribute("class","created");
// document.querySelector("conainer").append(div); // appaend div manea last a asbea j akdom .before .after dilea container agea porea korea dibea

// document.querySelector(".box").remove() //  box ar tag remove hoea jabea
// document.querySelector(".container").classList //  container a class ar list dibea .clasName at dilea only name gola dibea
// document.querySelector(".container").classList .add("AMdad")//  container a class ar list a add korbea .remove at dilea only namedocument.querySelector(".container").classList //  container a class ar list dibea .clasName at dilea only name gola dibea
// document.querySelector(".container").classList.toggle("Amdad") //  container a class ar list dibea .toggle add holea remove  and remove holea add korbea


// practice


// function createdCard(title, Cname, Views, MonthOld, Duration, Thumbnail) {

//     let viewstr;
//     if (Views < 1000000) {
//         viewstr = Views / 1000 + "K";
//     }
//     else {
//         viewstr = Views / 1000000 + "M";

//     }

//     return `

//         <div class="card">

//             <div class="img">
//             <img src="${Thumbnail}" alt=""></img>

//             <div class="button">
//             <button>${Duration}</button>
//         </div>

//        </div>

//         <div class="title">
//        <h3>${title}</h3>
//         <p>${Cname} . ${viewstr} Views . ${MonthOld}months ago</p>
//         </div>
//  </div>
//  `;

// }

// let html = createdCard("Instilling VS Code & How Websites Work | Sigma Web Development Course - Tutorial #1",
//     "CodeWithHarry", 560000, 2, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA"
// );
// document.querySelector(".container").innerHTML = html;



// // Events, Event Bubbling, setInterval & setTimeout  class 16


// let button = document.getElementById("btn")
// // List of all mouse events 
// // https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events


// button.addEventListener("dblclick", () => {
//     document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b> Enjoy your click!"
// })

// button.addEventListener("contextmenu", () => {
//     alert("Dont hack us by Right click Please")
// })

// document.addEventListener("keydown", (e) => {
//     console.log(e, e.key, e.keyCode)
// })


// event bubling thats means akta child kea click korlea or baba + dada o kota bolbea i mean dakabea

/*<style>
        .child {
            background-color: aliceblue;
            border: 2px solid black;
            padding: 14px;
            margin: 14px;
            cursor: pointer;
        }

        .childContainer {
            background-color: beige;
            padding: 14px;
            margin: 14px;
        }

        .container {
            background-color: rgb(227, 227, 28);
            padding: 14px;
            margin: 14px;
        }
    </style>
</head>

<body>
    <div class="container">
        <section class="childContainer">
            <div class="child">   // akanea child kea click korle sob gola asbea 
                I am a child
            </div>
        </section>
    </div>
    <script>
        document.querySelector(".child").addEventListener("click", (e) => {
            e.stopPropagation()    // ata maddomea only single asbea j child
            alert("Child Was clicked")
        })

        document.querySelector(".childContainer").addEventListener("click", (e) => {
            e.stopPropagation()
            alert("childContainer Was clicked")
        })

        document.querySelector(".container").addEventListener("click", (e) => {
            alert("container Was clicked")
        })



        // setInternval manea ak jinis bar bar repite hobea 

        function getRandomColor() {
            let val1 = Math.ceil(0 + Math.random() * 255);
            let val2 = Math.ceil(0 + Math.random() * 255);
            let val3 = Math.ceil(0 + Math.random() * 255);
            return `rgb(${val1}, ${val2}, ${val3})`
        }


        // let a = setInterval(() => {  
        //     document.querySelector(".childContainer").style.background = getRandomColor();
        // }, 1000); 

        // console.log(a)



        // setTimeout manea akta jinis ak bar repite hoa

        let a = setTimeout(() => {
            document.querySelector(".childContainer").style.background = getRandomColor();
        }, 5000);

        console.log(a) */


//call back 


//  shortcut  anfn marlea arrow function solea asbea es7+ download korci tai

// const fn=() => {
//   console.log("Nothing");

// }

// const callback = (arg,fn) => {
//     console.log(arg);
//     fn()
// }


// const loadscript = ((src, callback) => {

//     let scr = document.createElement('script')
//     scr.src = src;
//     scr.onload = callback("Amdad")  // load nibea 
//     document.head.append(scr)  // head append a solea asbea

// })

// loadscript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",callback);


//promise .js



// console.log('this is promise');


// let prom1 = new Promise((resolve, reject) => {
//  let a =Math.random();
//  if(a<0.5){
//     reject("No random number was not supporting you")

//  }

//  else{
//  setTimeout(() => {
//     console.log("Yes i am done");
//     resolve("Amdad") // promise resolve hoea jabea
//   }, 3000);

// }

// })    


// prom1.then ((a) => {  // prom1 jokon resolve hoea jabea tokon ata kaj korbea
//   console.log(a); 
// }) .catch ((err) => {  // website & console a error sign na dakanor jonno use korci j only laka dakbaea j

//   console.log(err);
// })


// promise API


// let prom2 = new Promise((resolve, reject) => {
//  let a =Math.random();
//  if(a<0.5){
//     reject("No random number was not supporting you 2")

//  }

//  else{
//  setTimeout(() => {
//     console.log("Yes i am done 2");
//     resolve("Amdad 2") // promise resolve hoea jabea
//   }, 1000);

// } 
// }) 

// let p3=Promise.all([prom1,prom2]) // all manea promise jakono akta hobea resolve or reject  prom1 or prom 1 ja kono akta dibea j 

// let p3=Promise.allSettled([prom1,prom2])   // allsettled manea promise 2 tai dakabea resolve or reject  dibea j 

// let p3=Promise.race([prom1,prom2])   // race manea promise 5 -6 moddea jeta first kaj korbea oitai


// let p3=Promise.any([prom1,prom2])   // any manea promise 2 tar moddea j kono akta ba 2 ta na error dakabea j 


// p3.then ((a) => {

//     console.log(a)
// }).catch ((err) => {
//   console.log(err);
// })


// async await & fatch api

//  async function getdata(){   // async await use kori mainly then use kortea na hoi and 
//                              // data process hotea time lagea ata jano wait korea

//     return new Promise((resolve,reject)=>{

//         setTimeout(() => {
//             resolve(355)
//         }, 3500);
//     })
// }

// async function main(){
// console.log("Modules")
// console.log("Do something else")
// console.log("load data")

// let data=await getdata()  // akanea main akta function moddea data dici await dici karon ata process hoea bakita asea moto


// console.log(data)

// console.log("process data")
// console.log("task 2")
// }

// main()


// settle means resolve or reject

// resolve means promise has sattled successfully
// reject means promise has not sattled successfully

// fatch api

//  async function getdata(){  // ata background a data pabo j

//     // similur gatting data from a server name json placeholder

//    let x= await fetch('https://jsonplaceholder.typicode.com/todos/1') // fetch a 2 bar await daka hoi akbar a data anbea and data pass korbea

//   let data = await x.json()  // operar seta jonno wait kortea hoi ay jonno json use kora hoi pass korea j

//     return data  // ata main ar data seta dakabea j

// }


// simple kono kiso search kora acess kora get request use kori 
// post request martea holea  ata data submited kortea help korea file ,push securate data login etc
// put request update kora jonno
// delete request dia delete data from server

// post request

//  async function getdata(){  

//  let x = await fetch('https://jsonplaceholder.typicode.com/posts', { // from json placeholder 
//           body: JSON.stringify({
//              title: 'foo',
//               body: 'bar',
//               userId: 1,
//                }),
//           headers: {
//              'Content-type': 'application/json; charset=UTF-8',
//          },
//           method: 'POST',
//            })
//   let data = await x.json() 

//     return data 

// }


// practice


/*Create a hacking simulator which has green background and it shows these messages with 
random delay of 1 to 7 seconds 
   
   Initializing Hacking...
   Reading your Files...
   Password files Detected...
   Sending all passwords and personal files to server...
   Cleaning up...

   The three dots must blink so that it looks like a real terminal */



// const additem = async (item) => {
//     await randomDelay();
//     let div = document.createElement("div")
//     div.innerHTML = item;
//     document.body.append(div);
// }

// const randomDelay = () => {
//     return new Promise((resolve, reject) => {
//         timeout = 1 + 6 * Math.random();  // there is 7 time delay thats means a+b-a 0 moddea random jeta math.random takea asbea 
//         setTimeout(() => {
//             resolve()
//         }, timeout * 1000);
//     })
// }


// async function main() {


//     setInterval(() => {
//         let last = document.body.getElementsByTagName("div"); // jatea .. sob kanea dakia
//         last = last[last.length - 1]  // last a chai ay jonno

//         if (last.innerHTML.endsWith("...")) {
//             last.innerHTML = last.innerHTML.slice(0, last.innerHTML.length - 3)
//         }
//         else {
//             last.innerHTML = last.innerHTML + "."  // akanea aktana .. soltea takbea
//         }
//     }, 100);




//     let text = [
//         "Initializing Hacking",
//         "Reading your Files",
//         "Password files Detected",
//         "Sending all passwords and personal files to server",
//         "Cleaning up"]


//     for (const item of text) {
//         await additem(item)
//     }
// }


// main()


// // catch and error handleing

// let a = Number(prompt("Enter first  number"));
// let b = Number(prompt("Enter second number"));   // parse int daor por jodi string kiso dea taile isnan asea


// if (isNaN(a) || isNaN(b)) {
//     throw SyntaxError("Sorry This not Allowed");  // throw & syntxerror dia nijer moto error dakatea parbo 
// }
// let sum = parseInt(a) + parseInt(b) // akanea wrong asbea karon ata string nibea but ata sum korbea na tai int kortea we use parseInt

// function main() {
//    let x=4; // ata jodi dorea dii

//     try {
//         console.log("The Sum is", sum * x);  // the is x is define
//         return true; // return true holea ar porer code solbea na

//     }
//     catch (error) {
//         console.log("Error aa gaya bhai");
//         return false; // return false holea ar porer code solbea na
//     }

//     finally {
//         console.log("Files are being closed and db Connection is  being closed"); // finally dia return hoar porea jodi sai code run hok tailea finally use

//     }
// }

// main()



// Classes & Objects - Object Oriented 

// let obj={
//     a:1,
//     b:"Amdad"
// }
// console.log(obj);

// let animal={
//     eats:true
// };

// let rubbis={
//     jumps:true
// };

// rubbis.__proto__ = animal ; // set korci rubbis & animal ar [prototype] asea moto


// class animal{
//     constructor(name){ // constructror always run korbea 
//         this.name=name // this kaj a.name hoea jabea 
// console.log("Object is crated....")
//     }


// eats(){
//    console.log("Kha raha hoo..") 
// }

// jumps (){
//      console.log("Khood raha hoo..")  
// }
// }


// class lion extends animal{ // extend dici jatea ager animal sob code akanea asea
//     constructor(name){
//         super(name) // ata dici jatea operar constructor kaj korar por ata korbea   
// console.log("Object is crated and this is a lion....")
//     }

// eats(){
//     super.eats()// ata dilea l.eats ata dakabea a.eats 2 tar e dakabea

//    console.log("Kha raha hoo rooh..") // l.eats ata dakabea a.eats dilea asbea atai method overwrite
// }
// }


// let a= new animal("Tasrif");
//    console.log(a);

//    let l =new lion ("shera");
//    console.log(l);

// // l is instance lion bollea true asbea karon l lion takea banano [kea kon obj banacea]
// // l is instance animal bollea true asbea karon l lion takea banano animal
//    // get set

//    class user{
//     constructor(name){
//         this.name=name;

//     }

//     get name(){
//         return this._name;
//     }

//     set name(value){
//         if (value.length<4) {
//             console.log("Name is too short");
//             return;
//         }
//         this._name=value;

//     }
//    }

//    let user = new user("Ifty");
//    console.log(user.name); // ifty dakabea j
//     user.name=("");  // name is too short


// advance js 

async function sleep() {
    return new promise((resolve, reject) => {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

(async function main() {
    let a = await sleep()
    console.log(a);
    let b = await sleep()
    console.log(b);

})()  // akanea 1st a akta bracket dibo then last a () akta function moddea it's called IIFI ata dici jatea same function alada name dia run hoi


// Destructring

(async function main() {
//    let x,y=[1 ,2 ,3]  // ata dilea hobea na ata 2 ta array moddea value dakabea na
//    console.log(x,y);
   let [x,y,...rest]=[1 ,2 ,3,5,6,7]  // ata dilea hobea na ata 2 ta array moddea value dakabea
   console.log(x,y,rest); // akanea x=1, y=2 ...rest= 3,5,6,7 agola sob dakabea 

   // obj a destructring hoi
   let obj={
    a=2,
    b=4,
    c=5
   }

   let {a,b}=obj
   console.log(a,b);

   // spread syntx ata array rea kolea dea 

   let arr =[1,3,4,5]

  console.log(sum(arr[0],arr[1], arr[2],arr[3]));
  console.log(sum(...arr)); // ata dia all sum ar value daka jabea
  
  
   
})() 

function sum(a,b,c,d){
 return a+b+c+d
}












