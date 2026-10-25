const text = await Bun.file('input.txt').text();

let sum: number = 0;
const gridNumbers: number[][] = [];
let signArr: string[] = [];

for (const line of text.split('\n')) {
    const lineSplit: string[] = line.trim().split(/\s+/);
    if (lineSplit[0] === '+' || lineSplit[0] === '*') {
        signArr = lineSplit;
    } else {
        gridNumbers.push(lineSplit.map(Number));
    }
}

for (let i: number = 0; i < gridNumbers[0].length; i++) {
    let col: number = signArr[i] === '+' ? 0 : 1;
    for (let j: number = 0; j < gridNumbers.length; j++) {
        if (signArr[i] === '+') {
            col += gridNumbers[j][i];
        } else {
            col *= gridNumbers[j][i];
        }
    }
    sum += col;
}

console.log(sum);
