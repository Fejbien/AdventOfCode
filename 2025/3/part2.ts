import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

const rl = createInterface({
    input: createReadStream("input.txt", { encoding: "utf8" }),
    crlfDelay: Infinity,
});

const BATTERIES: number = 12;

function findMax(line: string): number {
    const n: number = line.length;
    let index: number = 0;
    let num: number = 0;
    for (let i: number = BATTERIES - 1; i >= 0; i--) {
        index = findMaxNumberInRange(line, index, n - i);
        num = num * 10 + Number(line[index]);
        index++;
    }

    return num;
}

function findMaxNumberInRange(
    line: string,
    start: number,
    end: number
): number {
    let max: number = Number(line[start]);
    let index: number = start;
    for (let i: number = start + 1; i < end; i++) {
        if (max < Number(line[i])) {
            index = i;
            max = Number(line[i]);
        }
    }

    return index;
}

let count: number = 0;

for await (const line of rl) {
    count += findMax(line);
}

console.log(count);
