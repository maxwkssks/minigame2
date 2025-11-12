const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);
canvas.width = 600;
canvas.height = 400;

let score = 0;
let player = { x: 280, y: 360, w: 40, h: 20 };
let items = [];
let keys = {};

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function spawnItem(){
  const type = Math.random() < 0.7 ? "apple" : "bomb";
  items.push({
    x: Math.random()*560, y: 0,
    w: 20, h: 20,
    type, speed: 2 + Math.random()*2
  });
}

function draw(){
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  // Player
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // Items
  items.forEach(i=>{
    ctx.fillStyle = i.type === "apple" ? "#22c55e" : "#ef4444";
    ctx.beginPath();
    ctx.arc(i.x+10, i.y+10, 10, 0, Math.PI*2);
    ctx.fill();
  });

  ctx.fillStyle = "white";
  ctx.fillText(`점수: ${score}`, 10, 20);
}

function update(){
  if(keys["ArrowLeft"]) player.x -= 5;
  if(keys["ArrowRight"]) player.x += 5;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  items.forEach(i => i.y += i.speed);

  // 충돌 체크
  items.forEach((i, idx) => {
    if(i.y > canvas.height){
      items.splice(idx,1);
    }
    if(i.x < player.x + player.w && i.x + i.w > player.x &&
       i.y < player.y + player.h && i.y + i.h > player.y){
        if(i.type === "apple") score += 5;
        else score -= 10;
        items.splice(idx,1);
    }
  });
}

setInterval(spawnItem, 800);
function loop(){
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();
