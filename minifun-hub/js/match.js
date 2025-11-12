let firstCard = null;
let lock = false;
let score = 0;
const board = document.getElementById("board");
const triesEl = document.getElementById("tries");
const scoreEl = document.createElement("div");
scoreEl.className = "score";
scoreEl.textContent = "점수: 0";
document.querySelector(".hud").appendChild(scoreEl);

const colors = ["#f43f5e","#f97316","#22c55e","#3b82f6","#a855f7","#14b8a6"];
let cards = [...colors, ...colors]
  .sort(() => Math.random() - 0.5)
  .map(color => createCard(color));

function createCard(color){
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="face front"></div>
    <div class="face back" style="background:${color}"></div>`;
  card.dataset.color = color;
  card.addEventListener("click", flipCard);
  return card;
}

cards.forEach(c => board.appendChild(c));

function flipCard(e){
  if(lock) return;
  const card = e.currentTarget;
  if(card === firstCard || card.classList.contains("flip")) return;
  card.classList.add("flip");

  if(!firstCard){ firstCard = card; return; }

  lock = true;
  setTimeout(() => {
    if(card.dataset.color === firstCard.dataset.color){
      score += 10;
      card.style.pointerEvents = firstCard.style.pointerEvents = "none";
      playSound("ok");
    } else {
      score -= 2;
      card.classList.remove("flip");
      firstCard.classList.remove("flip");
      playSound("clk");
    }
    scoreEl.textContent = `점수: ${score}`;
    firstCard = null;
    lock = false;
  }, 700);
}

function playSound(id){
  document.getElementById(id).currentTime = 0;
  document.getElementById(id).play();
}
