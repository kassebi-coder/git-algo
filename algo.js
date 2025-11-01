const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Entrez une phrase qui se termine par un point: ", function(phrase) {
  let charCount = 0;
  let wordCount = 0;
  let vowelCount = 0;
  let inWord = false;
  const vowels = ['a', 'e', 'i', 'o', 'u', 'y', 'A', 'E', 'I', 'O', 'U', 'Y'];

  for (let i = 0; i < phrase.length; i++) {
    const char = phrase[i];
    charCount++;

    if (vowels.includes(char)) {
      vowelCount++;
    }

    if (char !== ' ' && char !== '.') {
      if (!inWord) {
        wordCount++;
        inWord = true;
      }
    } else {
      inWord = false;
    }

    if (char === '.') {
      break;
    }
  }

  console.log(`📏 Longueur de la phrase : ${charCount}`);
  console.log(`📝 Nombre de mots : ${wordCount}`);
  console.log(`🔤 Nombre de voyelles : ${vowelCount}`);

  rl.close();
});