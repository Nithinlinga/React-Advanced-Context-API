const message = "wellcome to react app";

const calculate = (num1, num2, operator) => {
  if (operator == "-") {
    return num1 - num2;
  }
  if (operator == "+") {
    return num1 + num2;
  }
};

exports.calculate = calculate;
exports.message = message;
