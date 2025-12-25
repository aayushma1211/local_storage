/* In simple words:
   JSON.stringify() → converts a JavaScript object into a string (to store in localStorage)
   JSON.parse()   → converts a string back into a JavaScript object (to use in JS)
*/

// -------------------- DOM SELECTION --------------------

// Select input field for name using its ID
const Name = document.getElementById("name");

// Select input field for roll number using its ID
const roll = document.getElementById("roll");

// Select input field for address using its ID
const address = document.getElementById("address");

// Select the button that shows all stored users (using class)
const btn_output = document.querySelector(".btn_output");

// Select the submit button (not directly used here, but can be used)
const btn_submit = document.getElementById("btn_submit");

// Select the form element
const entryform = document.getElementById("entryform");

// Select the transcript section (<aside>) to show the latest entry
const transcript = document.querySelector("aside");

// Select the output section to display all saved users
const show_data = document.querySelector(".show_data");

// -------------------- LOCAL STORAGE COUNTER --------------------

// Get the counter from localStorage (number of users saved so far)
// If it doesn't exist, start with 0
let i = parseInt(localStorage.getItem("counter")) || 0;

// -------------------- FUNCTION IMPLEMENTATIONS --------------------

// Function to update the transcript section with the latest user entry
function UpdateTranscript(obj) {
    transcript.innerHTML = `
        <h2>Transcript</h2>
        ${description_list(obj)}  <!-- Converts the user object to HTML -->
    `;
}

// Function to display a user in the output section
function ShowOutput(obj, j) {
    show_data.innerHTML += `
        <div class="border">       <!-- Add a border for each user -->
            <h2>User ${j}</h2>     <!-- Show user number -->
            ${description_list(obj)} <!-- Convert object to HTML description list -->
        </div>
    `;
}

// Function to convert a user object into a description list (dl)
function description_list(obj) {
    return `
        <dl class="details">
            <dt>Name:</dt>
            <dd>${obj.data_name}</dd>

            <dt>Roll:</dt>
            <dd>${obj.data_roll}</dd>

            <dt>Address:</dt>
            <dd>${obj.data_address}</dd>
        </dl>
    `;
}

// -------------------- EVENT LISTENERS --------------------

// Event listener for form submission
entryform.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent the form from refreshing the page

    // Convert the roll input to a number
    const rollNum = Number(roll.value);

    // Validate roll number: must not be empty, must be non-negative, must be a valid number
    if (isNaN(rollNum) || rollNum < 0) {
        /*Another way
        if (roll.value === "" || rollNum < 0) {
    alert("Invalid roll number");
    return;
}*/
        // Show alert if validation fails
        showTopAlert("roll cannot be negative"); // You could replace with alert("...")
        roll.focus(); // Move cursor to roll input so user can fix it
        return; // Stop further execution
    }

    // Create an object to store the user input values
    const user_object = {
        data_name: Name.value,
        data_roll: rollNum,
        data_address: address.value
    };

    // Update transcript section with the latest entry
    UpdateTranscript(user_object);

    // Store the user object in localStorage
    // Key format: user0, user1, user2, ...
    localStorage.setItem(`user${i}`, JSON.stringify(user_object));

    i++; // Increment counter for next user
    localStorage.setItem("counter", i); // Update counter in localStorage

    // Clear the form fields for new input
    entryform.reset();
});

// -------------------- ALERT FUNCTION --------------------

// Function to show alert at the top of the page
function showTopAlert(message, timeout = 4500) {
    const container = document.getElementById("top-alert"); // Get top alert container

    // If container doesn't exist, use default alert
    if (!container) {
        alert(message);
        return;
    }

    // Select message element and close button inside container
    const msg = container.querySelector(".top-alert__message");
    const close = container.querySelector(".top-alert__close");

    // Set the alert message text
    msg.textContent = message;

    // Show the alert by adding class "show"
    container.classList.add("show");

    // Remove previous timeout if exists to avoid conflicts
    if (container._timer) clearTimeout(container._timer);

    // Auto-hide alert after timeout
    container._timer = setTimeout(() => {
        container.classList.remove("show");
    }, timeout);

    // Close alert manually when close button is clicked
    close.onclick = () => {
        container.classList.remove("show");
        if (container._timer) clearTimeout(container._timer);
    };
}

// -------------------- SHOW OUTPUT BUTTON --------------------

// Event listener for Show Output button
btn_output.addEventListener("click", function() {

    show_data.innerHTML = ""; // Clear previous displayed users

    const total = parseInt(localStorage.getItem("counter")) || 0; // Get total users stored

    // Loop through all stored users and display them
    for (let j = 0; j < total; j++) {
        // Retrieve user object from localStorage and convert it back to object
        const user_retrieve = JSON.parse(localStorage.getItem(`user${j}`));

        // If user exists, show it in output section
        if (user_retrieve) {
            ShowOutput(user_retrieve, j + 1); // j+1 for user number starting from 1
        }
    }
});
