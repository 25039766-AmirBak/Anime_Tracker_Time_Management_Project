const timeElement = document.getElementById('time');
const modeLabelElement = document.getElementById('modeLabel');
const progressCircle = document.getElementById('progressCircle');
const timerRing = document.getElementById('timerRing');
const timerStatus = document.getElementById('timerStatus');
const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const resetButton = document.getElementById('reset');
const sessionCountElement = document.getElementById('sessionCount');

const WORK_DURATION_SECONDS = 25 * 60;
const BREAK_DURATION_SECONDS = 5 * 60;
const RING_CIRCUMFERENCE = 2 * Math.PI * 96;
const STORAGE_KEY_SESSION_COUNT = 'pomodoroCompletedWorkSessions';

let timerId = null;
let timeLeft = WORK_DURATION_SECONDS;
let endTime = null;
let phase = 'work';
let sessionCount = loadSessionCount();

function loadSessionCount() {
  const savedValue = Number(localStorage.getItem(STORAGE_KEY_SESSION_COUNT));
  return Number.isInteger(savedValue) && savedValue >= 0 ? savedValue : 0;
}

function updateSessionCount() {
  sessionCountElement.textContent = String(sessionCount);
  localStorage.setItem(STORAGE_KEY_SESSION_COUNT, String(sessionCount));
}

function updateDisplay() {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');
  timeElement.textContent = `${minutes}:${seconds}`;

  const duration = phase === 'work' ? WORK_DURATION_SECONDS : BREAK_DURATION_SECONDS;
  const progress = timeLeft / duration;
  progressCircle.style.strokeDasharray = String(RING_CIRCUMFERENCE);
  progressCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - progress));
  modeLabelElement.textContent = phase === 'work' ? 'Focus' : 'Break';
  timerRing.classList.toggle('is-break', phase === 'break');
}

function stopInterval() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  if (timerId !== null) {
    return;
  }

  endTime = Date.now() + timeLeft * 1000;
  timerStatus.textContent = phase === 'work' ? "You've got this. Stay in the zone." : 'Take a moment to recharge.';
  startButton.disabled = true;
  pauseButton.disabled = false;
  timerId = window.setInterval(tick, 250);
}

function pauseTimer() {
  if (timerId === null) {
    return;
  }

  timeLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  stopInterval();
  updateDisplay();
  startButton.disabled = false;
  pauseButton.disabled = true;
  timerStatus.textContent = "Paused. Pick it up whenever you're ready.";
}

function resetTimer() {
  stopInterval();
  phase = 'work';
  timeLeft = WORK_DURATION_SECONDS;
  endTime = null;
  startButton.disabled = false;
  pauseButton.disabled = true;
  timerStatus.textContent = 'Ready when you are.';
  updateDisplay();
}

function tick() {
  timeLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  updateDisplay();

  if (timeLeft > 0) {
    return;
  }

  if (phase === 'work') {
    sessionCount += 1;
    updateSessionCount();
    phase = 'break';
    timeLeft = BREAK_DURATION_SECONDS;
    timerStatus.textContent = 'Focus session complete. Enjoy your break!';
  } else {
    phase = 'work';
    timeLeft = WORK_DURATION_SECONDS;
    timerStatus.textContent = 'Break complete. Ready for another focus session?';
  }

  endTime = Date.now() + timeLeft * 1000;
  updateDisplay();
}

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);

sessionCountElement.textContent = String(sessionCount);
updateDisplay();
