const input=document.querySelector(".input");

function inputHandler(event) {
    console.log(event.target.value);
}

function debounce(callback, delay) {
    let timeid;
    return function(...args) {
        clearTimeout(timeid);
        timeid=setTimeout(()=> {
            callback(...args);
        }, delay);
    };
}

const debounceHandler=debounce(inputHandler, 500);

input.addEventListener("keyup", debounceHandler);