const text = await Bun.file('input.txt').text();

const lines: string[] = [text.split('\n').join('')];

const calc = (line: string, end: number): boolean => {
    let mask: string = '?'.repeat(line.length);
    for (let i: number = 0; i < line.length; i++) {
        if (line[i] === '?') continue;
        const index = i % end;
        if (mask[index] !== '?' && mask[index] !== line[i]) return false;
        mask = mask.substring(0, index) + line[i] + mask.substring(index + 1);
    }

    return true;
};

const checkLine = (line: string): number => {
    for (let i: number = 1; i < line.length; i++) {
        if (calc(line, i)) return i;
    }

    return line.length;
};

let sum: number = 0;
for (const line of lines) {
    sum += checkLine(line);
}

console.log(sum);
