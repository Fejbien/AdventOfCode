const text = await Bun.file('input.txt').text();

interface Vector {
    x: number;
    y: number;
}

function tryRectangle(v1: Vector, v2: Vector): number {
    const px: number = Math.abs(v2.x - v1.x) + 1;
    const py: number = Math.abs(v2.y - v1.y) + 1;
    return px * py;
}

const vectorArray: Vector[] = [];
for (const line of text.split('\n')) {
    const numbers: number[] = line.split(',').map(Number);
    vectorArray.push({ x: numbers[0], y: numbers[1] });
}

let max: number = 0;
for (let i: number = 0; i < vectorArray.length; i++) {
    for (let j: number = 0; j < vectorArray.length; j++) {
        if (i === j) continue;
        const curr: number = tryRectangle(vectorArray[i], vectorArray[j]);
        if (curr > max) max = curr;
    }
}

console.log(max);
