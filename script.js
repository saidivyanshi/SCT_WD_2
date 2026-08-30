const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const lapsContainer = document.getElementById("laps");
const lapCount = document.getElementById("lapCount");
const emptyMessage = document.getElementById("emptyMessage");

// Stopwatch variables
let startTime = 0;
let elapsedTime = 0;

let timer = null;
let running = false;

let lapStartTime = 0;
let lapNumber = 0;

// Format Time

function formatTime(time) {
  const milliseconds = time % 1000;

  const totalSeconds = Math.floor(time / 1000);

  const hours = Math.floor(totalSeconds / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "." +
    String(milliseconds).padStart(3, "0")
  );
}

// Update Display

function updateDisplay() {
  elapsedTime = Date.now() - startTime;

  display.textContent = formatTime(elapsedTime);
}

// Start Stopwatch

function startStopwatch() {
  if (running) {
    return;
  }

  // Continue from previous elapsed time
  startTime = Date.now() - elapsedTime;

  // Continue lap timing
  lapStartTime = Date.now() - elapsedTime;

  timer = setInterval(updateDisplay, 10);

  running = true;

  // Update button
  startBtn.textContent = "▶ Running";

  startBtn.disabled = true;
}

// Pause Stopwatch

function pauseStopwatch() {
  if (!running) {
    return;
  }

  clearInterval(timer);

  elapsedTime = Date.now() - startTime;

  display.textContent = formatTime(elapsedTime);

  running = false;

  // Enable start button
  startBtn.textContent = "▶ Resume";

  startBtn.disabled = false;
}

// Reset Stopwatch

function resetStopwatch() {
  clearInterval(timer);

  elapsedTime = 0;
  startTime = 0;

  lapStartTime = 0;
  lapNumber = 0;

  running = false;

  // Reset display
  display.textContent = "00:00:00.000";

  // Reset start button
  startBtn.textContent = "▶ Start";
  startBtn.disabled = false;

  // Remove all laps
  lapsContainer.innerHTML = `
        <tr id="emptyMessage">
            <td colspan="3" class="text-center text-muted">
                No laps recorded yet
            </td>
        </tr>
    `;

  // Reset lap counter
  lapCount.textContent = "0 laps";
}

// Record Lap

function recordLap() {
  // Lap only works while stopwatch is running
  if (!running) {
    return;
  }

  const currentTime = Date.now();

  // Total stopwatch time
  const totalTime = currentTime - startTime;

  // Individual lap time
  const lapTime = currentTime - lapStartTime;

  lapNumber++;

  // Remove empty message
  const emptyRow = document.getElementById("emptyMessage");

  if (emptyRow) {
    emptyRow.remove();
  }

  // Create table row
  const row = document.createElement("tr");

  row.innerHTML = `
        <td class="lap-number">
            Lap ${lapNumber}
        </td>

        <td>
            ${formatTime(lapTime)}
        </td>

        <td>
            ${formatTime(totalTime)}
        </td>
    `;

  // Add newest lap at the top
  lapsContainer.prepend(row);

  // Update lap starting point
  lapStartTime = currentTime;

  // Update lap count
  lapCount.textContent = `${lapNumber} ${lapNumber === 1 ? "lap" : "laps"}`;
}

// Button Events

startBtn.addEventListener("click", startStopwatch);

pauseBtn.addEventListener("click", pauseStopwatch);

lapBtn.addEventListener("click", recordLap);

resetBtn.addEventListener("click", resetStopwatch);

// Keyboard Shortcuts

document.addEventListener("keydown", function (event) {
  // Space = Start / Pause
  if (event.code === "Space") {
    event.preventDefault();

    if (running) {
      pauseStopwatch();
    } else {
      startStopwatch();
    }
  }

  // L = Lap
  if (event.key.toLowerCase() === "l") {
    recordLap();
  }

  // R = Reset
  if (event.key.toLowerCase() === "r") {
    resetStopwatch();
  }
});
