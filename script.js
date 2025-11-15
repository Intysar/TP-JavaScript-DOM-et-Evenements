// Sélection des éléments du DOM 
const message = document.getElementById("message"); 
const changeTextBtn = document.getElementById("changeText"); 
const changeColorBtn = document.getElementById("changeColor"); 
const output = document.getElementById("output"); 

changeTextBtn.addEventListener("click", () => { 
message.textContent = "Vous avez cliqué sur ‘Changer le texte’ !"; 
output.textContent = "Texte mis à jour avec succès."; 
}); 

changeColorBtn.addEventListener("click", () => { 
const colors = ["red", "green", "blue", "orange", "purple"]; 
const randomColor = colors[Math.floor(Math.random() * colors.length)]; 
message.style.color = randomColor; 
output.textContent = `Couleur changée en ${randomColor}.`; 
});

const nameInput = document.getElementById("nameInput");

nameInput.addEventListener("keyup", (event) => { 
output.textContent = `Vous avez tapé : ${event.target.value}`; 
}); 

message.addEventListener("mouseenter", () => { 
message.style.backgroundColor = "#fff9c4"; // jaune clair 
output.textContent = "La souris est sur le message."; 
}); 
message.addEventListener("mouseleave", () => { 
message.style.backgroundColor = "white"; 
output.textContent = "La souris a quitté le message."; 
});

const newBtn = document.createElement("button"); 
newBtn.textContent = "Ajouter un paragraphe"; 
document.body.appendChild(newBtn); 

newBtn.addEventListener("click", () => { 
const p = document.createElement("p"); 
p.textContent = "Ce paragraphe a été créé dynamiquement !"; 
document.body.appendChild(p); 
});

// cette partie pour ajouter un boutton "themeBtn" pour passer en mode sombre ou revient en mode clair
const themeBtn = document.createElement("button");
themeBtn.textContent = "Mode sombre";
document.body.appendChild(themeBtn);

// cette partie gere l'evenement "click" pour basculer entre mode sombre et clair
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        themeBtn.textContent = "Mode clair";
    } else {
        themeBtn.textContent = "Mode sombre";
    }
});

// ici j'ajoute un boutton "clickToCount" pour compter le nombre des clicks
const clickToCount = document.createElement("button");
clickToCount.textContent = "Cliquer pour compter";
document.body.appendChild(clickToCount);

let nbrClicks = 0;

// cette partie ajoute un paragraphe pour afficher le nombre des clicks
const nbrClicksOutput = document.createElement("p");
nbrClicksOutput.textContent = nbrClicks;
document.body.appendChild(nbrClicksOutput);

// cette partie gere l'evenement "click" du boutton "clickToCount" pour incrementer le compteur nbrClicks apres chaque click de boutton "nbrClicks" 
clickToCount.addEventListener("click", () => {
    nbrClicks++;
    nbrClicksOutput.textContent = nbrClicks + " click(s)";
});

// cette parie ajoute un boutton pour retablir l'etat initial de la page
const resetBtn = document.createElement("button");
resetBtn.textContent = "Retablir l'etat initial du page";
document.body.appendChild(resetBtn);

// cette partie gere l'evenement "click" du boutton resetBtn et recharger la page pour retablir l'etat initial de la page
resetBtn.addEventListener("click", () => {
    location.reload();
});