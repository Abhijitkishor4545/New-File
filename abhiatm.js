let Attempt = 0;
const correctPIN = "1234";
let enteredPIN;

while(Attempt < 3){
    enteredPIN = prompt("Enter the ATM PIN: ");
    if(enteredPIN === correctPIN){
        console.log("PIN Accepted");
        break;
    }
    else{
        console.log("Wrong PIN");
        Attempt++;
    }
}
if(Attempt === 3){
    console.log("Card Blocked");
}
