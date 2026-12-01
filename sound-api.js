// Interactive Sound API
// Provides the following features:
// Play/Pause, Recording and Playback.

var audioElements = {};
var isRecording = false;
var recordedEvents = [];
var recordStartTime = null;
let isPlaying = false;
// --- Feature: Play / Pause ---

// The parameter file is the file path of the sound
function play(file, whoIsPlaying) {
  var audio = audioElements[file];
  if (!audio) {
    audio = new Audio(file);
    audioElements[file] = audio;
  }

  audio.currentTime = 0;
  audio.play();
  // We added this variable and event listener to play the sounds again and again.
  isPlaying = true;
  audio.addEventListener("ended", function() {
    isPlaying = false;
    if(whoIsPlaying === "tree") {
      treeFound = false;
    }
    else if(whoIsPlaying === "rudolph") {
      rudolphFound = false;
    }
    else if(whoIsPlaying === "sleigh") {
      sleighFound = false;
    }
  })
  // --- end ---

  if (isRecording) {
    var time = performance.now() - recordStartTime;
    recordedEvents.push({ file: file, time: time });
  }
}

// The parameter file is the file path of the sound
function pause(file) {
  var audio = audioElements[file];
  if (audio) audio.pause();
}

// --- Feature: Recording ---

function startRecording() {
  isRecording = true;
  recordedEvents = [];
  recordStartTime = performance.now();
}

// We added this to stop the audio recording from only recording which sounds were played, and not when it stopped
var recordingLength = 0;

// Returns the recorded events: [{ file, time }, ...], needed to save different recordings
function stopRecording() {
  isRecording = false;
  // This too, to allow the recording to stop at the apropriate time
  recordingLength = performance.now() - recordStartTime;
  audioStop();
  return recordedEvents;
}

// --- Feature: Playback ---

// events defaults to the last recording made
function playRecording(events) {
  if (!events) {
    events = recordedEvents;
  }

  audioStop()
  
  for (var i = 0; i < events.length; i++) {
    scheduleEvent(events[i]);
  }

  // This too for stopping the recording
  if (events.length > 0) {
    setTimeout(audioStop, recordingLength)
  }
}

// Schedules a single recorded event; kept as its own function so the
// loop variable in playRecording is not captured by the setTimeout closure
function scheduleEvent(event) {
  setTimeout(function () {
    play(event.file);
  }, event.time);
}



// This is entirely our own code from here on out:
let myBody = document.querySelector('body');
let heading = document.querySelector('h1');
let recordButton = document.getElementById('record');
let playRecordingButton = document.getElementById('play');

recordButton.addEventListener('click', checkRecording)
playRecordingButton.addEventListener('click', function() {
  playRecording()
})

function checkRecording() {
  if (isRecording === true) {
      stopRecording();
      recordButton.innerText = "Record sounds!"
  }
  else {
      startRecording();
      recordButton.innerText = "Stop recording!"
  }
}

function audioStop() {
  for (var file in audioElements) {
    var audio = audioElements[file];
    audio.pause();
    audio.currentTime = 0;
  }

  if (light === "on") {
    xmasTree.innerText = "🌲";
    light = "off";
    myButton.innerText = "Goodnight!";
    myBody.style.backgroundImage = 'url("images/day_background.png")';
    heading.style.color = "green"
    pause("audios/carol_of_the_bells.mp3");
    stopShootingStars();
    rightSidebarText.removeChild(starCounterP);
  }
  isPlaying = false;
  treeFound = false;
  sleighFound = false;
  rudolphFound = false;
}

let xmasTree = document.getElementById('xmasTree');
let rudolph = document.getElementById('rudolph');
let sleigh = document.getElementById('sleigh');
let santa = document.getElementById('santa')

santa.addEventListener("mouseover", alerting);
function alerting(event) {
    play("audios/hohoho.mp3")
}
let x = window.innerWidth / 2;
let y = 100;
let moveSpeed = 20;

document.addEventListener("keydown", moveSanta);
function moveSanta(event) {
    if(event.key === "s" || event.key === "S" ) {
        y += moveSpeed;
    }
    else if(event.key === "w" || event.key === "W") {
        y -= moveSpeed;
    }
    else if(event.key === "a" || event.key === "A") {
        x -= moveSpeed;
    }
    else if(event.key === "d" || event.key === "D") {
        x += moveSpeed;
    }
    santa.style.left = x + "px";
    santa.style.top = y + "px";
    checkCollision();
}

