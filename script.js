function parseValue(value) {
  value = value.trim();

  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null") return null;
  if (value === "undefined") return undefined;

  // Number check
  if (!isNaN(value) && value !== "") return Number(value);

  // String (remove quotes if present)
  if (
    (value.startsWith("'") && value.endsWith("'")) ||
    (value.startsWith('"') && value.endsWith('"'))
  ) {
    return value.slice(1, -1);
  }

  return value;
}

function calculate() {
  const val1 = parseValue(document.getElementById("value1").value);
  const val2 = parseValue(document.getElementById("value2").value);
  const operator = document.getElementById("operator").value;

  let result;
  let explanation = "";

  try {
    switch (operator) {
      case "+":
        result = val1 + val2;
        explanation = typeof val1 === "string" || typeof val2 === "string"
          ? "String concatenation happened due to type coercion."
          : "Numeric addition performed.";
        break;

      case "-":
        result = val1 - val2;
        explanation = "Subtraction converts values to numbers.";
        break;

      case "*":
        result = val1 * val2;
        explanation = "Multiplication converts values to numbers.";
        break;

      case "/":
        result = val1 / val2;
        explanation = "Division converts values to numbers.";
        break;

      case "**":
        result = val1 ** val2;
        explanation = "Exponentiation operator used.";
        break;

      case "==":
        result = val1 == val2;
        explanation = "Loose equality (type coercion allowed).";
        break;

      case "===":
        result = val1 === val2;
        explanation = "Strict equality (no type coercion).";
        break;

      case "!=":
        result = val1 != val2;
        explanation = "Loose inequality check.";
        break;

      case "!==":
        result = val1 !== val2;
        explanation = "Strict inequality check.";
        break;

      case "&&":
        result = val1 && val2;
        explanation = "Returns first falsy value or last truthy value.";
        break;

      case "||":
        result = val1 || val2;
        explanation = "Returns first truthy value.";
        break;

      default:
        result = "Invalid operator";
    }
  } catch (error) {
    result = "Error";
    explanation = "Invalid operation or input.";
  }

  document.getElementById("result").innerText = String(result);
  document.getElementById("explanation").innerText = explanation;
}