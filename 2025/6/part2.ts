const text = await Bun.file('input.txt').text();

let sum: number = 0;
let grid: string[] = text.split('\n');
let currentSign: string = '+';
const signIndex: number = grid.length - 1;

let curr = 0;
for (let i: number = 0; i < grid[0].length; i++) {
    if (grid[signIndex][i] !== ' ') {
        currentSign = grid[signIndex][i];
        curr = currentSign === '+' ? 0 : 1;
    }

    let num = 0;
    for (let j: number = 0; j < signIndex; j++) {
        if (grid[j][i] === ' ') continue;
        num = num * 10 + Number(grid[j][i]);
    }
    if (num !== 0) {
        curr = currentSign === '+' ? curr + num : curr * num;
    } else {
        sum += curr;
        curr = 0;
    }
}

sum += curr;

console.log(sum);
