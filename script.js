// 10 soruluk quiz – sonuçta doğru sayısı ve 100 üzerinden puan

const questions = [
    {
        question: "HTML ne için kullanılır?",
        answers: ["Stil vermek", "Web sayfası oluşturmak", "Veritabanı", "Sunucu"],
        correct: 1
    },
    {
        question: "CSS ne işe yarar?",
        answers: ["Mantık kurar", "Veri tutar", "Sayfayı stillendirir", "Sunucuya bağlanır"],
        correct: 2
    },
    {
        question: "JavaScript ne yapar?",
        answers: ["Sayfayı renklendirir", "Sayfaya etkileşim katar", "Sadece tasarım", "Resim çizer"],
        correct: 1
    },
    {
        question: "HTML dosyalarının uzantısı nedir?",
        answers: [".css", ".js", ".html", ".exe"],
        correct: 2
    },
    {
        question: "CSS dosyası HTML’e nasıl bağlanır?",
        answers: ["<script>", "<link>", "<img>", "<meta>"],
        correct: 1
    },
    {
        question: "JavaScript hangi etiketle bağlanır?",
        answers: ["<style>", "<js>", "<script>", "<link>"],
        correct: 2
    },
    {
        question: "DOM neyi temsil eder?",
        answers: ["Veritabanı", "Tarayıcı", "HTML yapısı", "Sunucu"],
        correct: 2
    },
    {
        question: "Responsive tasarım ne demektir?",
        answers: [
            "Sadece masaüstü uyumlu",
            "Hızlı açılan",
            "Tüm cihazlara uyumlu",
            "Sadece mobil uyumlu"
        ],
        correct: 2
    },
    {
        question: "CSS Grid ne için kullanılır?",
        answers: [
            "Animasyon",
            "Sayfa düzeni oluşturmak",
            "Veri saklamak",
            "Sunucu bağlantısı"
        ],
        correct: 1
    },
    {
        question: "JavaScript’te array ne işe yarar?",
        answers: [
            "Tek veri tutar",
            "Stil verir",
            "Birden fazla veri tutar",
            "HTML oluşturur"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question");
const answersDiv = document.getElementById("answers");
const resultText = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

loadQuestion();

function loadQuestion() {
    answersDiv.innerHTML = "";
    resultText.textContent = "";

    let q = questions[currentQuestion];
    questionText.textContent =
        (currentQuestion + 1) + ". " + q.question;

    q.answers.forEach((answer, index) => {
        let btn = document.createElement("button");
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        answersDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].correct) {
        resultText.textContent = "Doğru ✔️";
        score++;
    } else {
        resultText.textContent = "Yanlış ❌";
    }
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    let totalQuestions = questions.length;
    let correctCount = score;
    let point = (score / totalQuestions) * 100;

    questionText.textContent = "Sınav Bitti 🎉";
    answersDiv.innerHTML = "";
    resultText.innerHTML =
        "Doğru Sayısı: <strong>" + correctCount + "</strong> / " + totalQuestions +
        "<br>Notunuz: <strong>" + point + " / 100</strong>";

    nextBtn.style.display = "none";
}
