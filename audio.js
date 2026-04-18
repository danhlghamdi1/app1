const sounds = {
    alif: new Audio("alif.mp3"),
    fatha: new Audio("fatha.mp3"),
    kasra: new Audio("kasra.mp3"),
    damma: new Audio("damma.mp3"),
    success: new Audio("success.mp3")
};

let isDraggingSound = false;
let currentSoundType = null;

/* تشغيل صوت مستمر لكن بدون تكرار سريع */
function playSound(type){

    let s = sounds[type];
    if(!s) return;

    currentSoundType = type;

    // إذا أول مرة تشغيل
    if(!isDraggingSound){
        isDraggingSound = true;
        loopSound();
    }
}

/* 🔥 حلقة ذكية */
function loopSound(){

    if(!isDraggingSound) return;

    let s = sounds[currentSoundType];
    if(!s) return;

    s.currentTime = 0;
    s.play();

    // لما يخلص يعيد نفسه
    s.onended = ()=>{
        if(isDraggingSound){
            loopSound();
        }
    };
}

/* إيقاف الصوت */
function stopSound(){
    isDraggingSound = false;

    for(let key in sounds){
        sounds[key].pause();
        sounds[key].currentTime = 0;
    }
}

function playSuccess(){
    stopSound();
    let s = sounds.success;
    s.currentTime = 0;
    s.play();
}