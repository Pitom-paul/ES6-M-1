// var name = 'Pitom';
// var name = 'MONU';
// var name = 'babu';


// console.log(name);

// let age = 20;
// age = 25;



// console.log(age);


// function name(name = 'Guest'){
//     return `Name ${name}`;
// }
// console.log(name('Pitom'));

// function greet(name = 'Guest', age = 18){
//     return `${name} is ${age} years old`;
// }
// console.log(greet('Pitom', 18));




// let name = 'Pitom';
// let country = 'Bangladesh';
// console.log(`My name is ${name} and I live in ${country}`);

// let price = 50;
// let quantity = 4;
// console.log(`I bought ${quantity} items and the total price is ${price * quantity}`);


// let message = `Hello Pitom welcome to JavaScript keep learning!`;
// console.log(message);


// let boy = ['Rahim','Karim'];
// let girls = ['Asha', 'Mim'];

// console.log(...boy,...girls);



// let numbers1 = [1, 2, 3];
// let numbers2 = [4, 5, 6];
// console.log(...numbers1, ...numbers2);



// let numbers1 = [1, 2, 3];
// let numbers2 = [4, 5, 6];

// let allNumbers = [...numbers1, ...numbers2]
// console.log(allNumbers);


// let fruits = ['Apple', 'Mango'];
// console.log('Banana', ...fruits, 'Mango');

// let oldName = ['Rahim', 'Karim'];
// let newName = [...oldName, 'Sakib', 'Neymar']
// console.log(newName);


// function numbers(a, b, ...rest){
//     console.log(a);
//     console.log(b);
//     console.log(rest);
// }
// numbers(10, 20, 30, 40, 50);


// function students(first, ...others){
//     console.log(first);
//     console.log(others);
    
// }
// students('Rahim', 'Karim', 'Sakib', 'Neymar')

// function sum(first, ...numbers){
//     let total = 0;
// for(let i = 0; i < numbers.length; i++){
//     total = total + numbers[i]

// }
// console.log(total);
// }
// sum(10, 20, 30, 40);



// const square = numbers => numbers * numbers;
// console.log(square(10));

// const add = (a, b) => a + b;
// console.log(add(10, 20));


// const multiply = a => a * a;
// console.log(multiply(5, 5));
// console.log(multiply(10, 10));


// let numbers = [10, 20, 30];
// let [ten, twenty, thirty] = numbers
// console.log(ten);
// console.log(twenty);
// console.log(thirty);




// let fruits = ['Apple', 'Mango', 'Banana']
// let [a, ,b] = fruits
// console.log(a);
// console.log(b);





// let user = {
//     name: 'RAHIM',
//     age: 25
// };
// let { name: userName, age: userAge } = user
// console.log(userName);
// console.log(userAge);


// let student = {
//     name: 'Pitom',
//     marks: [80, 90, 85]
// };
// let { name, marks } = student
// let [a, b, c] = marks
// console.log(name);
// console.log(a);
// console.log(b);
// console.log(c);



// let student = {
//     name: 'Pitom',
//     age: 25,
//     marks: 90
// }
// let entries = Object.entries(student)
// console.log(entries);



// let person = {
//     name: 'Pitom',
//     age: 25
// }
// let entries = Object.entries(person)
// console.log(entries[0]);


// let student = {
//     name: 'Pitom',
//     age: 25,
//     marks: 90

// }
// delete student.age
// console.log(student);


// let product = {
//     name: 'Laptop',
//     price: 50000
// };
// Object.freeze(product);
// product.price = 60000
// product.brand = 'HP'
// delete product. price
// console.log(product);



// let user = {
//     name: 'Pitom',
//     contact: {
//         email: 'Pitomp185@gmail.com',
//         phone: '018244731825'
//     }
// };
// console.log(user.contact?.email);

// console.log(user.contact?.phone);



// let user = {
//     name:'Pitom'

// };
// console.log(user.name?.email);


// let student = {
//     name: 'Pitom',
//     address: {
//         city: 'Chattogram'
//     }
// };
// console.log(student.name?.city);


// let user = {
//     name: "Pitom",
//     profile: {
//         email: "pitom@gmail.com"
//     }
// };
// console.log(user.profile?.Phone);



let student = {
    name: "Pitom",
    age: 25,
    marks: 85
};
for(let key in student){
console.log(key + ': ' + student[key]);

    
}
console.log(student);
