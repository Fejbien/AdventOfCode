const text = await Bun.file('input.txt').text();

function parse(input: string): ((x: number) => number)[] {
    return input
        .trim()
        .split(' ')
        .filter(Boolean)
        .map((token) => {
            const inner = token.slice(1, -1);

            if (inner === 'bksp' || inner === '<<') {
                return (x: number) => Math.trunc(x / 10);
            }
            if (inner === 'oct' || inner === 'Oct') {
                return (x: number) => Number(x.toString(8));
            }
            if (inner.includes('->')) {
                const [from, to] = inner.split('->');
                return (x: number) => Number(String(x).replaceAll(from, to));
            }
            if (inner.includes('=>')) {
                const [from, to] = inner.split('=>');
                return (x: number) => Number(String(x).replaceAll(from, to));
            }
            if (inner.startsWith('*')) {
                const factor = Number(inner.slice(1));
                return (x: number) => x * factor;
            }
            if (inner.startsWith('/')) {
                const divisor = Number(inner.slice(1));
                return (x: number) => Math.trunc(x / divisor);
            }
            if (inner.length > 0 && !Number.isNaN(Number(inner))) {
                return (x: number) => Number(`${x}${inner}`);
            }

            throw new Error();
        });
}

function reachableSum(input: string): number {
    const buttons = parse(input);
    const reachable = new Set<number>([0]);
    let front = new Set<number>([0]);

    while (front.size > 0) {
        const nextFront = new Set<number>();

        for (const val of front) {
            for (const fn of buttons) {
                const rawNext = fn(val);
                const nextVal =
                    rawNext > 9999 || rawNext < 0 || !Number.isFinite(rawNext)
                        ? val
                        : rawNext;

                if (!reachable.has(nextVal)) {
                    reachable.add(nextVal);
                    nextFront.add(nextVal);
                }
            }
        }

        front = nextFront;
    }

    let sum = 0;
    for (const val of reachable) {
        sum += val;
    }
    return sum;
}

const sum = reachableSum(text);
console.log(sum);
