
// Stockage sécurisé pour TrebEdit
const safeStorage = {
    getItem(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    },

    setItem(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            console.warn("Stockage indisponible.");
        }
    }
};

const lessons = {
 animals: {
  title:"🐶 Animaux",
  words:[
   ["🐱","Cat","قِطَّة","Chat"],
   ["🐶","Dog","كَلْب","Chien"],
   ["🐰","Rabbit","أَرْنَب","Lapin"],
   ["🦁","Lion","أَسَد","Lion"],
   ["🐘","Elephant","فِيل","Éléphant"],
   ["🐴","Horse","حِصَان","Cheval"]
  ]
 },
 colors:{
  title:"🎨 Couleurs",
  words:[
   ["🔴","Red","أَحْمَر","Rouge"],
   ["🔵","Blue","أَزْرَق","Bleu"],
   ["🟢","Green","أَخْضَر","Vert"],
   ["🟡","Yellow","أَصْفَر","Jaune"],
   ["⚫","Black","أَسْوَد","Noir"],
   ["⚪","White","أَبْيَض","Blanc"]
  ]
 },
 numbers:{
  title:"🔢 Nombres",
  words:[
   ["1️⃣","One","وَاحِد","Un"],
   ["2️⃣","Two","اِثْنَان","Deux"],
   ["3️⃣","Three","ثَلَاثَة","Trois"],
   ["4️⃣","Four","أَرْبَعَة","Quatre"],
   ["5️⃣","Five","خَمْسَة","Cinq"],
   ["6️⃣","Six","سِتَّة","Six"],
   ["7️⃣","Seven","سَبْعَة","Sept"],
   ["8️⃣","Eight","ثَمَانِيَة","Huit"],
   ["9️⃣","Nine","تِسْعَة","Neuf"],
   ["🔟","Ten","عَشَرَة","Dix"]
  ]
 },
 fruits:{
  title:"🍎 Fruits",
  words:[
   ["🍎","Apple","تُفَّاحَة","Pomme"],
   ["🍌","Banana","مَوْز","Banane"],
   ["🍊","Orange","بُرْتُقَال","Orange"],
   ["🍇","Grapes","عِنَب","Raisins"],
   ["🍓","Strawberry","فَرَاوِلَة","Fraise"]
  ]
 },
 school:{
  title:"🎒 École",
  words:[
   ["📚","Book","كِتَاب","Livre"],
   ["✏️","Pencil","قَلَم رَصَاص","Crayon"],
   ["📏","Ruler","مِسْطَرَة","Règle"],
   ["🎒","Schoolbag","حَقِيبَة","Cartable"],
   ["🏫","School","مَدْرَسَة","École"]
  ]
 },
 family:{
  title:"👨‍👩‍👧 Famille",
  words:[
   ["👨","Father","أَب","Père"],
   ["👩","Mother","أُمّ","Mère"],
   ["👦","Brother","أَخ","Frère"],
   ["👧","Sister","أُخْت","Sœur"],
   ["👴","Grandfather","جَدّ","Grand-père"]
  ]
 },
 body:{
  title:"👀 Corps",
  words:[
   ["👁️","Eye","عَيْن","Œil"],
   ["👃","Nose","أَنْف","Nez"],
   ["👄","Mouth","فَم","Bouche"],
   ["👂","Ear","أُذُن","Oreille"],
   ["✋","Hand","يَد","Main"],
   ["🦶","Foot","قَدَم","Pied"]
  ]
 },
 nature:{
  title:"🌳 Nature",
  words:[
   ["☀️","Sun","شَمْس","Soleil"],
   ["🌙","Moon","قَمَر","Lune"],
   ["⭐","Star","نَجْمَة","Étoile"],
   ["🌳","Tree","شَجَرَة","Arbre"],
   ["🌸","Flower","زَهْرَة","Fleur"]
  ]
 },
 greetings:{
  title:"👋 Salutations",
  words:[
   ["👋","Hello","مَرْحَبًا","Bonjour"],
   ["🌞","Good morning","صَبَاحُ الْخَيْر","Bonjour"],
   ["😊","Thank you","شُكْرًا","Merci"],
   ["🙏","Please","مِنْ فَضْلِكَ","S'il te plaît"],
   ["👋","Goodbye","إِلَى اللِّقَاء","Au revoir"]
  ]
 }
};

let language = "en";
let category = "animals";
let index = 0;

