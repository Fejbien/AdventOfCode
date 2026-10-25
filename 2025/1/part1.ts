import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
    input: createReadStream('input.txt', { encoding: 'utf8' }),
    crlfDelay: Infinity,
});

let curr: number = 50;
let count: number = 0;

for await (const line of rl) {
    const isLeft: boolean = line.at(0) === 'L';
    const num: number = Number(line.slice(1)) % 100;
    if (isLeft) curr -= num;
    else curr += num;

    if (curr > 99) curr -= 100;
    if (curr < 0) curr += 100;
    if (curr === 0) count++;
}

console.log(count);
