const text = (await Bun.file('input.txt').text()).trim();

const grid = text.split('\n');
const rows = grid.length;
const cols = grid[0].length;

const trees: [number, number][] = [];
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (grid[r][c] === '#') {
            trees.push([r, c]);
        }
    }
}

const isTree = (r: number, c: number): boolean =>
    r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === '#';

let count = 0;
for (let i = 0; i < trees.length; i++) {
    const [r1, c1] = trees[i];
    for (let j = 0; j < trees.length; j++) {
        if (i === j) continue;
        const [r2, c2] = trees[j];

        const dr = r2 - r1;
        const dc = c2 - c1;

        const r3 = r2 - dc;
        const c3 = c2 + dr;
        const r4 = r1 - dc;
        const c4 = c1 + dr;

        if (isTree(r3, c3) && isTree(r4, c4)) {
            count++;
        }
    }
}

console.log(count / 4);
