let n = 4;
let sp = n - 1;
let st = 1;

for (let i = 1; i <= 2 * n - 1; i++) {
    for (let j = 1; j <= sp; j++) {
        process.stdout.write(" ");
    }
    for (let k = 1; k <= st; k++) {
        process.stdout.write("*");
    }
    if (i <= n - 1) {
        sp--;
        st += 2;
    }
    else if (i == n) {
        sp = 0;
        st = 2 * n - 1;
    }
    else {
        sp++;
        st -= 2;
    }
    console.log();


}