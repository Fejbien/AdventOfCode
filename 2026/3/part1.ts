const text = await Bun.file('inputTest.txt').text();

const set: Set<string> = new Set();
const textArr = text.split('\n');
const check = (x: number, y: number, size: number): boolean =>
    textArr[x][y] === '#' &&
    textArr[x + size][y] === '#' &&
    textArr[x][y + size] === '#' &&
    textArr[x + size][y + size] === '#';

for (let size: number = 1; size < textArr[0].length; size++) {
    for (let x: number = 0; x < textArr[0].length; x++) {
        for (let y: number = 0; y < textArr.length; y++) {
            if (x + size >= textArr[0].length || y + size >= textArr.length)
                continue;
            if (check(x, y, size)) {
                set.add(`${x}${y}${size}`);
            }
        }
    }
}

console.log(set.size);
