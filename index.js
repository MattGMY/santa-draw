const lesUtilisateurs = [];
const lesPrix = [];

const blocs = document.querySelectorAll(".bloc");
const h2 = document.querySelectorAll("h2");
const btn = document.querySelectorAll(".bottom");
const users = document.querySelectorAll("#users");
const prizes = document.querySelectorAll("#prizes");
const imag = document.querySelectorAll(".img");

const PREPARE_DELAY_MS = 5000;
const REVEAL_DELAY_MS = 10000;

let associations = [];
let isDrawRunning = false;

const shuffle = (array) => {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};

const getValidValues = (list) =>
    list.map((value) => value.trim()).filter((value) => value.length > 0);

const addUser = () => {
    const newDiv = document.createElement("div");
    newDiv.className = "users";
    newDiv.textContent = " ";
    newDiv.onclick = () => createOrUpdateUser(newDiv);

    const usersDiv = document.getElementById("users");
    const addButton = usersDiv.querySelector(".bloc");
    usersDiv.insertBefore(newDiv, addButton);

    lesUtilisateurs.push("");
    createOrUpdateUser(newDiv);
};

const createOrUpdateUser = (newDiv) => {
    if (newDiv.querySelector("input")) return;

    const currentIndex = Array.from(newDiv.parentNode.children).indexOf(newDiv);
    const pseudo = document.createElement("input");
    pseudo.placeholder = "Entrez la personne";
    pseudo.value = lesUtilisateurs[currentIndex] || "";

    newDiv.textContent = "";
    newDiv.appendChild(pseudo);
    pseudo.focus();

    const saveValue = () => {
        const newPseudo = pseudo.value.trim();
        lesUtilisateurs[currentIndex] = newPseudo;
        newDiv.textContent = newPseudo || " ";
    };

    pseudo.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            pseudo.blur();
        }
    });
    pseudo.addEventListener("blur", saveValue);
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
    createOrUpdatePrize(newDiv);
};

const createOrUpdatePrize = (newDiv) => {
    if (newDiv.querySelector("input")) return;

    const currentIndex = Array.from(newDiv.parentNode.children).indexOf(newDiv);
    const prize = document.createElement("input");
    prize.placeholder = "Entrez un prix";
    prize.value = lesPrix[currentIndex] || "";

    newDiv.textContent = "";
    newDiv.appendChild(prize);
    prize.focus();

    const saveValue = () => {
        const newPrize = prize.value.trim();
        lesPrix[currentIndex] = newPrize;
        newDiv.textContent = newPrize || " ";
    };

    prize.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            prize.blur();
        }
    });
    prize.addEventListener("blur", saveValue);
};

const validateInputs = () => {
    const validUsers = getValidValues(lesUtilisateurs);
    const validPrizes = getValidValues(lesPrix);

    if (validUsers.length < 2) {
        alert("Ajoutez au moins 2 participants pour lancer le tirage.");
        return null;
    }

    const uniqueUsers = new Set(validUsers.map((u) => u.toLowerCase()));
    if (uniqueUsers.size !== validUsers.length) {
        alert("Chaque participant doit avoir un nom différent.");
        return null;
    }

    if (validPrizes.length < validUsers.length) {
        alert("Ajoutez au moins autant de prix que de participants.");
        return null;
    }

    return { validUsers, validPrizes };
};

const assignUsersToPrizes = () => {
    if (isDrawRunning) return;

    const validated = validateInputs();
    if (!validated) return;

    isDrawRunning = true;

    const shuffledUsers = shuffle(validated.validUsers);
    const shuffledPrizes = shuffle(validated.validPrizes);

    // Circular shift on a shuffled list guarantees nobody draws themselves
    associations = shuffledUsers.map((currentUser, index) => ({
        utilisateur: currentUser,
        autrePersonne: shuffledUsers[(index + 1) % shuffledUsers.length],
        prix: shuffledPrizes[index],
    }));

    displayAssociationsWithDelay();
};

const renderMessage = (displayArea, lines, tag = "h2") => {
    displayArea.textContent = "";
    const heading = document.createElement(tag);
    lines.forEach((line, index) => {
        if (index > 0) heading.appendChild(document.createElement("br"));
        heading.appendChild(document.createTextNode(line));
    });
    displayArea.appendChild(heading);
};

const displayAssociationsWithDelay = () => {
    const displayArea = document.querySelector(".text");
    const shuffledAssociations = shuffle(associations);
    let index = 0;

    const displayNext = () => {
        if (index >= shuffledAssociations.length) {
            imag.forEach((el) => {
                el.style.display = "none";
            });
            renderMessage(displayArea, ["C'est terminé 🎄🎅"], "h1");
            return;
        }

        const current = shuffledAssociations[index];
        renderMessage(displayArea, [
            `Le prochain tirage est pour ${current.utilisateur},`,
            "préparez-vous !",
        ]);

        setTimeout(() => {
            renderMessage(displayArea, [
                `Bonjour ${current.utilisateur},`,
                `tu dois acheter un cadeau pour ${current.autrePersonne}`,
                `d'une valeur de ${current.prix}.`,
            ]);

            index++;
            setTimeout(displayNext, REVEAL_DELAY_MS);
        }, PREPARE_DELAY_MS);
    };

    displayNext();
};

function generateSnowflakes() {
    const snowContainer = document.querySelector("body");
    const numberOfSnowflakes = 100;

    for (let i = 0; i < numberOfSnowflakes; i++) {
        const snowflake = document.createElement("div");
        snowflake.classList.add("snowflake");
        snowflake.style.pointerEvents = "none";
        snowflake.style.left = `${Math.random() * 100}vw`;
        snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`;
        snowflake.style.animationDelay = `${Math.random() * 5}s`;
        snowContainer.appendChild(snowflake);
    }
}

generateSnowflakes();

function startDraw() {
    // Save any currently focused input before validating
    if (document.activeElement && document.activeElement.tagName === "INPUT") {
        document.activeElement.blur();
    }

    if (!validateInputs()) return;

    blocs.forEach((bloc) => {
        bloc.style.display = "none";
    });
    h2.forEach((el) => {
        el.style.display = "none";
    });
    btn.forEach((el) => {
        el.style.display = "none";
    });
    users.forEach((el) => {
        el.style.display = "none";
    });
    prizes.forEach((el) => {
        el.style.display = "none";
    });

    imag.forEach((el) => {
        el.classList.add("centered");
        el.textContent = "";
        const img = document.createElement("img");
        img.src = "./red.png";
        img.alt = "Cadeau de Noël";
        img.style.width = "500px";
        img.style.height = "500px";
        img.classList.add("gift");
        el.appendChild(img);
    });
}
