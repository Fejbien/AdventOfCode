const text = await Bun.file('input.txt').text();

const graph = new Map<string, string[]>();
const link = (a: string, b: string) => {
    graph.set(a, [...(graph.get(a) ?? []), b]);
    graph.set(b, [...(graph.get(b) ?? []), a]);
};

for (const line of text.trim().split('\n')) {
    const [id, rest] = line.split('-');
    for (const neighbor of rest.split(',')) link(id, neighbor);
}

function maxDistance(start: string): number {
    const dist = new Map([[start, 0]]);
    const queue = [start];
    let max = 0;

    for (const curr of queue) {
        const d = dist.get(curr)!;
        for (const next of graph.get(curr)!) {
            if (!dist.has(next)) {
                dist.set(next, d + 1);
                max = Math.max(max, d + 1);
                queue.push(next);
            }
        }
    }
    return max;
}

let center = '';
let best = Number.MAX_SAFE_INTEGER;

for (const id of graph.keys()) {
    const score = maxDistance(id);
    if (score < best) {
        best = score;
        center = id;
    }
}

console.log(center);
