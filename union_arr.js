//Using Spread Operator with Set 
const a1 = [1, 2, 3];
const a2 = [3, 4, 5];

// Union of arrays
const union = [...new Set([...a1, ...a2])];
console.log(union);

a1.push(...a2);
const union1 = [...new Set(a1)];
console.log(union1);

const union2 = a1.concat(a2).filter((value, index, arr) => arr.indexOf(value) === index);
console.log(union2);

// Reduce to create union
const u = a1.concat(a2).reduce((acc, value) => {
    if (!acc.includes(value)) acc.push(value);
    return acc;
}, []);

//Lodash provides the _.union() method, which computes the union of arrays with all elements are unique. 
const u1 = _.union(a1, a2);

const union11 = _.union(a1, a2);

