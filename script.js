document.addEventListener("DOMContentLoaded", function() {

    const projectForm = document.getElementById("projectForm");
    const projectListBody = document.getElementById("projectListBody");
    const noProjectsMessage = document.getElementById("noProjectsMessage");

    // Function to check and toggle the "no projects" message
    function checkProjects() {
        if (projectListBody.children.length === 0) {
            noProjectsMessage.classList.remove("hidden");
        } else {
            noProjectsMessage.classList.add("hidden");
        }
    }

    // Initial check when the page loads
    checkProjects();

    projectForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const projectName = document.getElementById("projectName").value;
        const projectDescription = document.getElementById("projectDescription").value;
        const projectDuration = parseFloat(document.getElementById("projectDuration").value); // Parse as float

        // Basic validation for duration
        if (isNaN(projectDuration) || projectDuration < 0) {
            alert("Please enter a valid positive duration for the project.");
            return;
        }

        const newRow = document.createElement("tr");
        
        const nameCell = document.createElement("td");
        nameCell.textContent = projectName;
        
        const descCell = document.createElement("td");
        descCell.textContent = projectDescription;

        const durationCell = document.createElement("td");
        durationCell.textContent = projectDuration.toFixed(1); // Format to one decimal place

        newRow.appendChild(nameCell);
        newRow.appendChild(descCell);
        newRow.appendChild(durationCell);

        projectListBody.appendChild(newRow);

        // Clear the form fields
        projectForm.reset();
        
        // After adding a project, re-check the message visibility
        checkProjects();
    });

});