const { readFile, writeFile } = require('fs').promises;

const start = async () => {
  try {
    const first = await readFile('./content/first.txt', 'utf8');
    const second = await readFile('./content/second.txt', 'utf8');

    await writeFile(
      './content/result-await.txt',
      `Await rezultat: ${first}, ${second}\n`
    );

    console.log('3. Gotovo, fajl je upisan');
  } catch (error) {
    console.log(error);
  }
};

console.log('1. Počinjem');
start();
console.log('2. Idem dalje, ne čekam');