let treeFound = false;
let sleighFound = false;
let rudolphFound = false;
let sleighString = "sleigh";
let treeString = "tree";
let rudolphString = "rudolph";

function checkCollision() {
    let santaRect = santa.getBoundingClientRect();
    let sleighRect = sleigh.getBoundingClientRect();
    let xmasTreeRect = xmasTree.getBoundingClientRect();
    let rudolphRect = rudolph.getBoundingClientRect();

    if(
      santaRect.left < sleighRect.right &&
      santaRect.right > sleighRect.left &&
      santaRect.top < sleighRect.bottom &&
      santaRect.bottom > sleighRect.top &&
      sleighFound === false
    )
    {
      sleighFound = true;
      play("audios/sleigh.mp3", sleighString);
    }
    else if (
      santaRect.left < xmasTreeRect.right &&
      santaRect.right > xmasTreeRect.left &&
      santaRect.top < xmasTreeRect.bottom &&
      santaRect.bottom > xmasTreeRect.top &&
      treeFound === false
    )
    {
      treeFound = true;
      play("audios/xmasTree.mp3", treeString);
    }
    else if(
      santaRect.left < rudolphRect.right &&
      santaRect.right > rudolphRect.left &&
      santaRect.top < rudolphRect.bottom &&
      santaRect.bottom > rudolphRect.top &&
      rudolphFound === false
    )
    {
      rudolphFound = true;
      play("audios/reindeer.mp3", rudolphString);
    }
}

let myButton = document.getElementById('xmasLight');
let light = "off";
let rightSidebarText = document.getElementById('rightSidebarText');

myButton.addEventListener("click", turnOnLight)
function turnOnLight() {
    if(light === "off") {
        xmasTree.innerText = "🎄";
        light = "on"
        myButton.innerText = "Goodmorning!";
        heading.style.color = "rgb(232, 183, 23)";
        myBody.style.backgroundImage = 'url("images/night_background.png")';
        play("audios/carol_of_the_bells.mp3");
        startShootingStars();
        starCounterP = document.createElement('p');
        starCounterP.innerText = "Stars caught: 0";
        rightSidebarText.appendChild(starCounterP);
    }
    else {
        xmasTree.innerText = "🌲";
        light = "off";
        myButton.innerText = "Goodnight!";
        myBody.style.backgroundImage = 'url("images/day_background.png")';
        heading.style.color = "green"
        pause("audios/carol_of_the_bells.mp3");
        stopShootingStars();
        rightSidebarText.removeChild(starCounterP);
    }
}

let stars = [];
let starMaker = null;  
let starsCaught = 0; 
let starCounterP = null;

function startShootingStars() {
    starMaker = setInterval(makeStar, 2000);
}

function makeStar() {
    let star = document.createElement("div");
    star.innerText = "✧";
    star.style.color = "gold";
    star.style.position = "absolute";
    star.style.fontSize = "3rem";
    star.style.left = Math.random() * (window.innerWidth - 320) + 160 + "px";
    star.style.top = "-50px";                    
    star.dataset.vx = (Math.random() * 4 - 2);
    star.dataset.vy = 4;
    document.getElementById("mainContent").appendChild(star);
    stars.push(star);
    star.fallTimer = setInterval(function() {
        moveStar(star);
    }, 20);
}

function moveStar(star) {
    let x = parseFloat(star.style.left) + parseFloat(star.dataset.vx);
    let y = parseFloat(star.style.top) + parseFloat(star.dataset.vy);
    star.style.left = x + "px";
    star.style.top = y + "px";

    let starRect = star.getBoundingClientRect();
    let santaRect = santa.getBoundingClientRect();
    if (
        starRect.left < santaRect.right &&
        starRect.right > santaRect.left &&
        starRect.top < santaRect.bottom &&
        starRect.bottom > santaRect.top
    ) {
        play("audios/star.mp3");
        removeStar(star);
        starsCaught ++;
        updateStarCounter();
        return;
    }

    if (y > window.innerHeight - 70 || x > window.innerWidth - 70) {
        removeStar(star);
    }
}

function updateStarCounter() {
  if(starCounterP) {
    starCounterP.innerText = "Stars caught: " + starsCaught;
  }
}

function removeStar(star) {
    clearInterval(star.fallTimer);
    star.remove();
    stars = stars.filter(function(s) { return s !== star; });
}

function stopShootingStars() {
    clearInterval(starMaker);
    stars.forEach(removeStar);   // sweep up any stragglers when day comes
    stars = [];
}

