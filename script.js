function toggleMode() {
    document.body.classList.toggle("light");
}

function startCountdown() {
    let s = +countInput.value;
    let i = setInterval(() => {
        countRes.innerText = s;
        if (s-- <= 0) clearInterval(i);
    }, 1000);
}

function calcBMI() {
    let bmi = (w.value / ((h.value / 100) ** 2)).toFixed(2);
    bmiRes.innerText = "BMI: " + bmi;
}

function calcTip() {
    tipRes.innerText = "Tip: ₹" + (bill.value * tip.value / 100);
}

let num = Math.floor(Math.random() * 10) + 1;

function guessNum() {
    guessRes.innerText = (+guess.value === num) ? "Correct 🎉" : "Wrong 😢";
}

function rps(u) {
    let arr = ["rock", "paper", "scissors"];
    let c = arr[Math.floor(Math.random() * 3)];
    rpsRes.innerText = `You: ${u} | CPU: ${c}`;
}

let total = 0;

function addExp() {
    total += +exp.value;
    expRes.innerText = "Total: ₹" + total;
}

function quiz(ans) {
    quizRes.innerText = ans ? "Correct ✅" : "Wrong ❌";
}