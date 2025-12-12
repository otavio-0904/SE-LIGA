let valores = [12, 7, 25, 6, 18];
let maior = valores[0];

for (let i = 1; i < valores.length; i++) {
  if (valores[i] > maior) {
    maior = valores[i];
  }
}

console.log("Maior número:", maior);
