import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

const rl = createInterface({
    input: createReadStream("input.txt", { encoding: "utf8" }),
    crlfDelay: Infinity,
});

function merge(intervals: number[][]): number[][] {
    if (intervals.length <= 1) return intervals;
    intervals.sort((a, b) => a[0] - b[0]);

    const ret: number[][] = [intervals[0]];

    for (let i = 1; i < intervals.length; i++) {
        const lastMerged = ret[ret.length - 1];
        const current = intervals[i];
        if (current[0] <= lastMerged[1])
            lastMerged[1] = Math.max(lastMerged[1], current[1]);
        else ret.push(current);
    }

    return ret;
}

let flag: boolean = false;
let intervals: number[][] = [];
const ids: number[] = [];

for await (const line of rl) {
    if (line === "") {
        flag = !flag;
        continue;
    }
    if (!flag) {
        const temp = line.split("-");
        intervals.push([Number(temp[0]), Number(temp[1])]);
    } else {
        break;
    }
}

let count: number = 0;
intervals = merge(intervals);
for (const interval of intervals) {
    count += interval[1] - interval[0] + 1;
}

console.log(count);
