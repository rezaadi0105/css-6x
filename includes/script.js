let timerId = null;
let jeilbrekExec = false;
const fwVersion = parseVersionFromUA();
const maxUserland = 11.02;

const checkbox = document.getElementById('autoJbInput');
const autoJbText = document.querySelector('.autoJbText');
const autoJbLabel = document.querySelector('.autoJb');
const jbBtn = document.getElementById('jbBtn');
const UAElement = document.getElementById("UA");
const consoleElement = document.getElementById('console');

const storedAutoJb = localStorage.getItem("autoJb");

let autoJbValue = storedAutoJb !== null ? storedAutoJb === "true" : false;

// Show user agent
UAElement.innerText += " " + navigator.userAgent;

// jailbreak execution
if (jbBtn) jbBtn.addEventListener("click", function () {
    executeJb();
});


if (checkbox) checkbox.addEventListener('change', function () {
    localStorage.setItem("autoJb", checkbox.checked);
    autoJbValue = checkbox.checked;
    if (checkbox.checked && !jeilbrekExec) {
        jailbreakCountdown();
        return;
    }
    stopInterval();
});

function parseVersionFromUA() {
    const matches = navigator.userAgent.match(/PlayStation\s+(\d+)[/ ](\d+)\.(\d+)/);
    if (!matches) return;

    const major = matches[2];
    const minorHex = matches[3].padStart(2, '0');
    return `${major}.${minorHex}`;
}


function isFwSupported() {
    return fwVersion >= 6.00 && fwVersion <= 11.02;
}

function stopInterval() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
    if (autoJbText) autoJbText.textContent = "Auto Jeilbrek";
}

function jailbreakCountdown() {
    if (!isFwSupported()) {
        stopInterval();
        return;
    }

    stopInterval();
    let countdown = 5;
    let autoJbPrefix = "Auto Jeilbreking in: ";
    if (autoJbText) autoJbText.textContent = autoJbPrefix + countdown;
    timerId = setInterval(() => {
        countdown--;
        if (autoJbText) autoJbText.textContent = autoJbPrefix + countdown;

        if (countdown < 1) {
            executeJb();
        }
    }, 1000);
}

function executeJb() {
    if (jeilbrekExec) return;

    jeilbrekExec = true;
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
    if (autoJbText) autoJbText.textContent = 'Executing';
    consoleElement.textContent = '';
    main();
}

document.addEventListener("DOMContentLoaded", function () {
    if (checkbox) {
        checkbox.checked = autoJbValue;
        if (autoJbValue && isFwSupported()) {
            jailbreakCountdown();
        }
    }
});