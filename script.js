console.log("Hello, World!");


// Skill section actions 
const skillButtons = document.querySelectorAll(".badge");
const selectedSkillText = document.getElementById("selectedSkilltext");
// change profile section actions
const profiles = [
    {
        name: "Aldeos",
        description: "Abiogenesis: Solar Isotoma",
        image: "images/jhb.jpg"
    },
    {
        name: "Mavuika",
        description: "Rite of Progeniture: Tectonic Tide",
        image: "images/mavui.jpg"
    },
    {
        name: "paymon",
        description: "Rite of Progeniture: Tectonic Tide",
        image: "images/paymon.jpg"
    }
];

const changeimagee = document.getElementById("changeimage");
const profilchange = document.getElementById("ep");
const textchangee = document.getElementById("textchange");
const nvlimagee = document.getElementById("nvlimagee");

let currentProfileIndex = 0;

changeimagee.addEventListener("click", function() {
   currentProfileIndex = currentProfileIndex + 1;

    if (currentProfileIndex >= profiles.length || currentProfileIndex < 0) {
        currentProfileIndex = 0;
    }
  

   profilchange.textContent = profiles[currentProfileIndex].name;
    textchangee.textContent = profiles[currentProfileIndex].description;
    nvlimagee.src = profiles[currentProfileIndex].image;

    
});

//change profile

let skillCount = 0;
const skillCounter = document.getElementById("skill-counter");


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

// CONTACT + VALIDATION
const buttoncontact = document.getElementById("send-email");
const contactMessage = document.getElementById("message");
const contactemail = document.getElementById("email");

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

// DARK MODE
const darkBtn = document.getElementById("dark-mode-btn");

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "Light Mode";
    } else {
        darkBtn.textContent = "Dark Mode";
    }
});

const prevBtn = document.getElementById("prev-profile");
const nextBtn = document.getElementById("next-profile");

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

