import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
    input: createReadStream('input.txt', { encoding: 'utf8' }),
    crlfDelay: Infinity,
});

const map: Map<number, number> = new Map();

for await (const line of rl) {
    const n: number = Number(line);
    map.set(n, (map.get(n) || 0) + 1);
}

const arr = Array.from(map).sort((a, b) => a[1] - b[1]);
let mul: number = 1;
for (let i: number = 0; i < 3; i++) {
    mul *= arr[i][0];
}

console.log(mul);
