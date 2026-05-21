function askNumber(question)
{
    try {
        return Number.parseInt(prompt(question));
    } catch {
        alert('Bukan angka, coba lagi!');
        return askNumber(question);
    }
}

let n = askNumber('Masukan nilai n:');
let result = '';

while(n > 0)
{
    result += '*'.repeat(n) + '\n';
    n--;
}

alert(result);