const prompt=require('prompt-sync')()
let n=prompt("enter the number")
function fibonacci(n) {
    let a = 0, b = 1;

    for (let i = 1; i <= n; i++) {
        console.log(a);
        let temp = a + b;
        a = b;
        b = temp;
    }
}

fibonacci(n);


