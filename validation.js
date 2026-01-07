document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("patientForm");

  const nameInput = document.getElementById("fullName");
  nameInput.addEventListener("keypress", (e) => {
  const regex = /^[A-Za-z\s]$/;
  if (!regex.test(e.key)) {
    e.preventDefault(); // block numbers/symbols
  }
});

  const validators = {
    fullName: (value) =>
      value.length >= 3 ? "" : "Full Name must be at least 3 characters.",
    phone: (value) =>
      /^[0-9]{10}$/.test(value)
        ? ""
        : "Phone Number must be exactly 10 digits.",
    age: (value) =>
      value && value > 0 ? "" : "Age must be a positive number.",
    issue: (value) =>
      value.length >= 3 ? "" : "Issue must be at least 3 characters.",
    therapist: (value) =>
      value.length >= 3 ? "" : "Therapist name must be at least 3 characters.",
    date: (value) => (value ? "" : "Please select a date."),
    time: (value) => (value ? "" : "Please select a time."),
    payment: (value) => (value ? "" : "Please select a payment method."),
  };

  function showError(field, message) {
    document.getElementById("error-" + field).textContent = message;
  }

  // Real-time validation
  Object.keys(validators).forEach((field) => {
    const input = document.getElementById(field);
    if (input) {
      input.addEventListener("input", () => {
        const message = validators[field](input.value.trim());
        showError(field, message);
      });
      input.addEventListener("blur", () => {
        const message = validators[field](input.value.trim());
        showError(field, message);
      });
    }
  });

  

  // Final form validation on submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    Object.keys(validators).forEach((field) => {
      const input = document.getElementById(field);
      if (input) {
        const message = validators[field](input.value.trim());
        showError(field, message);
        if (message) isValid = false;
      }
    });

    if (isValid) {
      alert("✅ Patient saved successfully!");
      form.reset();

      // clear all error spans after reset
      document.querySelectorAll(".error").forEach((span) => {
        span.textContent = "";
      });
    }
  });
  document.addEventListener("DOMContentLoaded", function () {
  let today = new Date().toISOString().split("T")[0];
  document.getElementById("nextDate").setAttribute("min", today);
});
});
