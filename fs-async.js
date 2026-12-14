const { readFile, writeFile } = require('fs');

console.log('1. Počinjem');

readFile('./content/first.txt', 'utf8', (err, first) => {
  if (err) {
    console.log(err);
    return;
  }

  readFile('./content/second.txt', 'utf8', (err, second) => {
    if (err) {
      console.log(err);
      return;
    }

    writeFile(
      './content/result-async.txt',
      `Async rezultat: ${first}, ${second}\n`,
      (err) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log('3. Gotovo, fajl je upisan');
      }
    );
  });
});

console.log('2. Idem dalje, ne čekam');