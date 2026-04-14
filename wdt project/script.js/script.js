let selectedRating = 0;
const button = document.getElementById("submitBtn");
const stars = document.querySelectorAll("#starRating span");
const text = document.getElementById("ratingText");


stars.forEach(star => {

  
  star.addEventListener("mouseover", () => {
    highlightStars(star.dataset.value);
  });

 
  star.addEventListener("mouseout", () => {
    highlightStars(selectedRating);
  });

  
  star.addEventListener("click", () => {
    selectedRating = star.dataset.value;
    text.innerText = getRatingText(selectedRating);
  });

});

star.addEventListener("click", () => {
  selectedRating = star.dataset.value;
  text.innerText = getRatingText(selectedRating);

  button.disabled = false; // ✅ ENABLE BUTTON
});

function highlightStars(rating) {
  stars.forEach(star => {
    star.classList.toggle("active", star.dataset.value <= rating);
  });
}


function getRatingText(rating) {
  switch (parseInt(rating)) {
    case 1: return "😞 Poor";
    case 2: return "😐 Fair";
    case 3: return "🙂 Good";
    case 4: return "😊 Very Good";
    case 5: return "🌸 Excellent!";
    default: return "Select a rating";
  }
}


function submitRating() {
  if (selectedRating == 0) {
    alert("Please select a rating!");
    return;
  }

  alert("You rated: " + selectedRating + " stars 🌟");
}