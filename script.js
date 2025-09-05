document.addEventListener("DOMContentLoaded", () => {
  const userToggle = document.getElementById("userToggle");
  const signinText = document.getElementById("signinText");
  const signinModal = document.getElementById("signinModal");
  const closeModal = document.getElementById("closeModal");

  // Step 1: Toggle text visibility when clicking user circle
  userToggle.addEventListener("click", () => {
    signinText.classList.toggle("show");
  });

  // Step 2: Open modal when clicking on SIGNIN text
  signinText.addEventListener("click", () => {
    signinModal.style.display = "flex";
    signinText.classList.remove("show"); // hide text once modal opens
  });

  // Close modal on X click
  closeModal.addEventListener("click", () => {
    signinModal.style.display = "none";
  });

  // Close modal when clicking outside content
  window.addEventListener("click", (e) => {
    if (e.target === signinModal) {
      signinModal.style.display = "none";
    }
  });
});


// about page


function playVideo() {
  const iframe = document.getElementById('youtubeVideo');
  iframe.src = "https://www.youtube.com/embed/-C-ic2H24OU?autoplay=1";
  iframe.style.display = "block"; 
}




// book page



// Handle form submission
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop default form submission

  // Show thank you message
  const thankYou = document.getElementById("thankYouMessage");
  thankYou.style.display = "block";

  // Scroll into view
  thankYou.scrollIntoView({ behavior: "smooth" });
});

// Redirect when clicking message
document.getElementById("thankYouMessage").addEventListener("click", function() {
  window.location.href = "index.html"; // 👈 change to your homepage link
});
