console.log("Hello, World!");

// This is for the counter and message 
const button = document.getElementById("view-stats");
const message = document.getElementById("message");
const countElement = document.getElementById("count");

// This is for the additional content
const additionalContent = document.getElementById("additional-content");
const additionalButton = document.getElementById("view-additional-stats");

// This is for changing the image
const changeImageButton = document.getElementById("changeimage");
const ep = document.getElementById("ep");
const nvlImage = document.getElementById("nvlimage");
const textChange = document.getElementById("textchange");

let count = 0;

function addNumbers(num1, num2) {
    count = count + num1 + num2;
    countElement.textContent = count;
}

 // Action to change the image

changeImageButton.addEventListener("click", function() {
    
    ep.textContent = "Albedo - The Alchemist"; 
    nvlImage.innerHTML = `
    <img src="images/paymon.jpg" alt="Albedo new image" width="500" height="400" style="border-radius: 10px;">
    `;
    textChange.textContent = "Albedo, also known as the 'Kreideprinz,' is a character in Genshin Impact. He is an alchemist and the Chief Alchemist of the Knights of Favonius. Albedo is a Geo character who wields a sword and has a calm and composed demeanor. He is known for his intelligence and curiosity, often delving into the mysteries of the world around him.";

});
// Skill section actions 
const skillButtons = document.querySelectorAll(".badge");
const selectedSkillText = document.getElementById("selectedSkilltext");
// change profile section actions
const profiles = [
    {
        name: "Aldeos",
        description: "Abiogenesis: Solar Isotoma",
        image: "images/geinshin-impact-5-6.jpg"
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
    }
});
});
// contact section actions
  const buttoncontact = document.getElementById("send-eamail");
  const contactMessage = document.getElementById("message");
  const contactemail = document.getElementById("email");

 buttoncontact.addEventListener("click", function() {
    const emailValue = contactemail.value;
    const messageValue = contactMessage.value;
    console.log(emailValue);
    console.log(messageValue);

    const myEmail = "jimelabidinetoure@gmail.com  ";
    const mailLink = "mailto:" + myEmail + "?subject=Contact%20from%20Albedo%20Website&body=" + encodeURIComponent("Email: " + emailValue + "\n\nMessage: " + messageValue);
    window.location.href = mailLink;
}); 

