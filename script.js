for(let i=0;i<100;i++){

const p =
document.createElement("div");

p.className =
"particle";

const size =
Math.random()*8;

p.style.width =
size+"px";

p.style.height =
size+"px";

p.style.left =
Math.random()*100+"%";

p.style.animationDuration =
(5+Math.random()*20)
+"s";

document
.getElementById("particles")
.appendChild(p);

}
const achievements = [];

function unlockAchievement(name){

if(
achievements.includes(name)
) return;

achievements.push(name);

const popup =
document.createElement("div");

popup.className =
"achievement";

popup.innerHTML =
"🏆 "+name;

document.body.appendChild(
popup
);

setTimeout(()=>{

popup.remove();

},3000);

}
function updateRank(){

let rank =
"Copper Researcher";

if(score >= 100)
rank =
"Bronze Analyst";

if(score >= 200)
rank =
"Silver Strategist";

if(score >= 300)
rank =
"Gold Operator";

if(score >= 400)
rank =
"Platinum Operator";

if(score >= 500)
rank =
"Diamond Specialist";

if(score >= 650)
rank =
"Champion";

if(score >= 750)
rank =
"One In A Krillion";

document
.getElementById(
"playerRank"
)
.innerText =
rank;

}
document.body.className =
question.category.toLowerCase();