let points = Number(safeStorage.getItem("points")) || 0;
let learned = JSON.parse(
 safeStorage.getItem("learned") || "[]"
);

let answered = false;
let correctAnswer = "";

function save(){
 safeStorage.setItem("points",points);
 safeStorage.setItem("learned",JSON.stringify(learned));
}

function updateStats(){
 document.getElementById("points").textContent=points;
 document.getElementById("learned").textContent=learned.length;
 document.getElementById("level").textContent=
 Math.floor(points/50)+1;

 let progress=points%50;

 document.getElementById("rewardProgress").style.width=
 (progress*2)+"%";

 document.getElementById("rewardPoints").textContent=
 progress+" / 50 ⭐";

 document.getElementById("rewardText").textContent=
 "Encore "+(50-progress)+" points pour le niveau suivant !";
}


function setLanguage(lang){
    language = lang;

    document.getElementById("enBtn").style.outline =
        lang === "en" ? "3px solid #ffca54" : "none";

    document.getElementById("arBtn").style.outline =
        lang === "ar" ? "3px solid #ffca54" : "none";

    document.getElementById("frBtn").style.outline =
        lang === "fr" ? "3px solid #ffca54" : "none";

    render();
    newQuiz();
}


function createCategories() {
    const area = document.getElementById("categories");

    if (!area) {
        console.error("Élément categories introuvable dans index.html");
        return;
    }

    area.innerHTML = "";

    Object.keys(lessons).forEach(key => {
        const button = document.createElement("button");

        button.textContent = lessons[key].title;

        button.onclick = function() {
            category = key;
            index = 0;
            render();
        };

        area.appendChild(button);
    });
}

function render(){
    const lesson = lessons[category];
    const word = lesson.words[index];
    
       document.getElementById("lessonTitle").textContent =
        lesson.title;

    document.getElementById("picture").textContent = word[0];

    const target = document.getElementById("targetWord");

    if(language === "en"){
        target.textContent = word[1];
    } else if(language === "ar"){
        target.textContent = word[2];
    } else {
        target.textContent = word[3];
    }

    target.className = language === "ar" ? "ar" : "";
    target.dir = language === "ar" ? "rtl" : "ltr";

    document.getElementById("translit").textContent = "";

    document.getElementById("translation").textContent =
        "🇫🇷 " + word[3] +
        " | 🇬🇧 " + word[1] +
        " | 🇸🇦 " + word[2];
}

function previous(){
    index = (index - 1 + lessons[category].words.length) %
            lessons[category].words.length;
    render();
}

function next(){
    index = (index + 1) % lessons[category].words.length;
    render();
}
function markLearned(){
 const key=language+"-"+category+"-"+index;

 if(learned.includes(key)){
  alert("Tu connais déjà ce mot ! 😊");
  return;
 }

 learned.push(key);
 points+=5;
 save();
 updateStats();
 alert("Bravo ! +5 étoiles ⭐");
}



function speak() {
    const word = lessons[category].words[index];

    let text;
    let locale;

    if (language === "en") {
        text = word[1];
        locale = "en-US";
    } else if (language === "ar") {
        text = word[2];
        locale = "ar-SA";
    } else {
        text = word[3];
        locale = "fr-FR";
    }

    if (!("speechSynthesis" in window)) {
        alert("La lecture audio n'est pas disponible.");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.8;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const voice = voices.find(v =>
        v.lang.toLowerCase().startsWith(language)
    );

    if (voice) {
        utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
}


function newQuiz(){
    answered = false;

    const all = Object.values(lessons).flatMap(
        lesson => lesson.words
    );

    const correct = all[Math.floor(Math.random() * all.length)];

    const languageIndex = language === "en" ? 1 :
                          language === "ar" ? 2 : 3;

    correctAnswer = correct[languageIndex];

    document.getElementById("quizEmoji").textContent = correct[0];

    const languageName = language === "en" ? "anglais" :
                         language === "ar" ? "arabe" : "français";

    const questionWord = language === "fr" ? correct[1] : correct[3];

    document.getElementById("question").textContent =
        "Comment dit-on " + questionWord + " en " + languageName + " ?";

    let options = [correct];

    while(options.length < 4){
        const option = all[Math.floor(Math.random() * all.length)];

        if(!options.some(item =>
            item[languageIndex] === option[languageIndex]
        )){
            options.push(option);
        }
    }

    options.sort(() => Math.random() - 0.5);

    const area = document.getElementById("answers");
    area.innerHTML = "";

    document.getElementById("feedback").textContent = "";

    options.forEach(option => {
        const value = option[languageIndex];
        const button = document.createElement("button");

        button.textContent = value;

        if(language === "ar") button.dir = "rtl";

        button.onclick = () => checkAnswer(value, button);

        area.appendChild(button);
    });
}


function checkAnswer(value,button){
 if(answered)return;

 if(value===correctAnswer){
  answered=true;
  button.style.background="#c8f5dc";

  document.getElementById("feedback").textContent=
  "🎉 Bravo ! +10 points !";

  points+=10;
  save();
  updateStats();

  document.querySelectorAll(".answers button").forEach(b=>{
   b.disabled=true;
  });

 }else{
  button.style.background="#ffd9e2";
  button.disabled=true;

  document.getElementById("feedback").textContent=
  "😊 Essaie encore !";
  }
}
createCategories();
render();
updateStats();
newQuiz();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("Application prête !"))
      .catch((error) => console.log("Erreur :", error));
  });
}

