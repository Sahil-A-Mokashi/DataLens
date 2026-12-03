const evaluateFormula = (formula, record) => {
  if (typeof formula !== "string" || !formula.trim()) {
    throw new Error("A formula is required");
  }

  const tokens =
    formula.match(
      /[A-Za-z_$][A-Za-z0-9_$]*|\d+(?:\.\d+)?|[()+*/-]/g
    ) || [];

  if (
    tokens.join("").replace(/\s/g, "") !==
    formula.replace(/\s/g, "")
  ) {
    throw new Error(
      "Formula contains unsupported characters"
    );
  }

  let position = 0;

  const parseExpression = () => {
    let value = parseTerm();

    while (
      tokens[position] === "+" ||
      tokens[position] === "-"
    ) {
      const operator = tokens[position++];
      const right = parseTerm();

      value =
        operator === "+"
          ? value + right
          : value - right;
    }

    return value;
  };

  const parseTerm = () => {
    let value = parseFactor();

    while (
      tokens[position] === "*" ||
      tokens[position] === "/"
    ) {
      const operator = tokens[position++];
      const right = parseFactor();

      if (operator === "/" && right === 0) {
        throw new Error("Division by zero in formula");
      }

      value =
        operator === "*"
          ? value * right
          : value / right;
    }

    return value;
  };

  const parseFactor = () => {
    const token = tokens[position++];

    if (token === undefined) {
      throw new Error("Incomplete formula");
    }

    if (token === "(") {
      const value = parseExpression();

      if (tokens[position++] !== ")") {
        throw new Error(
          "Unmatched parentheses in formula"
        );
      }

      return value;
    }

    if (token === "-") return -parseFactor();
    if (token === "+") return parseFactor();

    if (/^\d+(?:\.\d+)?$/.test(token)) {
      return Number(token);
    }

    if (
      !Object.prototype.hasOwnProperty.call(
        record,
        token
      )
    ) {
      throw new Error(
        `Unknown column in formula: ${token}`
      );
    }

    const value = Number(record[token]);

    if (!Number.isFinite(value)) {
      throw new Error(
        `Column "${token}" contains a non-numeric value`
      );
    }

    return value;
  };

  const result = parseExpression();

  if (position !== tokens.length) {
    throw new Error("Invalid formula syntax");
  }

  if (!Number.isFinite(result)) {
    throw new Error("Formula produced an invalid number");
  }

  return result;
};

module.exports = { evaluateFormula };
