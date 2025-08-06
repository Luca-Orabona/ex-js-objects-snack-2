//🏆 Code Question 1
const hamburger = { name: "Cheese Burger", weight: 250 };
const secondBurger = hamburger;
secondBurger.name = 'Double Cheese Burger';
secondBurger.weight = 500;

console.log(hamburger.name); // 'Double Cheese Burger'
console.log(secondBurger.name ); // 'Double Cheese Burger'
//Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

//IN CONSOLE VENGONO STAMPATI 2 STRINGHE 'Double Cheese Burger' PERCHE' ANCHE SE SEMBRA DI AVER FATTO UNA COPIA DI HAMBURGER IN 
//REALTA' NON SI E' FATTO ALTRO CHE UNA COPIA DEL RIFERIMENTO(IN QUESTO CASO OGGETTO) E NON DELL'OGGETTO STESSO  

//Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//IN MEMORIA E' STATO CREATO UN SOLO OGGETTO



//Code Question 2
const hamburger2 = { 
    name: "Cheese Burger", 
    weight: 250,
    ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
};

const secondBurger2 = {...hamburger2};
secondBurger2.ingredients[0] = "Salad";

console.log(hamburger2.ingredients[0]); // "Salad"
console.log(secondBurger2.ingredients[0]); // "Salad"

//P.S.: Ricordati che gli Array, come gli oggetti, sono dei Reference Type (Tipi di Riferimento)!
//Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

//IN CONSOLE VENGONO STAMPATI 2 STRINGHE "Salad" PERCHE' ANCHE SE SI E' FATTA UNA COPIA EFFETTIVA DELLE PROPRIETA' DELL'OGGETTO HAMBURGER2, UNA
//DI QUESTE A COME VALORE UN ARRAY CHE ANCH'ESSO SI COMPORTA COME UN OGGETTO QUINDI VIENE COPIATO SOLO IL RIFERIMENTO E NON I VALORI ALL'INTERNO DELL'ARRAY

//Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//IN MEMORIA SONO STATI CREATI 3 OGGETTI



//🏆 Code Question 3
const hamburger3 = { 
    name: "Cheese Burger", 
    weight: 250,
    maker: {
        name: "Anonymous Chef",
        restaurant: {
            name: "Hyur's Burgers",
            address: "Main Street, 123",
            isOpen: true,
        },
        age: 29
    }
};

const secondBurger3 = structuredClone(hamburger3);
const thirdBurger = structuredClone(hamburger3);
//Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//IN MEMORIA SONO STATI CREATI 9 OGGETTI


//🏆 Code Question 4
const chef = {
    name: "Chef Hyur",
    age: 29,
    makeBurger: (num = 1) => {
        console.log(`Ecco ${num} hamburger per te!`);
    },
}

const restaurant = {
    name: "Hyur's Burgers",
    address: {
        street: 'Main Street',
        number: 123,
    },
    openingDate: new Date(2025, 3, 11),
    isOpen: false,
};
//Qual è il metodo migliore per clonare l’oggetto chef, e perché?

//PER CLONARE L'OGGETTO chef IL METODO MIGLIORE E' LO SPREAD OPERATOR ... PERCHE' PERMETTE DI COPIARE LE FUNZIONI

//Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?

//PER CLONARE L'OGGETTO restaurant IL METODO MIGLIORE E' LA structuredClone() PERCHE' PERMETTE DI CLONARE OGGETTI COMPLESSI
