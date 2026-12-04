// --- PAGE 1 LOGIC ---
const arena = document.getElementById("arena");
const btnRight = document.getElementById("btn-right");
const btnWrong = document.getElementById("btn-wrong");
const statusMsg = document.getElementById("status-msg");
const gameCard = document.getElementById("game-card");

if (arena && btnRight && btnWrong) {
  let dodgeCount = 0;

  const taunts = [
    "Oh, I think it was by mistake",
    "huhhhh, is there a chance that u don't???????",
    "Are u for real 🥺🥺🥺",
    "404: Click not found.",
    "Bro really thought that would work 💀"
  ];

  btnRight.style.left = "70px";
  btnRight.style.top = "92px";

  btnWrong.style.left = "360px";
  btnWrong.style.top = "92px";

  function moveButtonRandomly(btn) {
    const maxX = Math.max(10, arena.clientWidth - btn.offsetWidth - 12);
    const maxY = Math.max(10, arena.clientHeight - btn.offsetHeight - 12);

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    btn.style.left = `${randomX}px`;
    btn.style.top = `${randomY}px`;
  }

  btnWrong.addEventListener("mouseenter", () => {
    moveButtonRandomly(btnWrong);
    statusMsg.textContent = taunts[dodgeCount % taunts.length];
    dodgeCount++;
  });

  btnWrong.addEventListener("click", () => {
    moveButtonRandomly(btnWrong);
    statusMsg.textContent = "Whoa, you caught me?! Still wrong!";
    gameCard.classList.remove("shake");
    void gameCard.offsetWidth;
    gameCard.classList.add("shake");
  });

  btnRight.addEventListener("click", () => {
    window.location.href = "next.html";
  });
}

// --- PAGE 2 LOGIC ---
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const confirmBadge = document.getElementById("confirm-badge");
const confirmQuestion = document.getElementById("confirm-question");
const confirmHint = document.getElementById("confirm-hint");
const confirmActions = document.getElementById("confirm-actions");
const finalBox = document.getElementById("final-box");
const confirmStatus = document.getElementById("confirm-status");
const confirmCard = document.getElementById("confirm-card");

if (btnYes && btnNo) {
  let sureStep = 0;

  const extraChecks = [
    {
      badge: "PAGE 2 • CHECK 2 OF 3",
      question: "Are you 100% sure? Like... for real this time?",
      hint: "I'm asking again just in case your finger slipped.",
      status: "Okay, noted. Still clicking yes?"
    },
    {
      badge: "PAGE 2 • CHECK 3 OF 3",
      question: "Last chance! Are you REALLY, REALLY sure you want to read what's next?",
      hint: "This is the final warning before the big reveal.",
      status: "Two 'Yes'es down... one more to go."
    }
  ];

  btnYes.addEventListener("click", () => {
    if (sureStep < extraChecks.length) {
      const current = extraChecks[sureStep];
      confirmBadge.textContent = current.badge;
      confirmQuestion.textContent = current.question;
      confirmHint.textContent = current.hint;
      confirmStatus.textContent = current.status;
      sureStep++;
    } else {
      confirmBadge.textContent = "PAGE 2 • UNLOCKED";
      confirmQuestion.textContent = "Alright, you passed the 'Are You Sure?' test!";
      confirmHint.textContent = "Here is what was waiting for you:";
      confirmActions.style.display = "none";
      confirmStatus.textContent = "";
      finalBox.style.display = "block";
    }
  });

  btnNo.addEventListener("click", () => {
    confirmStatus.textContent = "Smart move. Backing out is always an option 👀";
    confirmCard.classList.remove("shake");
    void confirmCard.offsetWidth;
    confirmCard.classList.add("shake");
  });
}