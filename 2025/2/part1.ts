const text = await Bun.file("input.txt").text();

let sum: number = 0;

function isSequence(num: number): boolean {
    const str = String(num);
    const length = str.length;
    if (length % 2 === 1) return false;
    if (str.slice(0, length / 2).repeat(2) === str) return true;
    return false;
}

for (const raw of text.trim().split(",")) {
    const [left, right] = raw.split("-").map(Number);
    for (let i = left; i <= right; i++) {
        if (isSequence(i)) sum += i;
    }
}

console.log(sum);
