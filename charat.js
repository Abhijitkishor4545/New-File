
/*function modifyString(n){
    let front =[];
    let back =[];
    let charcode = 97;

    for(let i = 1; i<=n; i++){
        let ch = String.fromCharCode(charCode);

        if(i%2==0){
            front.unshift(ch);
        }
        else{

            back.push(ch);
        }
        charcode++;
    }
    return front.join('')+back.join('');

}
console.log(modifyString(10));
console.log(modifyString(4));*/

function modifynumber(n) {
    let front = [];
    let back = [];
    for (let i = 1; i <= n; i++) {
        let Num = i;


        if (i % 2 == 0) {
            front.unshift(Num);
        }
        else {

            back.push(Num);
        }
        Num++;
    }
    return front.join('') + back.join('');

}
console.log(modifynumber(5));

