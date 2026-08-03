let amount = 2500;
function admission(name,amount){
    let message = `Hello, ${name}
    
                your payment is successful.
                your paid amount is ${amount}`;
    return message;
}
console.log(admission('Pitom', 500));
