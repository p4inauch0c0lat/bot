const operators = {
  '+': { precedence: 1, assoc: 'L' },
  '-': { precedence: 1, assoc: 'L' },
  '*': { precedence: 2, assoc: 'L' },
  '/': { precedence: 2, assoc: 'L' },
  '%': { precedence: 2, assoc: 'L' },
};

function tokenize(expression) {
  const tokens = [];
  let numberBuffer = '';
  for (const char of expression.replace(/\s+/g, '')) {
    if (/[0-9.]/.test(char)) {
      numberBuffer += char;
      continue;
    }
    if (numberBuffer) {
      tokens.push(numberBuffer);
      numberBuffer = '';
    }
    tokens.push(char);
  }
  if (numberBuffer) tokens.push(numberBuffer);
  return tokens;
}

function toRpn(tokens) {
  const output = [];
  const stack = [];
  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      output.push(token);
      continue;
    }
    if (token in operators) {
      const o1 = operators[token];
      while (stack.length) {
        const o2 = operators[stack[stack.length - 1]];
        if (!o2) break;
        if ((o1.assoc === 'L' && o1.precedence <= o2.precedence) || (o1.assoc === 'R' && o1.precedence < o2.precedence)) {
          output.push(stack.pop());
        } else {
          break;
        }
      }
      stack.push(token);
      continue;
    }
    if (token === '(') {
      stack.push(token);
      continue;
    }
    if (token === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop());
      }
      stack.pop();
    }
  }
  while (stack.length) output.push(stack.pop());
  return output;
}

function evalRpn(rpn) {
  const stack = [];
  for (const token of rpn) {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
      continue;
    }
    const b = stack.pop();
    const a = stack.pop();
    switch (token) {
      case '+':
        stack.push(a + b);
        break;
      case '-':
        stack.push(a - b);
        break;
      case '*':
        stack.push(a * b);
        break;
      case '/':
        stack.push(a / b);
        break;
      case '%':
        stack.push(a % b);
        break;
      default:
        throw new Error('Invalid operator');
    }
  }
  return stack.pop();
}

export default {
  name: 'calc',
  description: 'Calcule une expression.',
  category: 'Utilitaire',
  async execute({ message, args }) {
    const expression = args.join(' ');
    if (!expression) {
      await message.reply('Expression manquante.');
      return;
    }
    try {
      const tokens = tokenize(expression);
      const rpn = toRpn(tokens);
      const result = evalRpn(rpn);
      await message.reply(`Résultat: ${result}`);
    } catch (error) {
      await message.reply('Expression invalide.');
    }
  },
};
