// Toggles the visibility of the registration fields inside the login container
function showRegister() {
  const box = document.getElementById("registerBox");
  if (box.style.display === "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// Registers a new user account profile
function registerUser() {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  if (name === "" || email === "" || password === "") {
    alert("Please fill in all registration fields.");
    return;
  }

  // Assign administrative privilege to the specific master business email
  let role = "User";
  if (email === "bharathibharathi7741@gmail.com") {
    role = "Admin";
  }

  const userObject = {
    name: name,
    email: email,
    password: password,
    role: role
  };

  // Save the user profile information into localStorage
  localStorage.setItem(email, JSON.stringify(userObject));
  
  alert(`Registered Successfully as ${role}! You can now login.`);
  
  // Clear inputs and collapse registration view box
  document.getElementById("registerName").value = "";
  document.getElementById("registerEmail").value = "";
  document.getElementById("registerPassword").value = "";
  document.getElementById("registerBox").style.display = "none";
}

// Authenticates current matching profile rows
function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (email === "" || password === "") {
    alert("Please enter your account email and password.");
    return;
  }

  const storedUserData = localStorage.getItem(email);

  if (storedUserData == null) {
    alert("User account record not found. Please register first.");
    return;
  }

  const user = JSON.parse(storedUserData);

  if (user.password !== password) {
    alert("Incorrect password combination. Please try again.");
    return;
  }

  // Track active authentication tokens safely in state structures
  localStorage.setItem("loggedInUser", JSON.stringify(user));
  
  alert(`Welcome back, ${user.name}! Redirecting to homepage storefront...`);
  window.location.href = "index.html";
}