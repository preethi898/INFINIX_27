// Welcome Message
window.onload = function() {
    console.log("Welcome to INFINIX '27!");
};

// Registration Form
document.querySelector(".registration-form").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your registration is submitted successfully!");

});
// Countdown Timer

const eventDate = new Date("January 4, 2027 10:00:00").getTime();

setInterval(function() {

    const now = new Date().getTime();
    const difference = eventDate - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);
// Event Details Popup

function openPopup(title, description) {
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupDescription").innerText = description;
    document.getElementById("eventPopup").style.display = "flex";
}

function closePopup() {
    document.getElementById("eventPopup").style.display = "none";
}