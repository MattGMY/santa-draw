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
        pseudo.placeholder = "Entrez votre pseudo";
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