
//Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}


const getPostTitle = id => {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(response => response.json())
            .then(data => resolve(data.title))
            .catch(reject);
    });

}

getPostTitle(1)
    .then(data => console.log(data))
    .catch(error => console.error("An error occurred:", error));

getPostTitle(2)
    .then(data => console.log(data))
    .catch(error => console.error("An error occurred:", error));

//bonus


const getPostUser = id => {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(response => response.json())
            .then(data => {
                getUser(data.userId)
                    .then(userData => {
                        data.user = userData;
                        resolve(data)
                    })
                    .catch(reject);
            })
            .catch(reject);
    });

}

getPostUser(1)
    .then(data => console.log(data))
    .catch(error => console.error("An error occurred:", error));


const getUser = userId => {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/users/${userId}`)
            .then(response => response.json())
            .then(data => resolve(data))
            .catch(reject);
    });
}