//Palidroma
//Chiedere all’utente di inserire una parola
//Creare una funzione per capire se la parola inserita è palindroma (NON usare split, reverse e join)

//tramite promp richiede la parola
const myWord = prompt("inserisci una parola");
//chiedere alla funzione di prendere la parola data e controllare se è palindroma
function palWord(parola) {
    let reversedWord = "";
    for (let i = parola.length - 1; i >= 0; i--) {
        reversedWord = reversedWord + parola[i];
    }
    if (parola === reversedWord) {
        console.log("é palindroma")
    } else {
        console.log("non è palindroma")
    }
}

palWord(myWord)










//Pari e Dispari
//L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
//Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
//Sommiamo i due numeri
//Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
//Dichiariamo chi ha vinto.

//Consigli del giorno
//Scriviamo sempre in italiano i passaggi che vogliamo fare,
//Scriviamo sempre solo un pezzetto di codice alla volta, se funziona allora andiamo avanti.,

//Domande da  farsi quando si crea una funzione:
//Come dovrebbe chiamarsi?,
//Ho bisogno di parametri?,
//Devo restituire un valore?,
//Se sì, di che tipo?