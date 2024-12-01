const lesUtilisateurs = [];
const lesPrix = [];

const blocs = document.querySelectorAll(".bloc");
const h2 = document.querySelectorAll("h2");
const btn = document.querySelectorAll(".bottom");
const users = document.querySelectorAll("#users");
const prizes = document.querySelectorAll("#prizes");
const imag = document.querySelectorAll(".img"); // Sélectionner tous les éléments avec la classe "bloc"

const addUser = () => {
    const newDiv = document.createElement("div");
    newDiv.className = "users";

    newDiv.textContent = " ";
    newDiv.onclick = () => createOrUpdateUser(newDiv);

    const usersDiv = document.getElementById("users");
    const addButton = usersDiv.querySelector(".bloc");

    usersDiv.insertBefore(newDiv, addButton);

    lesUtilisateurs.push("");
    console.log("Liste des utilisateurs :", lesUtilisateurs);
};

const createOrUpdateUser = (newDiv) => {
    if (!newDiv.querySelector("input")) {
        const currentIndex = Array.from(newDiv.parentNode.children).indexOf(newDiv);

        const pseudo = document.createElement("input");
        pseudo.placeholder = "Entrez la personne";
        pseudo.value = lesUtilisateurs[currentIndex];

        newDiv.textContent = "";
        newDiv.appendChild(pseudo);
        pseudo.focus();

        pseudo.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                const newPseudo = pseudo.value.trim();

                if (newPseudo) {
                    lesUtilisateurs[currentIndex] = newPseudo;
                    newDiv.textContent = newPseudo;
                    console.log("Liste des utilisateurs mise à jour :", lesUtilisateurs);
                } else {
                    newDiv.textContent = " ";
                }
            }
        });
    }
};

const addPrizes = () => {
    const newDiv = document.createElement("div");
    newDiv.className = "users";

    newDiv.textContent = " ";
    newDiv.onclick = () => createOrUpdatePrize(newDiv);

    const prizesDiv = document.getElementById("prizes");
    const addButton = prizesDiv.querySelector(".bloc");

    prizesDiv.insertBefore(newDiv, addButton);

    lesPrix.push("");
    console.log("Liste des prix :", lesPrix);
};

const createOrUpdatePrize = (newDiv) => {
    if (!newDiv.querySelector("input")) {
        const currentIndex = Array.from(newDiv.parentNode.children).indexOf(newDiv);

        const prize = document.createElement("input");
        prize.placeholder = "Entrez un prix";
        prize.value = lesPrix[currentIndex];

        newDiv.textContent = "";
        newDiv.appendChild(prize);
        prize.focus();

        prize.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                const newPrize = prize.value.trim();

                if (newPrize) {
                    lesPrix[currentIndex] = newPrize;
                    newDiv.textContent = newPrize;
                    console.log("Liste des prix mise à jour :", lesPrix);
                } else {
                    newDiv.textContent = " ";
                }
            }
        });
    }
};

let associations = []; // Stocker les associations globalement

const assignUsersToPrizes = () => {
    if (lesUtilisateurs.length === 0 || lesPrix.length === 0) {
        console.log("Il n'y a pas d'utilisateurs ou de prix !");
        return;
    }

    if (lesPrix.length < lesUtilisateurs.length) {
        console.log("Pas assez de prix pour tous les utilisateurs !");
        return;
    }

    const usersCopy = [...lesUtilisateurs];
    const prizesCopy = [...lesPrix];
    associations = []; // Réinitialiser les associations

    // Mélanger les utilisateurs et les prix
    const shuffledUsers = [...usersCopy].sort(() => Math.random() - 0.5);
    const shuffledPrizes = [...prizesCopy].sort(() => Math.random() - 0.5);

    // Associer chaque utilisateur à un autre utilisateur (autrePersonne) et un prix
    let selfPicked = true;
    while (selfPicked) {
        selfPicked = false;
        associations = []; // Réinitialiser les associations pour cette itération

        // Mélanger les utilisateurs pour éviter qu'ils se piquent eux-mêmes
        const rotatedUsers = [...shuffledUsers.slice(1), shuffledUsers[0]]; // Décaler les utilisateurs pour éviter qu'ils se piquent eux-mêmes

        shuffledUsers.forEach((currentUser, index) => {
            const otherUser = rotatedUsers[index]; // La personne à qui l'utilisateur doit offrir un cadeau
            const prize = shuffledPrizes[index]; // Prix pour cet utilisateur

            // Vérifier qu'un utilisateur ne se pioche pas lui-même
            if (currentUser === otherUser) {
                selfPicked = true;
            } else {
                associations.push({
                    utilisateur: currentUser,
                    autrePersonne: otherUser,
                    prix: prize,
                });
            }
        });

        // Si quelqu'un se pioche, mélanger à nouveau
        if (selfPicked) {
            shuffledUsers.sort(() => Math.random() - 0.5);
            shuffledPrizes.sort(() => Math.random() - 0.5);
        }
    }

    console.log("Associations générées :", associations);

    // Démarrer l'affichage avec un délai et dans un ordre aléatoire
    displayAssociationsWithDelay();
};

