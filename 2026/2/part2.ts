const text = await Bun.file('input.txt').text();

let distance: number = 0;
let map: Map<string, number> = new Map();

for (let i: number = 0; i < text.length; i++) {
    map.set(text[i], (map.get(text[i]) || 0) + 1);
}

let prev: number = 0;
for (let [i, c] of 'rvbgyo'.split('').entries()) {
    if ((map.get(c) || 0) <= 0) continue;

    distance += prev - i + (map.get(c) || 0) * 6;
    prev = i;
}

console.log(distance);
