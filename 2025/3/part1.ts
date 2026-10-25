import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
    input: createReadStream('input.txt', { encoding: 'utf8' }),
    crlfDelay: Infinity,
});

function findMax(line: string): number {
    const n: number = line.length;
    let max: number = 0;
    for (let i: number = 0; i < n; i++) {
        for (let j: number = i + 1; j < n; j++) {
            max = Math.max(max, Number(line[i]) * 10 + Number(line[j]));
        }
    }

    return max;
}

let count: number = 0;

for await (const line of rl) {
    count += findMax(line);
}

console.log(count);
