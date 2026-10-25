import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
    input: createReadStream('input.txt', { encoding: 'utf8' }),
    crlfDelay: Infinity,
});

let pre: number;
let curr: number = 50;
let count: number = 0;

for await (const line of rl) {
    const isLeft: boolean = line.at(0) === 'L';
    let num: number = Number(line.slice(1));
    count += Math.floor(num / 100);
    num = num % 100;

    pre = curr;
    if (isLeft) curr -= num;
    else curr += num;

    if (curr === 0) count++;
    else if (pre !== 0 && curr > 99) count++;
    else if (pre !== 0 && curr < 0) count++;

    if (curr > 99) curr -= 100;
    if (curr < 0) curr += 100;
}

console.log(count);
