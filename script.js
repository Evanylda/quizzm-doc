let questionActuelle = 0;
let score = 0;
let reponseDonnee = false;

/* QUESTIONS DU QUIZ */
let quiz = [
    {
        question: "Quelle étape ne fait pas partie de la pharmacocinétique d’un médicament ?",
        image: "q1.jpg.jpg",
        reponses: ["Adhésion", "Distribution", "Métabolisme", "Excrétion"],
        fausse: 0,
        explication: "La pharmacocinétique étudie les effets de l’organisme sur le médicament. Les étapes sont : Absorption, Distribution, Métabolisme et Excrétion."
    },
    {
        question: "Quel médicament n’est pas un antalgique non opiacé ?",
        image: "q2.jpg.jpeg",
        reponses: ["Paracétamol", "Aspirine", "AINS", "Morphine"],
        fausse: 3,
        explication: "Les antalgiques non opiacés sont de palier 1. La morphine est un antalgique opioïde."
    },
    {
        question: "Où ne se fait pas l’élimination de l’insuline ?",
        image: "q3.jpg.jpeg",
        reponses: ["Rein", "Estomac", "Foie", "Muscle endothélium"],
        fausse: 1,
        explication: "L’élimination de l’insuline se fait surtout dans le foie et le rein, pas dans l’estomac."
    },
    {
        question: "Parmi ces médicaments ou classes de médicaments, lequel n’est pas un anticancéreux ?",
        image: "q4.jpg.jpeg",
        reponses: ["Cetuximab", "Irinotecan", "Biguanides", "Cisplatine"],
        fausse: 2,
        explication: "Les biguanides sont des antidiabétiques oraux comme la metformine."
    },
    {
        question: "Lequel n’est pas un antibiotique ?",
        image: "q5.jpg.jpeg",
        reponses: ["Amoxicilline", "Oméprazole", "Azithromycine", "Céphalosporines"],
        fausse: 1,
        explication: "L’oméprazole est un inhibiteur de la pompe à protons, pas un antibiotique."
    }
];

/* BOUTON START */
document.getElementById("btnStart").onclick = function() {
    document.getElementById("accueil").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    afficherQuestion();
};

/* AFFICHER QUESTION */
function afficherQuestion() {
    reponseDonnee = false;
    document.getElementById("resultat").innerHTML = "";
    document.getElementById("explication").innerHTML = "";

    let q = quiz[questionActuelle];
    document.getElementById("question").innerHTML = q.question;
    document.getElementById("imageQuestion").src = q.image;

    let blocs = document.getElementsByClassName("reponse");
    for (let i = 0; i < blocs.length; i++) {
        blocs[i].innerHTML = q.reponses[i];
    }
}

/* VERIFIER REPONSE */
function verifierReponse(index) {
    if (reponseDonnee) return;

    reponseDonnee = true;
    let q = quiz[questionActuelle];

    if (index === q.fausse) {
        score++;
        document.getElementById("resultat").innerHTML = "Bonne réponse !";
    } else {
        document.getElementById("resultat").innerHTML = "Mauvaise réponse";
    }

    document.getElementById("explication").innerHTML = q.explication;
}

/* QUESTION SUIVANTE */
function questionSuivante() {
    if (!reponseDonnee) return;

    questionActuelle++;

    if (questionActuelle < quiz.length) {
        afficherQuestion();
    } else {
        afficherScoreFinal();
    }
}

/* SCORE FINAL */
function afficherScoreFinal() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("scoreFinal").style.display = "block";
    document.getElementById("scoreTexte").innerHTML = score + " / 5";
}
