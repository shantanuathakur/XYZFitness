
  
var countDownDate = new Date("Jun 5, 2022 15:37:25").getTime();
 
var x = setInterval(function() {
 
  var now = new Date().getTime();
 
  var distance = countDownDate - now;
 
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);
 
  document.getElementById("demo").innerHTML = days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";
 
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("demo").innerHTML = "EXPIRED";
  }
}, 1000); 

// Get elements
const modal = document.getElementById("myModal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.querySelector(".close-btn");

// Open modal on click
openBtn.onclick = function() {
  modal.style.display = "block";
}

// Close modal when clicking 'X'
closeBtn.onclick = function() {
  modal.style.display = "none";
}

// Close modal if user clicks outside of the box
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}