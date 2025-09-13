document.getElementById("regForm").addEventListener("submit", function(event) {
    event.preventDefault(); // stop form from submitting normally

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const terms = document.getElementById("terms").checked;
    const errorMsg = document.getElementById("errorMsg");
    const successMsg = document.getElementById("successMsg");

    // clear old messages
    errorMsg.textContent = "";
    successMsg.textContent = "";

    // Check if passwords match
    if (password !== confirmPassword) {
      errorMsg.textContent = "Passwords do not match!";
      return;
    }

    // Check if terms are accepted
    if (!terms) {
      errorMsg.textContent = "You must agree to the terms and conditions.";
      return;
    }

    // If all checks pass
    successMsg.textContent = "Registration successful!";
    // Here you could send the form data to a server using fetch() or AJAX
  });