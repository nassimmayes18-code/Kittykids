
const stories = {
    rabbit: {
        title: "🐰 Le petit lapin courageux",

        fr: [
            "Il était une fois un petit lapin nommé Léo.",
            "Léo avait peur de traverser la forêt.",
            "Un jour, il entendit un petit oiseau pleurer.",
            "L'oiseau était tombé de son nid.",
            "Léo prit son courage et alla l'aider.",
            "Il trouva un adulte pour remettre l'oiseau dans son nid.",
            "Léo comprit qu'il était plus courageux qu'il ne le pensait."
        ],

        en: [
            "Once upon a time, there was a little rabbit named Leo.",
            "Leo was afraid to cross the forest.",
            "One day, he heard a little bird crying.",
            "The bird had fallen from its nest.",
            "Leo found the courage to help it.",
            "He found an adult to put the bird back in its nest.",
            "Leo understood that he was braver than he thought."
        ],

        ar: [
            "كان يا ما كان أرنب صغير اسمه ليو.",
            "كان ليو يخاف من عبور الغابة.",
            "في يوم من الأيام، سمع عصفورًا صغيرًا يبكي.",
            "كان العصفور قد سقط من عشه.",
            "تشجع ليو وذهب لمساعدته.",
            "وجد شخصًا بالغًا ليعيد العصفور إلى عشه.",
            "فهم ليو أنه أشجع مما كان يعتقد."
        ],

        question: {
            fr: "Pourquoi Léo est-il courageux ?",
            en: "Why is Leo brave?",
            ar: "لماذا ليو شجاع؟"
        },

        answers: {
            fr: ["Parce qu'il aide l'oiseau", "Parce qu'il dort", "Parce qu'il court"],
            en: ["Because he helps the bird", "Because he sleeps", "Because he runs"],
            ar: ["لأنه يساعد العصفور", "لأنه ينام", "لأنه يركض"]
        },

        correct: 0
    }
};

let currentStoryLanguage = "fr";

function showStory(lang) {
    currentStoryLanguage = lang;

    const story = stories.rabbit;

    document.getElementById("storyText").textContent =
        story[lang].join("\n\n");

    document.getElementById("storyQuestion").textContent =
        story.question[lang];

    const area = document.getElementById("storyAnswers");
    area.innerHTML = "";

    document.getElementById("storyFeedback").textContent = "";

    story.answers[lang].forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.onclick = function () {
            if (index === story.correct) {
                document.getElementById("storyFeedback").textContent =
                    "🎉 Bravo ! Tu as trouvé la bonne réponse ! ⭐";
            } else {
                document.getElementById("storyFeedback").textContent =
                    "😊 Essaie encore !";
            }
        };

        area.appendChild(button);
    });
}

function listenStory() {
    const story = stories.rabbit;

    if (!("speechSynthesis" in window)) {
        alert("La lecture audio n'est pas disponible.");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
        story[currentStoryLanguage].join(". ")
    );

    utterance.lang =
        currentStoryLanguage === "fr" ? "fr-FR" :
        currentStoryLanguage === "en" ? "en-US" : "ar-SA";

    utterance.rate = 0.85;

    window.speechSynthesis.speak(utterance);
}

// Afficher la première histoire en français
showStory("fr");

function showStory(lang) {
    currentStoryLanguage = lang;

    const story = stories.rabbit;

    const storyText = document.getElementById("storyText");
    const storyQuestion = document.getElementById("storyQuestion");
    const area = document.getElementById("storyAnswers");
    const feedback = document.getElementById("storyFeedback");

    storyText.textContent = story[lang].join("\n\n");
    storyText.dir = lang === "ar" ? "rtl" : "ltr";
    storyText.style.textAlign = lang === "ar" ? "right" : "left";

    storyQuestion.textContent = story.question[lang];
    storyQuestion.dir = lang === "ar" ? "rtl" : "ltr";

    area.innerHTML = "";
    feedback.textContent = "";

    story.answers[lang].forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.dir = lang === "ar" ? "rtl" : "ltr";

        button.onclick = function () {
            if (index === story.correct) {
                feedback.textContent = "🎉 Bravo ! Bonne réponse ! ⭐";
            } else {
                feedback.textContent = "😊 Essaie encore !";
            }
        };

        area.appendChild(button);
    });
}
