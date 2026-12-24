const expression = document.querySelector("#expression");
const result = document.querySelector("output");
let formula = "";
let finished = false;

// Đọc biểu thức theo thứ tự ưu tiên: ngoặc, phần trăm, nhân chia, cộng trừ.
function calculate(text) {
  let pos = 0;

  function factor() {
    let value;
    if (text[pos] === "-") {
      pos++;
      return -factor();
    }
    if (text[pos] === "(") {
      pos++;
      value = sum();
      if (text[pos] !== ")") throw Error("Thiếu dấu )");
      pos++;
    } else {
      const number = text.slice(pos).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
      if (!number) throw Error("Thiếu số");
      value = Number(number[0]);
      pos += number[0].length;
    }
    if (text[pos] === "%") {
      value /= 100;
      pos++;
    }
    return value;
  }

  function product() {
    let value = factor();
    while (text[pos] === "*" || text[pos] === "/") {
      const op = text[pos++];
      const next = factor();
      if (op === "/" && next === 0) throw Error("Chia cho 0");
      value = op === "*" ? value * next : value / next;
    }
    return value;
  }

  function sum() {
    let value = product();
    while (text[pos] === "+" || text[pos] === "-") {
      const op = text[pos++];
      const next = product();
      value = op === "+" ? value + next : value - next;
    }
    return value;
  }

  const value = sum();
  if (pos !== text.length || !Number.isFinite(value)) throw Error("Lỗi");
  return Number(value.toPrecision(14));
}

function press(key) {
  if (key === "C") {
    formula = "";
    result.textContent = "0";
    finished = false;
  } else if (key === "=") {
    if (!formula || finished) return;
    try {
      result.textContent = calculate(formula);
    } catch (error) {
      result.textContent = error.message;
    }
    finished = true;
    result.scrollLeft = result.scrollWidth;
    return;
  } else {
    if (finished) {
      const previous = Number(result.textContent);
      formula = Number.isFinite(previous) && "+-*/%".includes(key) ? String(previous) : "";
      result.textContent = "0";
      finished = false;
    }
    if (key === "Backspace") {
      formula = formula.slice(0, -1);
    } else {
      const balance = formula.split("(").length - formula.split(")").length;
      const hasValue = /[\d)%]$/.test(formula);
      if (key === "( )") key = balance > 0 && hasValue ? ")" : "(";
      if (key === ")" && (!hasValue || balance <= 0)) return;
      if (key === "%" && !/[\d)]$/.test(formula)) return;
      if (key === "." && /\.\d*$/.test(formula)) return;
      if ((key === "(" && hasValue) || (/[\d.]/.test(key) && /[)%]$/.test(formula))) {
        formula += "*";
      }
      if (key === "." && !/\d$/.test(formula)) formula += "0";
      formula += key;
    }
  }
  expression.textContent = formula.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−");
  expression.scrollLeft = expression.scrollWidth;
}

document.querySelector(".keys").addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  const key = event.target.textContent;
  press({ "×": "*", "÷": "/", "−": "-" }[key] || key);
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  const key = { Enter: "=", Escape: "C", c: "C" }[event.key] || event.key;
  if (/^[\d()+*/%.=C-]$/.test(key) || key === "Backspace") {
    event.preventDefault();
    press(key);
  }
});
