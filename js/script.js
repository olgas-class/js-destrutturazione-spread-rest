// Oggetti
//
// const key = prompt("Aggiungi una caratteristica a scelta tua");
// const value = prompt("Metti il valore di questa caratteristica");
//
// const auto = {
//   brand: "Fiat",
//   modello: "Punto",
//   anno: 2020,
//   colore: "rosso",
//   [key]: value,
// };
//
// console.log(auto);

// const name = "Pippo";
// const age = 25;
// const email = "pippo@gmail.com";
//
// const person = {
//   name,
//   age,
//   email,
//   profession: "Web dev",
// };
//
// console.log(person);

// const auto = {
//   brand: "Fiat",
//   modello: "Punto",
//   anno: 2020,
//   colore: "rosso",
// };
//
// // Stampar le proprietà dell'auto nel dom
// const autoElem = document.getElementById("auto");
// console.log(autoElem);
//
// const { brand, modello, anno, colore } = auto;
//
// autoElem.innerHTML = `
//   <h1>${brand} - ${modello}</h1>
//   <p>Anno: ${anno}</p>
//   <p>Colore: ${colore}</p>
// `;
//
// const autoArray = ["Fiat", "Punto", 2020, "rosso"];
//
// // const brand = autoArray[0];
// // const modello = autoArray[1];
// // const anno = autoArray[2];
// // const colore = autoArray[3];
//
// const [brand, modello, , colore] = autoArray;
//
// console.log(brand, modello, colore);
//
// const students = ["Pippo", "Pluto", "Paperino"];
// //
// const students2 = ["Giuseppe", "Claudio", "Martina"];
//
// // Spread operator
// const studentsCopy = ["Topolino", ...students, ...students2];
//
// console.log(students);
// console.log("copia", studentsCopy);
//
// const auto = {
//   brand: "Fiat",
//   modello: "Punto",
//   anno: 2020,
//   colore: "rosso",
// };
//
// const copyauto = { ...auto };
// copyauto["cambio"] = "manuale";
//
// console.log(copyauto);
// console.log(auto);

// Lo spread operator se utilizzato nell'argomento di una funzione si chiama rest operator

// function createElement(elementType, content, ...classes) {
//   const newElem = document.createElement(elementType);
//   newElem.innerHTML = content;
//   newElem.classList.add(...classes);
//   return newElem;
// }
//
// console.log(
//   createElement(
//     "h1",
//     "Titolo principale",
//     "text-primary",
//     "mb-4",
//     "text-decoration-underline"
//   )
// );
//
// function somma(...numbers) {
//   console.log(numbers);
// }
//
// somma(12, 6, 8, 13, 56, 76);

// function pariDispari(number) {
//   // Operatore ternario
//   return number % 2 === 0 ? "pari" : "dispari";
// }

const pariDispari = (number) => (number % 2 === 0 ? "pari" : "dispari");

console.log(pariDispari(3));
