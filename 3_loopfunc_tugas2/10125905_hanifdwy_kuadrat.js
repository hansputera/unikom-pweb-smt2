const n = 5;
const outs = [];

for (let i = 1; i <= n; i++) {
  outs.push(i * i);
}

const jml = outs.reduce((a, b) => a + b, 0);
const ops = outs.join(' + ');

console.log(`${ops} = ${jml}`);

