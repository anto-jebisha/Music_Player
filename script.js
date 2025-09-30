// --------- Variables ---------
var numberOfButtons = document.querySelectorAll(".drum").length;
var content1 = [];
var tempo = 500;
var loopInterval;
var metronomeOn = false;
var lastKeyTime = 0;
var liveRecord = [];

// --------- Event Listeners for Drum Buttons ---------
for (let i = 0; i < numberOfButtons; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    handleInput(this.innerHTML);
  });
}

// --------- Keypress Listener ---------
document.addEventListener("keypress", (event) => {
  handleInput(event.key);
});

// --------- Handle Input (Button or Keypress) ---------
function handleInput(key){
  let currentTime = Date.now();
  if(lastKeyTime) liveRecord.push({key:key, time: currentTime - lastKeyTime});
  else liveRecord.push({key:key, time: 0});
  lastKeyTime = currentTime;

  content1.push(key);
  makeSound(key);
  buttonAnimation(key);
  flashScreen();
}

// --------- Play Sound Function ---------
function makeSound(key) {
  switch (key) {
    case "w": new Audio('sounds/tom-1.mp3').play(); break;
    case "a": new Audio('sounds/tom-2.mp3').play(); break;
    case "s": new Audio('sounds/tom-3.mp3').play(); break;
    case "d": new Audio('sounds/tom-4.mp3').play(); break;
    case "j": new Audio('sounds/snare.mp3').play(); break;
    case "k": new Audio('sounds/crash.mp3').play(); break;
    case "l": new Audio('sounds/kick-bass.mp3').play(); break;
    default: break;
  }
}

// --------- Button Animation ---------
function buttonAnimation(currentKey) {
  var activeButton = document.querySelector("." + currentKey);
  if (activeButton) {
    activeButton.classList.add("pressed");
    setTimeout(() => activeButton.classList.remove("pressed"), 100);
  }
}

// --------- Flash Screen ---------
function flashScreen(){
  document.body.style.backgroundColor = "#b690e7ff";
  setTimeout(() => document.body.style.backgroundColor = document.body.classList.contains("dark-mode") ? "black" : "rgba(238, 190, 216, 1)", 100);
}

// --------- Tempo Slider ---------
var tempoSlider = document.getElementById("tempo");
var tempoValue = document.getElementById("tempoValue");
tempoSlider.addEventListener("input", function () {
  tempo = this.value;
  tempoValue.innerText = tempo + " ms (" + getBPM(tempo) + " BPM)";
});
function getBPM(ms){ return Math.round(60000 / ms); }

// --------- Export & Play Rhythm ---------
document.querySelector(".exp").addEventListener("click", function () {
  if(content1.length === 0) { alert("Record some beats first!"); return; }
  let pattern = content1.join("");
  alert("Copy This: " + pattern);
  localStorage.setItem("savedRhythm", pattern);
  playPattern(content1);
});

// --------- Import Rhythm ---------
document.querySelector(".imp").addEventListener("click", function () {
  let inputPattern = prompt("Enter rhythm pattern (e.g., wasdjkl) or leave blank for saved rhythm:");
  if(!inputPattern) inputPattern = localStorage.getItem("savedRhythm");
  if(!inputPattern) { alert("No rhythm available to play!"); return; }
  playPattern(inputPattern);
});

// --------- Random Beat Generator ---------
document.querySelector(".random").addEventListener("click", function () {
  let keys = ["w","a","s","d","j","k","l"];
  let patternLength = 8;
  let pattern = [];
  for(let i=0;i<patternLength;i++) pattern.push(keys[Math.floor(Math.random()*keys.length)]);
  playPattern(pattern, 400);
});

// --------- Clear Rhythm ---------
document.querySelector(".clear").addEventListener("click", function(){
  content1 = [];
  liveRecord = [];
  lastKeyTime = 0;
  alert("Rhythm cleared!");
});

// --------- Light/Dark Mode ---------
document.querySelector(".mode").addEventListener("click", function(){
  document.body.classList.toggle("dark-mode");
});

// --------- Loop / Drum Roll ---------
document.querySelector(".loop").addEventListener("click", function(){
  if(content1.length===0){ alert("Record some beats first!"); return;}
  loopInterval = setInterval(()=> playPattern(content1), content1.length*tempo);
});
document.querySelector(".stopLoop").addEventListener("click", function(){
  clearInterval(loopInterval);
});

// --------- Play Pattern Function ---------
function playPattern(pattern, customTempo){
  let delay = 0;
  let ms = customTempo || tempo;
  for(let i=0;i<pattern.length;i++){
    setTimeout(()=>{
      makeSound(pattern[i]);
      buttonAnimation(pattern[i]);
      flashScreen();
    }, delay);
    delay += ms;
  }
}

// --------- Keyboard Shortcuts ---------
document.addEventListener("keydown", function(event){
  switch(event.key){
    case "r": document.querySelector(".random").click(); break;
    case "e": document.querySelector(".exp").click(); break;
    case "i": document.querySelector(".imp").click(); break;
    case "c": document.querySelector(".clear").click(); break;
  }
});
