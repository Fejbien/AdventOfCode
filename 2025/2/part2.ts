const text = await Bun.file("input.txt").text();

let sum: number = 0;

function isSequence(num: number): boolean {
    const str = String(num);
    const length = str.length;
    for (let i: number = 1; i < length / 2 + 1; i++) {
        const multi: number = Math.floor(length / i);
        if (multi === 1) continue;
        if (str.slice(0, i).repeat(multi) === str) return true;
    }

    return false;
}

for (const raw of text.trim().split(",")) {
    const [left, right] = raw.split("-").map(Number);
    for (let i = left; i <= right; i++) {
        if (isSequence(i)) sum += i;
    }
}

console.log(sum);
