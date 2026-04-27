// Step 1: Utility function to generate sales data
const generateSalesData = (size) => {
  return Array.from({ length: size }, () => ({
    unitPrice: parseFloat((Math.random() * 100).toFixed(2)), // Random price between 0-100
    quantitySold: Math.floor(Math.random() * 1000), // Random quantity between 0-1000
    cost: parseFloat((Math.random() * 50).toFixed(2)) // Random cost between 0-50
  }));
};

// Generate two datasets
const salesData1 = generateSalesData(5000);
const salesData2 = generateSalesData(5000);

// Step 2: Combine multiple datasets using spread syntax
const combinedSalesData = [...salesData1, ...salesData2];

// Step 3: Create the Math Utility Module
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

// Step 4: Analyze the Data with MathModule
// Extract unit prices for analysis
const prices = combinedSalesData.map(item => item.unitPrice);

// Extract quantities sold to calculate total revenue
const totalRevenue = combinedSalesData.reduce((total, item) => total + (item.unitPrice * item.quantitySold), 0);

// Use MathModule functions
const maxPrice = MathModule.findMax(prices);
const minPrice = MathModule.findMin(prices);
const averagePrice = MathModule.average(prices);

// Display results
console.log("Combined Sales Data (Sample):", combinedSalesData.slice(0, 5)); // Display a sample of data
console.log("Total Revenue:", totalRevenue);
console.log("Maximum Price:", maxPrice);
console.log("Minimum Price:", minPrice);
console.log("Average Price:", averagePrice);