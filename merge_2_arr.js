//1. Using Two Pointers
function fun(a1, a2) {
    let i = 0, j = 0, res = [];

    while (i < a1.length && j < a2.length) {
        if (a1[i] < a2[j]) {
            res.push(a1[i]);
            i++;
        } else {
            res.push(a2[j]);
            j++;
        }
    }

    // If any elements remain in a1 or a2, add them to the res
    while (i < a1.length) {
        res.push(a1[i]);
        i++;
    }

    while (j < a2.length) {
        res.push(a2[j]);
        j++;
    }

    return res;
}

const a1 = [1, 3, 5, 7];
const a2 = [2, 4, 6, 8];

console.log(fun(a1, a2));
//let res =  a1.concat(a2).sort((a, b) => a - b);

let res = [];

while (a1.length || a2.length) {
    if (!a1.length) {
        res.push(a2.shift());
    } else if (!a2.length) {
        res.push(a1.shift());
    } else if (a1[0] < a2[0]) {
        res.push(a1.shift());
    } else {
        res.push(a2.shift());
    }
}
console.log(res);

//Using reduce() (Functional and Efficient Approach)
function fun(a1, a2) {
    return a1.reduce((acc, val) => {
        while (a2.length && a2[0] <= val) {
            acc.push(a2.shift());
        }
        acc.push(val);
        return acc;
    }, [...a2]);
}

// const a1 = [1, 3, 5, 7];
// const a2 = [2, 4, 6, 8];

console.log(fun(a1, a2));