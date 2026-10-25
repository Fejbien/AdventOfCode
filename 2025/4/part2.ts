const text = await Bun.file('input.txt').text();

let sum: number = 0;
let grid: string[] = text.split('\n');
const nextGrid: string[] = new Array(grid.length);

function iterate(): number {
    let count: number = 0;
    for (let x: number = 0; x < grid.length; x++) {
        nextGrid[x] = '';
        for (let y: number = 0; y < grid[0].length; y++) {
            if (grid[x][y] === '@' && checkSurrounding(x, y)) {
                count++;
                nextGrid[x] += 'x';
            } else {
                nextGrid[x] += grid[x][y];
            }
        }
    }

    return count;
}

function checkSurrounding(x: number, y: number): boolean {
    let count: number = 0;

    if (x - 1 >= 0 && y - 1 >= 0 && grid[x - 1][y - 1] === '@') count++;
    if (x - 1 >= 0 && grid[x - 1][y] === '@') count++;
    if (x - 1 >= 0 && y + 1 < grid[0].length && grid[x - 1][y + 1] === '@')
        count++;

    if (x + 1 < grid.length && y - 1 >= 0 && grid[x + 1][y - 1] === '@')
        count++;
    if (x + 1 < grid.length && grid[x + 1][y] === '@') count++;
    if (
        x + 1 < grid.length &&
        y + 1 < grid[0].length &&
        grid[x + 1][y + 1] === '@'
    )
        count++;

    if (y - 1 >= 0 && grid[x][y - 1] === '@') count++;
    if (y + 1 < grid[0].length && grid[x][y + 1] === '@') count++;

    return count < 4;
}

let oldSum = -1;
while (sum !== oldSum) {
    oldSum = sum;
    sum += iterate();
    grid = nextGrid.map((e) => e);
}

console.log(sum);
