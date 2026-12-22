
// Display projects from backend
async function loadProjects() {
    const projectList = document.getElementById("project-list");

    try {
        const response = await fetch("https://personal-portfolio-api-5kvk.onrender.com/api/projects");

        if (!response.ok) {
            throw new Error("Failed to load projects");
        }

        const projects = await response.json();

        projectList.innerHTML = "";

        if (projects.length === 0) {
            projectList.innerHTML = "<p>No projects available.</p>";
            return;
        }

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const technologies = document.createElement("p");
            technologies.textContent =
                "Technologies: " + project.technologies.join(", ");

            card.append(title, description, technologies);

            projectList.appendChild(card);
        });

    } catch (error) {
        projectList.textContent = "Unable to load projects.";
        console.error(error);
    }
}

loadProjects();


// Contact form
document.getElementById("contact-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector("textarea").value;

    try {
        const response = await fetch("https://personal-portfolio-api-5kvk.onrender.com/api/contacts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        const result = await response.json();

        document.getElementById("form-message").textContent = result.message;

        if (response.ok) {
            this.reset();
        }

    } catch (error) {
        document.getElementById("form-message").textContent =
            "Unable to send message. Please try again.";
    }
});

// Display profile from backend
async function loadProfile() {
    try {
        const response = await fetch("https://personal-portfolio-api-5kvk.onrender.com/api/profile");
        const profile = await response.json();

        if (!response.ok || !profile) {
            throw new Error("Profile not found");
        }

        document.querySelector("#home h1 span").textContent = profile.name;
        document.querySelector("#home h3").textContent = profile.role;
        document.querySelector("#about p").textContent = profile.about;

const skillsList = document.querySelector(".skills-list");

skillsList.innerHTML = "";

profile.skills.forEach(skill => {
    const skillItem = document.createElement("p");
    skillItem.textContent = skill;
    skillsList.appendChild(skillItem);
});


    } catch (error) {
        console.error("Profile loading error:", error);
    }
}

loadProfile();
