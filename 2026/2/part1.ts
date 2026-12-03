const text = await Bun.file('input.txt').text();

let distance: number = 0;
let arr: string = 'roygbv';
let curr: number = 0;

for (let i: number = 0; i < text.length; i++) {
    let temp: number = 0;
    for (let j: number = curr; j < curr + arr.length; j++) {
        if (arr[j % arr.length] === text[i]) break;
        temp++;
    }
    curr = (curr + temp) % arr.length;

    if (temp == 0) temp = 6;
    distance += temp;
}

console.log(distance);
