let n = 5;

// upper case

for (let i = 1; i <= n; i += 2) {
    let spaces = (n - i) / 2;
    let line = "";

    for (let s = 1; s <= spaces; s++) {
        line += " ";
    }
    for (let k = 1; k <= i; k++) {
        line += "*";
    }
    console.log(line);
}
//lower case

for (let i = n - 2; i >= 1; i -= 2) {
    let spaces = (n - i) / 2;
    let line = " ";

    for (let s = 1; s <= spaces; s++) {
        line += " ";
    }
    for (let k = 1; k <= i; k++) {
        line += "*";
    }
    console.log(line);

}
