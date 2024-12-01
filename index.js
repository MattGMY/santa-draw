const lesUtilisateurs = [];
const lesPrix = [];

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

const startDraw = () =>{
    let index = Math.floor(Math.random()*lesUtilisateurs.length);
    console.log(lesUtilisateurs[index])
    let indexOpp = Math.floor(Math.random()*lesUtilisateurs.length);
    while(indexOpp == index){
        indexOpp = Math.floor(Math.random()*lesUtilisateurs.length);
    }
    console.log(lesUtilisateurs[indexOpp])
    lesUtilisateurs.splice(index, 1);

    let index2 = Math.floor(Math.random()*lesPrix.length);
    console.log(lesPrix[index2])
    lesPrix.splice(index2, 1);
}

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
    const associations = [];

    // Mélanger les utilisateurs
    const shuffledUsers = [...usersCopy].sort(() => Math.random() - 0.5);

    // Décaler les utilisateurs pour éviter qu'ils soient associés à eux-mêmes
    const rotatedUsers = [...shuffledUsers.slice(1), shuffledUsers[0]];

    // Associer chaque utilisateur à une autre personne et un prix
    shuffledUsers.forEach((currentUser, index) => {
        const otherUser = rotatedUsers[index];
        const prize = prizesCopy.splice(Math.floor(Math.random() * prizesCopy.length), 1)[0];

        associations.push({
            utilisateur: currentUser,
            autrePersonne: otherUser,
            prix: prize,
        });
    });

    // Vérification du tableau associations
    console.log("Associations à envoyer : ", associations);

    // Envoyer les emails
    associations.forEach((association, index) => {
        console.log(`Envoi de l'email n°${index + 1} :`);
        console.log(`Utilisateur: ${association.utilisateur} - Autre personne: ${association.autrePersonne} - Prix: ${association.prix}`);

        // const emailData = {
        //     service_id: 'service_508zuqv', // Remplacez par votre ID de service EmailJS
        //    // template_id: 'template_o82oihw', // Remplacez par votre ID de template EmailJS
        //     user_id: '1w0lQXfIsbOwsmSUL', // Remplacez par votre ID utilisateur EmailJS
        //     template_params: {
        //         to_email: association.email,
        //         from_email: "matthieu.gaymay@gmail.com",
        //         subject: "Tirage au sort des cadeaux",
        //         message: `Bonjour ${association.utilisateur}, tu dois acheter un cadeau pour ${association.autrePersonne} avec un budget maximum de ${association.prix}.`
        //     }
        // };

        // emailjs.send(emailData.service_id, emailData.template_params, emailData.user_id)
        //     .then(response => {
        //         console.log(`Email envoyé avec succès à ${association.email} :`, response);
        //     })
        //     .catch(error => {
        //         console.error(`Erreur lors de l'envoi de l'email à ${association.email} :`, error);
        //     });
    });
};
