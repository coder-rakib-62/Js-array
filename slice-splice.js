// slice method:

// const nums = [1, 2, 3, 4, 5];
// const result = nums.slice(1, 3);
// console.log(result)

// const myNumber = [10, 30, 50, 90, 75, 55];
// const result = myNumber.slice(1, 4);
// console.log(result);

// const numbers = [1, 2, 3, 4, 5, 6];
// const slice = numbers.slice(2, 4);
// console.log(slice);

// splice method:

const myNumber = [10, 30, 50, 90, 75, 55];
const parts = myNumber.splice(2, 2, 85);
console.log(parts);
console.log(myNumber);
