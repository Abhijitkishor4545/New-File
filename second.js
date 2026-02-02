year = int(prompt("Enter the Years: "));
months = int(prompt("Enter the months: "));
days = int(prompt("Enter the days: "));


if(months==1 || months==3 || months == 5 || months == 7 || months ==8 || months == 10 || months == 12){
  console.log("31 days");
  console.log("valid");
}
else if(months==4 || months ==6 || months==9 || months ==11){
    console.log("30 days");
    console.log("valid");
}
else if((year%4==0&& year%400==0)|| year %100!=0){

console.log("this will be leap year");

}
else{
    console.log("invalid");
}

