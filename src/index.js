const MORSE_TABLE = {
  '.-': 'a',
  '-...': 'b',
  '-.-.': 'c',
  '-..': 'd',
  '.': 'e',
  '..-.': 'f',
  '--.': 'g',
  '....': 'h',
  '..': 'i',
  '.---': 'j',
  '-.-': 'k',
  '.-..': 'l',
  '--': 'm',
  '-.': 'n',
  '---': 'o',
  '.--.': 'p',
  '--.-': 'q',
  '.-.': 'r',
  '...': 's',
  '-': 't',
  '..-': 'u',
  '...-': 'v',
  '.--': 'w',
  '-..-': 'x',
  '-.--': 'y',
  '--..': 'z',
  '.----': '1',
  '..---': '2',
  '...--': '3',
  '....-': '4',
  '.....': '5',
  '-....': '6',
  '--...': '7',
  '---..': '8',
  '----.': '9',
  '-----': '0',
};

module.exports = function decode(expr) {
  const words = expr.split('**********');

  const decoded = words.map((word) => {
    if (!word) return '';

    const letters = [];

    for (let i = 0; i < word.length; i += 10) {
      const block = word.slice(i, i + 10);

      let str = '';

      for (let j = 0; j < 10; j += 2) {
        const pair = block.slice(j, j + 2);
        if (pair === '10') str += '.';
        else if (pair === '11') str += '-';
      }

      const decodedLetter = MORSE_TABLE[str];
      letters.push(decodedLetter);
    }

    return letters.join('');
  });

  return decoded.join(' ');
};
