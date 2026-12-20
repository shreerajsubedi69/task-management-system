// ==========================================
// TASK MANAGEMENT SYSTEM JAVASCRIPT
// ==========================================

function confirmDelete(taskName) {
    return confirm("Are you sure you want to delete this task?\n\nTask: " + taskName);
}

function confirmProjectDelete(projectName) {
    return confirm("Are you sure you want to delete this project?\n\nProject: " + projectName);
}

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
        sidebar.classList.toggle("sidebar-open");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const messages = document.querySelectorAll(".success-message");

    messages.forEach(function (message) {
        setTimeout(function () {
            message.style.opacity = "0";

            setTimeout(function () {
                message.style.display = "none";
            }, 500);
        }, 3000);
    });

    const commentBox = document.getElementById("comment");
    const characterCount = document.getElementById("character-count");

    if (commentBox && characterCount) {
        commentBox.addEventListener("input", function () {
            characterCount.textContent = commentBox.value.length;
        });
    }
});


// Keep task due dates within the selected project's valid date range.
function updateTaskDueDateLimits() {
    const projectSelect = document.getElementById("project_id");
    const dueDate = document.getElementById("due_date");
    if (!projectSelect || !dueDate) return;

    const selected = projectSelect.options[projectSelect.selectedIndex];
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const projectStart = selected ? selected.dataset.start : "";
    const projectEnd = selected ? selected.dataset.end : "";
    dueDate.min = projectStart && projectStart > today ? projectStart : today;
    dueDate.max = projectEnd || "";

    if (dueDate.value && (dueDate.value < dueDate.min || (dueDate.max && dueDate.value > dueDate.max))) {
        dueDate.setCustomValidity("Due date must be within the selected project's date range.");
    } else {
        dueDate.setCustomValidity("");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const projectSelect = document.getElementById("project_id");
    const dueDate = document.getElementById("due_date");
    if (projectSelect && dueDate) {
        updateTaskDueDateLimits();
        projectSelect.addEventListener("change", updateTaskDueDateLimits);
        dueDate.addEventListener("change", updateTaskDueDateLimits);
    }

    const projectForm = document.getElementById("create-project-form");
    const startDate = document.getElementById("start_date");
    const endDate = document.getElementById("end_date");
    if (projectForm && startDate && endDate) {
        const now = new Date();
        const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        startDate.min = today;
        endDate.min = today;

        function validateProjectDates() {
            endDate.min = startDate.value && startDate.value > today ? startDate.value : today;
            startDate.setCustomValidity(startDate.value && startDate.value < today ? "Project start date cannot be in the past." : "");
            endDate.setCustomValidity(endDate.value && endDate.value < endDate.min ? "Project deadline cannot be before the start date." : "");
        }
        startDate.addEventListener("change", validateProjectDates);
        endDate.addEventListener("change", validateProjectDates);
        validateProjectDates();
    }
});
