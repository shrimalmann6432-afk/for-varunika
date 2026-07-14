// ===============================
// SELECT ELEMENTS
// ===============================

const startBtn = document.getElementById("startBtn");
const container = document.querySelector(".container");

// ===============================
// LOVE LETTER
// ===============================

startBtn.addEventListener("click", openLetter);

function openLetter(){

container.classList.add("fade");

container.innerHTML=`

<h2>💌 Dear Varunika ❤️</h2>

<p id="typing"></p>

`;

const message=`Dear Varunika,

I never imagined that someone could become so special to me in such a beautiful way.

Every conversation with you makes me smile.

Every little moment with you feels precious.

You bring peace to my heart and happiness to my day.

Today I just want to tell you something...

❤️`;

let i=0;

function typeWriter(){

if(i<message.length){

document.getElementById("typing").innerHTML+=message.charAt(i);

i++;

setTimeout(typeWriter,35);

}
else{

setTimeout(showQuestion,1200);

}

}

typeWriter();

}
// ===============================
// PROPOSAL PAGE
// ===============================

function showQuestion(){

container.classList.remove("fade");
container.classList.add("fade");

container.innerHTML=`

<h1>Will You Be My Girlfriend? ❤️</h1>

<p class="text">
No pressure at all...
Whatever your answer is,
I'll always respect it. ❤️
</p>

<div class="btn-box">

<button id="yesBtn">Yes 💖</button>

<button id="noBtn">No 😅</button>

</div>

`;

const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");

const noMessages=[

"No 😅",

"Are you sure? 🥺",

"Think Again ❤️",

"Please... 🥹",

"One More Chance 🌹",

"Don't Break My Heart 💔",

"Only YES Left 😭❤️"

];

let clickCount=0;


// Desktop
noBtn.addEventListener("mouseenter",moveNoButton);

// Mobile
noBtn.addEventListener("touchstart",(e)=>{

e.preventDefault();

moveNoButton();

});


function moveNoButton() {

    if (clickCount < noMessages.length) {
        noBtn.innerText = noMessages[clickCount];
        clickCount++;
    }

    // Container ke andar hi move hoga
    const containerRect = container.getBoundingClientRect();

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const padding = 15;

    const minX = containerRect.left + padding;
    const maxX = containerRect.right - btnWidth - padding;

    const minY = containerRect.top + padding;
    const maxY = containerRect.bottom - btnHeight - padding;

    const randomX = Math.random() * (maxX - minX) + minX;
    const randomY = Math.random() * (maxY - minY) + minY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}


yesBtn.addEventListener("click",showFinalPage);

}
// ===============================
// FINAL PAGE
// ===============================

function showFinalPage(){

container.classList.remove("fade");
container.classList.add("fade");

container.innerHTML=`

<h1>She Said YES!! ❤️</h1>

<img src="images/bouquet.png" class="bouquet-img" alt="Bouquet">

<h2>Dear Varunika 🌹</h2>

<p id="typing">

Thank you for saying YES. ❤️

I promise to always respect you,
support you, and make you smile.

No matter where life takes us,
you will always be someone very special to me.

I hope this is the beginning of
a beautiful journey together.

❤️ I Love You Forever ❤️

</p>

<div style="margin-top:25px;font-size:18px;color:#ff2d75;">
Made with ❤️ by Mann
</div>

`;

startHeartRain();
startConfetti();

}

// ===============================
// HEART RAIN
// ===============================

function startHeartRain(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

const items=["❤️","💖","💕","💗","💘","🌹"];

heart.innerHTML=items[Math.floor(Math.random()*items.length)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

},250);

}

// ===============================
// CONFETTI
// ===============================

function startConfetti(){

for(let i=0;i<120;i++){

const piece=document.createElement("div");

piece.style.position="fixed";
piece.style.top="-20px";
piece.style.left=Math.random()*100+"vw";

piece.style.width="8px";
piece.style.height="14px";

const colors=[
"#ff4d88",
"#ffb3c6",
"#ffd166",
"#7bdff2",
"#b8f2e6",
"#cdb4db"
];

piece.style.background=
colors[Math.floor(Math.random()*colors.length)];

piece.style.borderRadius="3px";

piece.style.zIndex="9999";

piece.style.transition="transform 4s linear, top 4s linear";

document.body.appendChild(piece);

setTimeout(()=>{

piece.style.top="110vh";

piece.style.transform=
`rotate(${Math.random()*720}deg)`;

},50);

setTimeout(()=>{

piece.remove();

},4500);

}

}