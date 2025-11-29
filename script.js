document.addEventListener("DOMContentLoaded", () => {

  // Detect page:
  const page = document.body.id;

  // -------------------------------
  // PAGE 1: START PAGE (index.html)
  // -------------------------------
  if (page === "page-index") {
    const startBtn = document.getElementById("startBtn");

    startBtn.onclick = () => {
      // clear old score
      localStorage.clear();

      // go to quiz page
      window.location.href = "./quiz.html";
    };
  }



  // -------------------------------
  // PAGE 2: QUIZ PAGE (quiz.html)
  // -------------------------------
  if (page === "page-quiz") {

    const questionText = document.getElementById("questionText");
    const optionsDiv = document.getElementById("options");
    const count = document.getElementById("count");

    const QUESTIONS = [
      { q: '22 + 39 = ?', options: ['63', '61', '72', '57'], ans: 1 },
      { q: 'HTML me link tag?', options: ['<a>', '<link>', '<href>', '<url>'], ans: 0 },
      { q: 'CSS se text color?', options: ['font-color','text-color','color','tint'], ans: 2 }
    ];

    let i = 0;
    let score = 0;



    function render() {
      const q = QUESTIONS[i];
      questionText.textContent = q.q;
      count.textContent = `${i+1}/${QUESTIONS.length}`;

      optionsDiv.innerHTML = "";

      q.options.forEach((text, idx) => {
        const btn = document.createElement("button");
        btn.className = "opt";
        btn.textContent = text;

        btn.onclick = () => pick(idx);

        optionsDiv.appendChild(btn);
      });
    }



    function pick(choiceIndex) {

      const correct = QUESTIONS[i].ans;
      if (choiceIndex === correct) score++;

      if (i < QUESTIONS.length - 1) {
        i++;
        render();
      } else {
        // SAVE RESULT
        localStorage.setItem("iqm_score", score);
        localStorage.setItem("iqm_total", QUESTIONS.length);

        // GO TO RESULTS PAGE
        window.location.href = "./results.html";
      }
    }


    render();
  }



  // -------------------------------
  // PAGE 3: RESULTS PAGE
  // -------------------------------
  if (page === "page-results") {

    const score = Number(localStorage.getItem("iqm_score"));
    const total = Number(localStorage.getItem("iqm_total"));

    document.getElementById("scoreText").textContent = `${score} / ${total}`;

    const pct = Math.round((score / total) * 100);

    if (pct === 100) {
      document.getElementById("message").textContent = "Perfect Score! 🔥";
    } 
    else if (pct >= 75) {
      document.getElementById("message").textContent = "Great Job! 😍";
    } 
    else if (pct >= 40) {
      document.getElementById("message").textContent = "Good try! Keep learning.";
    } 
    else {
      document.getElementById("message").textContent = "Don't worry! Try again 😊";
    }

    document.getElementById("percentText").textContent = pct + "%";

    // Restart
    document.getElementById("restartBtn").onclick = () => {
      localStorage.clear();
      window.location.href = "./index.html";
    };
  }

});