const displayAssociationsWithDelay = () => {
    const displayArea = document.querySelector(".text"); // Zone d'affichage
    let index = 0;

    // Mélanger les associations pour l'affichage
    const shuffledAssociations = [...associations].sort(() => Math.random() - 0.5); // Mélanger les associations

    // Fonction pour afficher les associations avec un délai
    const displayNext = () => {
        // Si toutes les associations sont affichées
        if (index >= shuffledAssociations.length) {
            imag.forEach((imag) => {
                imag.style.display = "none"; // Cache chaque bloc
            });
            displayArea.innerHTML = "<h1>C'est terminé 🎄🎅</h1>";
            return;
        }

        // Afficher d'abord le nom de la personne concernée pendant 5 secondes
        const currentAssociation = shuffledAssociations[index];
        displayArea.innerHTML = ` 
            <h2>
                Le prochain tirage est pour ${currentAssociation.utilisateur},<br>
                préparez-vous !
            </h2>
        `;

        // Attendre 5 secondes avant d'afficher l'association complète
        setTimeout(() => {
            // Afficher l'association complète après 5 secondes
            displayArea.innerHTML = ` 
                <h2>
                    Bonjour ${currentAssociation.utilisateur},<br>
                    tu dois acheter un cadeau pour ${currentAssociation.autrePersonne}<br>
                    d'une valeur de ${currentAssociation.prix}.
                </h2>
            `;

            index++; // Passer à la suivante

            // Appeler cette fonction à nouveau après 10 secondes
            setTimeout(displayNext, 10000); // Attendre encore 10 secondes avant de passer à l'association suivante
        }, 10000); // 5 secondes avant d'afficher l'association complète
    };

    // Démarrer l'affichage
    displayNext();
};


// Générer des flocons de neige
function generateSnowflakes() {
    const snowContainer = document.querySelector('body');
    const numberOfSnowflakes = 100; // Le nombre de flocons

    for (let i = 0; i < numberOfSnowflakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.style.left = `${Math.random() * 100}vw`; // Positionnement aléatoire en largeur
        snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`; // Durée d'animation entre 5 et 10 secondes
        snowflake.style.animationDelay = `${Math.random() * 5}s`; // Retard aléatoire
        snowContainer.appendChild(snowflake);
    }
}

generateSnowflakes(); // Appeler la fonction pour générer les flocons


function startDraw(){
    blocs.forEach((bloc) => {
        bloc.style.display = "none"; // Cache chaque bloc
    });
    h2.forEach((h2) => {
        h2.style.display = "none"; // Cache chaque bloc
    });
    btn.forEach((btn) => {
        btn.style.display = "none"; // Cache chaque bloc
    });
    users.forEach((users) => {
        users.style.display = "none"; // Cache chaque bloc
    });
    prizes.forEach((prizes) => {
        prizes.style.display = "none"; // Cache chaque bloc
    });

    

    imag.forEach((imag) => {
        imag.classList.add("centered");
        const img = document.createElement("img"); // Créer une balise <img>
        img.src = "./red.png"; // URL de l'image
        img.style.width = "500px"; // Dimensions de l'image
        img.style.height = "500px";
        img.classList.add("gift")
        imag.appendChild(img); // Ajouter l'image comme enfant du bloc
    });
}
