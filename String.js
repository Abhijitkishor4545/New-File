let str = "bbbbb";
let longest = " ";

for(let i=0; i<str.length; i++){
    let temp=" ";

    for(let j=0; j<str.length; j++){
        if(temp.includes(str[j])){
            break;
        }
        temp+=str[j];
    }
    if(temp.length > longest.length){
        longest = temp;
        
    }
}