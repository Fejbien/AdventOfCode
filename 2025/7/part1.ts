import { error } from 'node:console';
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
    input: createReadStream('input.txt', { encoding: 'utf8' }),
    crlfDelay: Infinity,
});

let count: number = 0;
const iterator = rl[Symbol.asyncIterator]();
const firstLineResult = await iterator.next();

if (firstLineResult.done) {
    throw error();
}

const first = firstLineResult.value;
const set: Set<number> = new Set();
set.add(first.indexOf('S'));
for await (const line of rl) {
    for (const i of set) {
        if (line[i] === '^') {
            set.delete(i);
            set.add(i - 1);
            set.add(i + 1);
            count++;
        }
    }
}

console.log(count);
