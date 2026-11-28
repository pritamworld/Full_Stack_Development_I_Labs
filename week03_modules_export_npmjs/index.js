exports.name = "comp3123-patel-examples";
exports.version = "1.0.0";
exports.description = "An example package for demonstration purposes.";
exports.author = "Dr. Pritesh Patel";

exports.getInfo = function() {
    return `${exports.name} v${exports.version} by ${exports.author}: ${exports.description}`;
}

exports.add = (a, b) => {
  return a + b;
}

exports.subtract = (a, b) => {
  return a - b;
}

exports.multiply = (a, b) => {
  return a * b;
}

exports.divide = (a, b) => {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

exports.square = (a) => {
  return a * a;
}

exports.cube = function(a) {
    return a * a * a;
}

exports.factorial = function(n) {
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers.");
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}