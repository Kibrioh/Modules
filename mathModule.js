// mathModule.js
const MathModule = (() => {
  // Find the maximum value
  const findMax = (array) => {
    if (!Array.isArray(array)) throw new Error("Input must be an array");
    return Math.max(...array); // Using spread syntax
  };

  // Find the minimum value
  const findMin = (array) => {
    if (!Array.isArray(array)) throw new Error("Input must be an array");
    return Math.min(...array); // Using spread syntax
  };

  // Calculate sum
  const sum = (array) => {
    if (!Array.isArray(array)) throw new Error("Input must be an array");
    return array.reduce((acc, value) => acc + value, 0);
  };

  // Calculate average
  const average = (array) => {
    if (!Array.isArray(array)) throw new Error("Input must be an array");
    const total = sum(array);
    return total / array.length;
  };

  return {
    findMax,
    findMin,
    sum,
    average
  };
})();