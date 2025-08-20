
//Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}


// const getPostTitle = id => {
//     return new Promise((resolve, reject) => {
//         fetch(`https://dummyjson.com/posts/${id}`)
//             .then(response => response.json())
//             .then(data => resolve(data.title))
//             .catch(reject);
//     });

// }

// getPostTitle(1)
//     .then(data => console.log(data))
//     .catch(error => console.error("An error occurred:", error));

// getPostTitle(2)
//     .then(data => console.log(data))
//     .catch(error => console.error("An error occurred:", error));

// //bonus


// const getPostUser = id => {
//     return new Promise((resolve, reject) => {
//         fetch(`https://dummyjson.com/posts/${id}`)
//             .then(response => response.json())
//             .then(data => {
//                 getUser(data.userId)
//                     .then(userData => {
//                         data.user = userData;
//                         resolve(data)
//                     })
//                     .catch(reject);
//             })
//             .catch(reject);
//     });

// }

// getPostUser(1)
//     .then(data => console.log(data))
//     .catch(error => console.error("An error occurred:", error));


// const getUser = userId => {
//     return new Promise((resolve, reject) => {
//         fetch(`https://dummyjson.com/users/${userId}`)
//             .then(response => response.json())
//             .then(data => resolve(data))
//             .catch(reject);
//     });
// }
//

//Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.


function lanciaDado() {
    return new Promise((resolve, reject) => {
        console.log("sto lanciando il dado...")
        setTimeout(() => {
            const randomNumberErr = Math.random();
            if (randomNumberErr < 0.2) {
                reject("il dado si è incastrato");
            }
            else {
                const randomNumber = Math.floor(Math.random() * 6) + 1;
                resolve(randomNumber)
            }
        }, 3000);

    });
}

lanciaDado()
    .then(result => console.log("il dado ha fatto", result))
    .catch(error => console.error("Errore:", error));
