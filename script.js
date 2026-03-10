console.log("Hello, World!");


// Badges de compétences
const skillButtons = document.querySelectorAll(".badge");
const selectedSkillText = document.getElementById("selectedSkilltext");
const skillCounter = document.getElementById("skill-counter");

// Profil
const profilchange = document.getElementById("ep");
const textchangee = document.getElementById("textchange");
const nvlimagee = document.getElementById("nvlimagee");
const prevBtn = document.getElementById("prev-profile");
const nextBtn = document.getElementById("next-profile");

// Contact
const buttoncontact = document.getElementById("send-email");
const contactMessage = document.getElementById("message");
const contactemail = document.getElementById("email");

// Dark mode
const darkBtn = document.getElementById("dark-mode-btn");


// les profils


const profiles = [
    {
        name: "Albedo-power",
        description: "Albedo est le Grand Alchimiste de Mondstadt. Sa technique signature, l'Abiogenesis: Solar Isotoma, lui permet de créer une fleur alchimique qui fait apparaître un papillon de lumière géo à chaque attaque ennemie, infligeant des dégâts constants sans même être sur le terrain.",
        image: "images/zz.gif"
    },
    {
        name: "Mavuika",
        description: "Mavuika est la Seigneure des Flammes de Natlan, chef suprême des tribus et incarnation du dieu du feu Phlogiston. Guerrière redoutable maniant une moto de feu spectrale, elle sacrifie son propre Pneuma pour protéger son peuple face à l'invasion des Sinistres.",
        image: "images/mmv.jpg"
    },
    {
        name: "Paimon",
        description: "Paimon est la fidèle compagne du Voyageur dans Genshin Impact. Petite créature mystérieuse flottant dans les airs, elle sert de guide et de narratrice tout au long de l'aventure. Bavarde et gourmande, elle est souvent surnommée Nourriture d'Urgence par les fans, une blague récurrente dans la communauté.",
        image: "images/paymon.jpg"
    }
];


let currentProfileIndex = 0;
let skillCount = 0;


// Profil changer

nextBtn.addEventListener("click", function() {
    currentProfileIndex = currentProfileIndex + 1;
    if (currentProfileIndex >= profiles.length) {
        currentProfileIndex = 0;
    }
    profilchange.textContent = profiles[currentProfileIndex].name;
    textchangee.textContent = profiles[currentProfileIndex].description;
    nvlimagee.src = profiles[currentProfileIndex].image;
});

prevBtn.addEventListener("click", function() {
    currentProfileIndex = currentProfileIndex - 1;
    if (currentProfileIndex < 0) {
        currentProfileIndex = profiles.length - 1;
    }
    profilchange.textContent = profiles[currentProfileIndex].name;
    textchangee.textContent = profiles[currentProfileIndex].description;
    nvlimagee.src = profiles[currentProfileIndex].image;
});

// SKILLS et les BADGES


skillButtons.forEach(function(badgeBlaBla) {
    badgeBlaBla.addEventListener("click", function() {
        const isSelected = badgeBlaBla.classList.contains("selected");

        skillButtons.forEach(function(otherBadge) {
            otherBadge.classList.remove("selected");
        });

        if (isSelected) {
            selectedSkillText.textContent = "selected skill: none";
        } else {
            badgeBlaBla.classList.add("selected");
            selectedSkillText.textContent = "selected skill: " + badgeBlaBla.textContent.trim();
            skillCount = skillCount + 1;
            skillCounter.textContent = "Nombre de skills cliqués : " + skillCount;
        }
    });
});


// CONTACT et la VALIDATION


buttoncontact.addEventListener("click", function() {
    const emailValue = contactemail.value;
    const messageValue = contactMessage.value;
    const subjectValue = document.getElementById("subject").value;

    document.getElementById("error-subject").textContent = "";
    document.getElementById("error-message").textContent = "";

    let valide = true;

    if (subjectValue === "") {
        document.getElementById("error-subject").textContent = "Sujet obligatoire";
        valide = false;
    }

    if (messageValue === "") {
        document.getElementById("error-message").textContent = "Message obligatoire";
        valide = false;
    }

    if (valide) {
        const myEmail = "jimelabidinetoure@gmail.com";
        const mailLink = "mailto:" + myEmail + "?subject=" + encodeURIComponent(subjectValue) + "&body=" + encodeURIComponent("Email: " + emailValue + "\n\nMessage: " + messageValue);
        window.location.href = mailLink;
    }
});

// Dark mode

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "Light Mode";
    } else {
        darkBtn.textContent = "Dark Mode";
    }
});