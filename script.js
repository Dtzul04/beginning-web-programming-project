let visitorName = prompt("Hello! What's your name?");

alert("Welcome to my website, " + visitorName + "!");

let mainTitle = document.getElementById("main-title");
mainTitle.innerHTML += `<p>Glad to have you here, ${visitorName}!</p>`;