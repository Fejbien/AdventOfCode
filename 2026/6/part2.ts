const text = await Bun.file('input.txt').text();

type Point = { x: number; y: number };

const graph = new Map<string, string[]>();
const link = (a: string, b: string) => {
    graph.set(a, [...(graph.get(a) ?? []), b]);
    graph.set(b, [...(graph.get(b) ?? []), a]);
};

for (const rawLine of text.split('\n')) {
    const line = rawLine.trim();
    if (!line) continue;
    const [id, rest] = line.split('-');
    for (const neighbor of rest.split(',')) {
        link(id.trim(), neighbor.trim());
    }
}

const dirs: Point[] = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
];

const coords = new Map<string, Point>([['1', { x: 0, y: 0 }]]);
const occupied = new Set(['0,0']);
const queue = ['1'];

const firstNeighbor = graph.get('1')![0];
coords.set(firstNeighbor, { x: 1, y: 0 });
occupied.add('1,0');
queue.push(firstNeighbor);

for (const current of queue) {
    const currentPos = coords.get(current)!;

    for (const next of graph.get(current)!) {
        if (coords.has(next)) continue;

        const placedNeighbors = graph
            .get(next)!
            .map((id) => coords.get(id))
            .filter((p): p is Point => p !== undefined);

        const slot = dirs
            .map((d) => ({ x: currentPos.x + d.x, y: currentPos.y + d.y }))
            .find((candidate) => {
                const key = `${candidate.x},${candidate.y}`;
                if (occupied.has(key)) return false;
                return placedNeighbors.every(
                    (p) =>
                        Math.abs(p.x - candidate.x) +
                            Math.abs(p.y - candidate.y) ===
                        1
                );
            })!;

        coords.set(next, slot);
        occupied.add(`${slot.x},${slot.y}`);
        queue.push(next);
    }
}

const transforms: Array<(p: Point) => Point> = [
    (p) => ({ x: p.x, y: p.y }),
    (p) => ({ x: -p.y, y: p.x }),
    (p) => ({ x: -p.x, y: -p.y }),
    (p) => ({ x: p.y, y: -p.x }),
    (p) => ({ x: p.x, y: -p.y }),
    (p) => ({ x: -p.x, y: p.y }),
    (p) => ({ x: p.y, y: p.x }),
    (p) => ({ x: -p.y, y: -p.x }),
];

const anchors: Array<[string, Point]> = [
    ['1', { x: 47, y: 30 }],
    ['2', { x: 29, y: 59 }],
    ['3', { x: 56, y: 35 }],
];

for (const transform of transforms) {
    const p1 = transform(coords.get('1')!);
    const offsetX = anchors[0][1].x - p1.x;
    const offsetY = anchors[0][1].y - p1.y;

    const matchesAll = anchors.every(([id, target]) => {
        const p = transform(coords.get(id)!);
        return p.x + offsetX === target.x && p.y + offsetY === target.y;
    });

    if (matchesAll) {
        const target = transform(coords.get('2026')!);
        console.log(`${target.x + offsetX},${target.y + offsetY}`);
        break;
    }
}
