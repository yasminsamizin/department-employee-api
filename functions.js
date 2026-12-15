const countEvens = (arr) => arr.filter(num => num % 2 === 0).length;
const removeDuplicates = (arr) => [...new Set(arr)];
module.exports = { countEvens, removeDuplicates };