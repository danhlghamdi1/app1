let letter = document.getElementById("letter");
let dropZone = document.getElementById("dropZone");
let gameArea = document.getElementById("gameArea");
let message = document.getElementById("message");

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

let currentType = "alif";
let insideZone = false;

/* =========================
   🎯 توسيط الحرف
========================= */
function setCenter(){
    let area = gameArea.getBoundingClientRect();

    letter.style.left = (area.width / 2 - letter.offsetWidth / 2) + "px";
    letter.style.top = (area.height / 2 - letter.offsetHeight / 2) + "px";
}

/* =========================
   ✨ تشغيل الأنيميشن مرة واحدة
========================= */
function runAnimation(type){

    letter.classList.remove("animate-up","animate-down","animate-spin");

    void letter.offsetWidth; // إعادة تشغيل الحركة

    if(type === "fatha"){
        letter.classList.add("animate-up");
    }

    if(type === "kasra"){
        letter.classList.add("animate-down");
    }

    if(type === "damma"){
        letter.classList.add("animate-spin");
    }
}

/* =========================
   🔤 تغيير الحركة
========================= */
function changeLetter(type){

    currentType = type;

    if(type === "fatha"){
        letter.src = "alif-normal.png";
    }

    if(type === "kasra"){
        letter.src = "alif-down.png";
    }

    if(type === "damma"){
        letter.src = "alif-up.png";
    }

    playSound(type);
    runAnimation(type);
    setCenter();
}

/* =========================
   🖐️ بداية السحب
========================= */
function startDrag(x,y){

    isDragging = true;

    let rect = letter.getBoundingClientRect();

    offsetX = x - rect.left;
    offsetY = y - rect.top;

    playSound(currentType); // يبدأ الصوت
}

/* =========================
   👆 أثناء السحب
========================= */
function drag(x,y){

    if(!isDragging) return;

    let area = gameArea.getBoundingClientRect();

    let newX = x - offsetX - area.left;
    let newY = y - offsetY - area.top;

    letter.style.left = newX + "px";
    letter.style.top = newY + "px";

    checkZone();
}

/* =========================
   🛑 نهاية السحب
========================= */
function stopDrag(){

    if(!isDragging) return;

    isDragging = false;

    stopSound(); // 🔥 إيقاف الصوت

    letter.style.transition = "all 0.3s ease";

    if(insideZone){
        snapToZone();
        success();
    } else {
        setCenter();
    }
}

/* =========================
   📦 تثبيت داخل الصندوق
========================= */
function snapToZone(){

    let area = gameArea.getBoundingClientRect();
    let zone = dropZone.getBoundingClientRect();

    let x = zone.left - area.left + (zone.width/2) - (letter.offsetWidth/2);
    let y = zone.top - area.top + (zone.height/2) - (letter.offsetHeight/2);

    letter.style.left = x + "px";
    letter.style.top = y + "px";
}

/* =========================
   📍 التحقق من الدخول
========================= */
function checkZone(){

    let l = letter.getBoundingClientRect();
    let z = dropZone.getBoundingClientRect();

    insideZone =
        l.left < z.right &&
        l.right > z.left &&
        l.top < z.bottom &&
        l.bottom > z.top;
}

/* =========================
   🎉 نجاح
========================= */
function success(){

    message.innerText = "أحسنت! ⭐";
    playSuccess();

    let z = dropZone.getBoundingClientRect();

    for(let i=0;i<10;i++){
        let star = document.createElement("div");
        star.innerHTML = "⭐";
        star.classList.add("star");

        star.style.left = (z.left + Math.random()*z.width) + "px";
        star.style.top = (z.top + Math.random()*z.height) + "px";

        document.body.appendChild(star);

        setTimeout(()=>star.remove(),600);
    }

    setTimeout(()=> message.innerText = "",1500);
}

/* =========================
   🖱️ Mouse Events
========================= */
letter.addEventListener("mousedown", e=>{
    startDrag(e.clientX,e.clientY);
});

document.addEventListener("mousemove", e=>{
    drag(e.clientX,e.clientY);
});

document.addEventListener("mouseup", stopDrag);

/* =========================
   📱 Touch Events
========================= */
letter.addEventListener("touchstart", e=>{
    startDrag(e.touches[0].clientX,e.touches[0].clientY);
});

document.addEventListener("touchmove", e=>{
    drag(e.touches[0].clientX,e.touches[0].clientY);
});

document.addEventListener("touchend", stopDrag);

/* =========================
   🚀 تشغيل أولي
========================= */
window.onload = ()=>{
    setCenter();
};