document.addEventListener("DOMContentLoaded", () => {
    const userNameEl = document.getElementById("user-name");
    const userScoreEl = document.getElementById("user-score");
    const compScoreEl = document.getElementById("comp-score");
    const userCardEl = document.getElementById("user-card");
    const compCardEl = document.getElementById("comp-card");
    const roundInfoEl = document.getElementById("round-info");
    const generateBtn = document.getElementById("generate-btn");
    const resultEl = document.getElementById("result");

    let userName = prompt("Введіть ваше ім'я:");
    while (!userName || userName.trim() === "") {
        userName = prompt("Введіть коректне ім'я:");
    }
    userNameEl.textContent = userName.trim();

    const cards = [
        { name: "6", value: 6 },
        { name: "7", value: 7 },
        { name: "8", value: 8 },
        { name: "9", value: 9 },
        { name: "10", value: 10 },
        { name: "Валет", value: 2 },
        { name: "Дама", value: 3 },
        { name: "Король", value: 4 },
        { name: "Туз", value: 11 }
    ];

    let userScore = 0;
    let compScore = 0;
    let attempt = 0;

    generateBtn.addEventListener("click", () => {
        if (attempt === 3) {
            userScore = 0;
            compScore = 0;
            attempt = 0;
            userScoreEl.textContent = "0";
            compScoreEl.textContent = "0";
            userCardEl.textContent = "?";
            compCardEl.textContent = "?";
            userCardEl.style.backgroundColor = "#fafafa";
            compCardEl.style.backgroundColor = "#fafafa";
            userScoreEl.style.backgroundColor = "#00a8f3";
            compScoreEl.style.backgroundColor = "#00a8f3";
            roundInfoEl.textContent = "Спроба 0 з 3";
            resultEl.textContent = "";
            generateBtn.textContent = "Generate";
            return;
        }

        attempt++;
        roundInfoEl.textContent = `Спроба ${attempt} з 3`;

        const userCard = cards[Math.floor(Math.random() * cards.length)];
        const compCard = cards[Math.floor(Math.random() * cards.length)];

        userCardEl.textContent = `${userCard.name} (${userCard.value})`;
        compCardEl.textContent = `${compCard.name} (${compCard.value})`;

        userCardEl.style.backgroundColor = "#fff9c4";
        compCardEl.style.backgroundColor = "#fff9c4";

        userScore += userCard.value;
        compScore += compCard.value;

        userScoreEl.textContent = userScore;
        compScoreEl.textContent = compScore;

        if (attempt === 3) {
            generateBtn.textContent = "Грати ще";

            if (userScore > compScore) {
                resultEl.textContent = `Переміг ${userNameEl.textContent}!`;
                resultEl.style.color = "green";
                userScoreEl.style.backgroundColor = "#86efac";
            } else if (compScore > userScore) {
                resultEl.textContent = "Переміг Computer!";
                resultEl.style.color = "red";
                compScoreEl.style.backgroundColor = "#86efac";
            } else {
                resultEl.textContent = "Нічия!";
                resultEl.style.color = "orange";
            }
        }
    });
});