/* =====================================
   KIDS LANGUAGES : MUSIQUE ET SONS
   ===================================== */

(function () {
    let audio = null;
    let musicTimer = null;
    let noteIndex = 0;

    const melody = [
        523.25, 659.25, 783.99, 659.25,
        587.33, 698.46, 783.99, 698.46
    ];

    function getAudio() {
        if (!audio) {
            const AudioContext =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContext) return null;

            audio = new AudioContext();
        }

        if (audio.state === "suspended") {
            audio.resume();
        }

        return audio;
    }

    // Petit son doux
    function playTone(frequency, duration, volume) {
        const ctx = getAudio();
        if (!ctx) return;

        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            volume, ctx.currentTime + 0.04
        );
        gain.gain.exponentialRampToValueAtTime(
            0.0001, ctx.currentTime + duration
        );

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start();
        oscillator.stop(ctx.currentTime + duration + 0.05);
    }

    // Son de bonne réponse
    function successSound() {
        playTone(659.25, 0.18, 0.10);

        setTimeout(() => {
            playTone(783.99, 0.25, 0.10);
        }, 140);
    }

    // Son doux pour encourager
    function tryAgainSound() {
        playTone(392, 0.20, 0.045);
    }

    // Musique de fond très discrète
    function musicNote() {
        playTone(melody[noteIndex], 0.55, 0.025);
        noteIndex = (noteIndex + 1) % melody.length;
    }

    function startMusic() {
        getAudio();

        if (!audio) return;

        if (musicTimer) return;

        musicNote();

        musicTimer = setInterval(musicNote, 850);

        musicButton.textContent = "🎵 Musique : ON";
    }

    function stopMusic() {
        if (musicTimer) {
            clearInterval(musicTimer);
            musicTimer = null;
        }

        musicButton.textContent = "🔇 Musique : OFF";
    }

    // Création du bouton de musique
    const musicButton = document.createElement("button");

    musicButton.textContent = "🔇 Musique : OFF";

    musicButton.style.position = "fixed";
    musicButton.style.bottom = "15px";
    musicButton.style.right = "15px";
    musicButton.style.zIndex = "9999";
    musicButton.style.padding = "12px 16px";
    musicButton.style.borderRadius = "25px";
    musicButton.style.border = "none";
    musicButton.style.background = "#7359e8";
    musicButton.style.color = "white";
    musicButton.style.fontSize = "14px";
    musicButton.style.boxShadow = "0 3px 10px #0003";

    musicButton.addEventListener("click", function () {
        if (musicTimer) {
            stopMusic();
        } else {
            startMusic();
        }
    });

    document.body.appendChild(musicButton);

    // Ajout du son aux bonnes et mauvaises réponses
    const oldCheckAnswer = checkAnswer;

    checkAnswer = function (value, button) {
        const alreadyAnswered = answered;
        const isCorrect = !alreadyAnswered &&
            value === correctAnswer;

        oldCheckAnswer(value, button);

        if (isCorrect) {
            successSound();
        } else if (!alreadyAnswered) {
            tryAgainSound();
        }
    };

    // Ajout d'un son lorsque l'enfant apprend un mot
    const oldMarkLearned = markLearned;

    markLearned = function () {
        const previousCount = learned.length;

        oldMarkLearned();

                if (learned.length > previousCount) {
            successSound();
        }
    };
})();