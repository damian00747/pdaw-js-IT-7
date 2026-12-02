const form = document.getElementById("visit-form");
const teacherInput = document.getElementById("teacher");
const schoolInput = document.getElementById("school");
const studentsInput = document.getElementById("students");
const rulesInput = document.getElementById("rules");
const submitButton = document.getElementById("submit-button");
const successMessage = document.getElementById("success-message");

const fields = [
    {
        input: teacherInput,
        error: document.getElementById("teacher-error"),
        validate: (value) => value.trim().length >= 3,
        message: "Numele trebuie să aibă cel puțin 3 litere"
    },
    {
        input: schoolInput,
        error: document.getElementById("school-error"),
        validate: (value) => value.trim().length >= 5,
        message: "Numele școlii are cel puțin 5 caractere"
    },
    {
        input: studentsInput,
        error: document.getElementById("students-error"),
        validate: (value) => {
            if (!/^\d+$/.test(value.trim())) return false;
            const count = parseInt(value, 10);
            return count >= 5 && count <= 30;
        },
        message: "Un grup are între 5 și 30 de elevi"
    }
];

function validateField(field) {
    const isValid = field.validate(field.input.value);
    field.input.classList.toggle("invalid", !isValid);
    field.input.setAttribute("aria-invalid", String(!isValid));
    field.error.textContent = isValid ? "" : field.message;
    return isValid;
}
const fields = [
    {
        input: teacherInput,
        error: document.getElementById("teacher-error"),
        validate: (value) => value.trim().length >= 3,
        message: "Numele trebuie să aibă cel puțin 3 litere"
    },
    {
        input: schoolInput,
        error: document.getElementById("school-error"),
        validate: (value) => value.trim().length >= 5,
        message: "Numele școlii are cel puțin 5 caractere"
    },
    {
        input: studentsInput,
        error: document.getElementById("students-error"),
        validate: (value) => {
            if (!/^\d+$/.test(value.trim())) return false;
            const count = parseInt(value, 10);
            return count >= 5 && count <= 30;
        },
        message: "Un grup are între 5 și 30 de elevi"
    }
];

function validateField(field) {
    const isValid = field.validate(field.input.value);
    field.input.classList.toggle("invalid", !isValid);
    field.input.setAttribute("aria-invalid", String(!isValid));
    field.error.textContent = isValid ? "" : field.message;
    return isValid;
}

// BIFA SI SUCCESUL
rulesInput.addEventListener("change", () => {
    submitButton.disabled = !rulesInput.checked;
});

fields.forEach((field) => {
    field.input.addEventListener("input", () => validateField(field));
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!rulesInput.checked) return;

    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) return;

    document.getElementById("confirmation").textContent =
        `${teacherInput.value.trim()}, vă așteptăm cu elevii marți la ora 10:00.`;
    form.hidden = true;
    successMessage.hidden = false;
});
