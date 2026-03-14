const currentTime = document.querySelector(".para");
const parent = document.querySelector(".btn-container");

let seconds = 0,
  minutes = 0,
  hours = 0,
  timeid;

function displayTime(hours, minutes, seconds) {
  currentTime.innerText = `${hours < 10 ? `0${hours}` : hours} : ${minutes < 10 ? `0${minutes}` : minutes} : ${seconds < 10 ? `0${seconds}` : seconds}`;
}

function handleButtonClick(event) {
  const button = event.target.name;

  if (button === "start") {
    clearInterval(timeid);
    timeid = setInterval(() => {
      seconds++;
      if (seconds > 59) {
        seconds = 0;
        minutes++;
        if (minutes > 59) {
          minutes = 0;
          hours++;
        }
      }
      displayTime(hours, minutes, seconds);
    }, 1000);
  }
  if (button === "stop") {
    clearInterval(timeid);
  }
  if (button === "reset") {
    clearInterval(timeid);
    hours = minutes = seconds = 0;
    displayTime(hours, minutes, seconds);
  }
}

parent.addEventListener("click", handleButtonClick);
