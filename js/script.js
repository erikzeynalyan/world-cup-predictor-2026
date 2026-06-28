// ===============================
// WORLD CUP PREDICTOR 2026
// Version 1.0
// ===============================

const startBtn = document.getElementById("startBtn");

const submitBtn = document.getElementById("submitBtn");

const firstScreen = document.querySelector(".container");

const matchesScreen = document.getElementById("matchesScreen");
// ===============================
// START BUTTON
// ===============================

startBtn.addEventListener("click", () => {

    const selectedPlayer = document.querySelector(
        'input[name="player"]:checked'
    );

    if (!selectedPlayer) {

        alert("Խնդրում ենք ընտրել ձեր անունը։");

        return;

    }

    firstScreen.classList.add("hidden");

    matchesScreen.classList.remove("hidden");

matchesScreen.classList.add("active");
renderMatches();

});
// ===============================
// MATCHES
// ===============================

const matches = [

    {
        date: "29 Jun",
        homeName: "South Africa",
        homeFlag: "za",
        awayName: "Canada",
        awayFlag: "ca"
    },

    {
        date: "29 Jun",
        homeName: "Brazil",
        homeFlag: "br",
        awayName: "Japan",
        awayFlag: "jp"
    },

    {
        date: "30 Jun",
        homeName: "Germany",
        homeFlag: "de",
        awayName: "Paraguay",
        awayFlag: "py"
    },

    {
        date: "30 Jun",
        homeName: "Netherlands",
        homeFlag: "nl",
        awayName: "Morocco",
        awayFlag: "ma"
    },

    {
        date: "30 Jun",
        homeName: "Ivory Coast",
        homeFlag: "ci",
        awayName: "Norway",
        awayFlag: "no"
    },

    {
        date: "01 Jul",
        homeName: "France",
        homeFlag: "fr",
        awayName: "Sweden",
        awayFlag: "se"
    },

    {
        date: "01 Jul",
        homeName: "Mexico",
        homeFlag: "mx",
        awayName: "Ecuador",
        awayFlag: "ec"
    },

    {
        date: "01 Jul",
        homeName: "England",
        homeFlag: "gb-eng",
        awayName: "DR Congo",
        awayFlag: "cd"
    },

    {
        date: "02 Jul",
        homeName: "Belgium",
        homeFlag: "be",
        awayName: "Senegal",
        awayFlag: "sn"
    },

    {
        date: "02 Jul",
        homeName: "USA",
        homeFlag: "us",
        awayName: "Bosnia",
        awayFlag: "ba"
    },

    {
        date: "02 Jul",
        homeName: "Spain",
        homeFlag: "es",
        awayName: "Austria",
        awayFlag: "at"
    },

    {
        date: "03 Jul",
        homeName: "Portugal",
        homeFlag: "pt",
        awayName: "Croatia",
        awayFlag: "hr"
    },

    {
        date: "03 Jul",
        homeName: "Switzerland",
        homeFlag: "ch",
        awayName: "Algeria",
        awayFlag: "dz"
    },

    {
        date: "03 Jul",
        homeName: "Australia",
        homeFlag: "au",
        awayName: "Egypt",
        awayFlag: "eg"
    },

    {
        date: "04 Jul",
        homeName: "Argentina",
        homeFlag: "ar",
        awayName: "Cape Verde",
        awayFlag: "cv"
    },

    {
        date: "04 Jul",
        homeName: "Colombia",
        homeFlag: "co",
        awayName: "Ghana",
        awayFlag: "gh"
    }

];
// ===============================
// CREATE MATCH CARDS
// ===============================

function renderMatches() {

    const container = document.getElementById("matchesContainer");

    container.innerHTML = "";

    let currentDate = "";

    matches.forEach((match, index) => {

        // Եթե նոր օր է, ցույց ենք տալիս վերնագիրը
        if (match.date !== currentDate) {

            currentDate = match.date;

            container.innerHTML += `
                <div class="date-header">
                    ${currentDate}
                </div>
            `;
        }

        container.innerHTML += `

        <div class="match-card">

            <div class="team-name">
                <span class="fi fi-${match.homeFlag} flag"></span>
                <span>${match.homeName}</span>
            </div>

            <div class="score-row">

                <button class="score-btn minus"
                        data-match="${index}"
                        data-team="home">−</button>

                <div class="score" id="home-${index}">0</div>

                <button class="score-btn plus"
                        data-match="${index}"
                        data-team="home">+</button>

            </div>

            <div class="vs">:</div>

            <div class="score-row">

                <button class="score-btn minus"
                        data-match="${index}"
                        data-team="away">−</button>

                <div class="score" id="away-${index}">0</div>

                <button class="score-btn plus"
                        data-match="${index}"
                        data-team="away">+</button>

            </div>

            <div class="team-name">
                <span class="fi fi-${match.awayFlag} flag"></span>
                <span>${match.awayName}</span>
            </div>

        </div>

        `;

    });

}
// ===============================
// SCORE LOGIC
// ===============================

const scores = {};

document.addEventListener("click", function (e) {

    if (!e.target.classList.contains("plus") &&
        !e.target.classList.contains("minus")) {
        return;
    }

    const match = e.target.dataset.match;
    const team = e.target.dataset.team;

    const key = `${match}-${team}`;

    if (scores[key] === undefined) {
        scores[key] = 0;
    }

    if (e.target.classList.contains("plus")) {
        scores[key]++;
    }

    if (e.target.classList.contains("minus")) {
        scores[key] = Math.max(0, scores[key] - 1);
    }

    document.getElementById(`${team}-${match}`).textContent = scores[key];

});
// ===============================
// SUBMIT PREDICTIONS
// ===============================

submitBtn.addEventListener("click", async () => {
    
    console.log("Submit clicked");

    const player = document.querySelector('input[name="player"]:checked').value;

    const predictions = [];

    matches.forEach((match, index) => {

        const home = scores[`${index}-home`] ?? 0;

        const away = scores[`${index}-away`] ?? 0;

        predictions.push({

            match: `${match.homeName} vs ${match.awayName}`,

            score: `${home}-${away}`

        });

    });

    const data = {

        player: player,

        predictions: predictions

    };

    try {

        console.log("Before fetch");

        const response = await fetch("https://script.google.com/macros/s/AKfycbwxqvgPERIsztEvOWfkd_kVWMLOpbkHhW6vNPb36_tvhMf15Svtb5T_EkGsTqU4SYln/exec", {

            
            method: "POST",

            headers: {
        "Content-Type": "text/plain;charset=utf-8"
    },

            body: JSON.stringify(data),

            mode: "no-cors"

        });

        console.log("After fetch");
        const successMessage = document.getElementById("successMessage");

successMessage.classList.remove("hidden");

setTimeout(() => {

    successMessage.classList.add("show");

}, 10);

setTimeout(() => {

    successMessage.classList.remove("show");

    successMessage.classList.add("hidden");

}, 3000);

        
    } catch (error) {

        console.error(error);

        alert("Սխալ առաջացավ Google Sheets-ին միանալիս։");

    }

});