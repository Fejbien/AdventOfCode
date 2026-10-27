import { error } from 'node:console';
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
    input: createReadStream('input.txt', { encoding: 'utf8' }),
    crlfDelay: Infinity,
});

const iterator = rl[Symbol.asyncIterator]();
const firstLineResult = await iterator.next();

if (firstLineResult.done) {
    throw error();
}

const first = firstLineResult.value;
const n: number = first.length;
let arr: number[] = new Array(n).fill(0);
arr[first.indexOf('S')] = 1;
for await (const line of rl) {
    const arrSwap: number[] = new Array(n).fill(0);
    for (let i: number = 0; i < n; i++) {
        if (line[i] === '^') {
            arrSwap[i - 1] += arr[i];
            arrSwap[i + 1] += arr[i];
        } else {
            arrSwap[i] += arr[i];
        }
    }
    arr = arrSwap.slice();
}

let count: number = 0;
for (const e of arr) count += e;
console.log(count);
