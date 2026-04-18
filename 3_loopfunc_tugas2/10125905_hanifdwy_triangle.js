let n = 10;
const max = n;

for (; n >= 1; n--) {
	console.log(' '.repeat(max - n) + '*'.repeat(n));
}

