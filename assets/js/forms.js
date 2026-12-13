// assets/js/forms.js - WCAG 3.3.1 / 3.3.3 Accessible Validation & Server Submission
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form[data-vimal-form]");

  function setFieldError(input, message) {
    const errorEl = document.getElementById(input.id + "Error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add("visible");
      }
    } else {
      input.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.classList.remove("visible");
      }
    }
  }

  function validateField(input) {
    const val = input.value.trim();

    if (input.hasAttribute("required")) {
      if (input.type === "file") {
        if (!input.files || input.files.length === 0) {
          setFieldError(input, "Error: Please upload your resume file (PDF, DOC, or DOCX).");
          return false;
        }
      } else if (!val) {
        if (input.tagName === "SELECT") {
          setFieldError(input, "Error: Please select an option from the Looking For dropdown.");
        } else if (input.type === "email") {
          setFieldError(input, "Error: Email address is required (e.g., name@example.com).");
        } else {
          setFieldError(input, "Error: Name is required. Please enter your full name.");
        }
        return false;
      }
    }

    if (input.type === "email" && val) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) {
        setFieldError(input, "Error: Enter a valid email address in the format name@example.com.");
        return false;
      }
    }

    if (input.type === "tel" && val) {
      const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
      if (!phoneRegex.test(val)) {
        setFieldError(input, "Error: Enter a valid phone number using digits, spaces, or + / -.");
        return false;
      }
    }

    setFieldError(input, "");
    return true;
  }

  forms.forEach(form => {
    const fields = Array.from(form.querySelectorAll("input, select, textarea")).filter(
      el => el.type !== "hidden"
    );

    // Live re-validation as the user fixes an error
    fields.forEach(field => {
      field.addEventListener("blur", () => {
        if (field.getAttribute("aria-invalid") === "true" || field.value.trim() !== "") {
          validateField(field);
        }
      });
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
      });
      field.addEventListener("change", () => {
        if (field.getAttribute("aria-invalid") === "true" || field.type === "file") {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const statusBox = form.querySelector(".form-status-msg");
      const submitBtn = form.querySelector("button[type='submit']");
      const originalBtnText = submitBtn ? submitBtn.textContent : "Send";

      if (statusBox) {
        statusBox.className = "form-status-msg";
        statusBox.textContent = "";
      }

      // Validate all fields and focus the first invalid one (WCAG 3.3.1 & 2.4.3)
      let firstInvalidField = null;
      fields.forEach(field => {
        const isValid = validateField(field);
        if (!isValid && !firstInvalidField) {
          firstInvalidField = field;
        }
      });

      if (firstInvalidField) {
        if (statusBox) {
          statusBox.className = "form-status-msg error";
          statusBox.textContent = "Please correct the highlighted errors above before submitting.";
        }
        firstInvalidField.focus();
        return;
      }

      if (window.location.protocol === "file:") {
        if (statusBox) {
          statusBox.className = "form-status-msg error";
          statusBox.textContent = "Local preview mode (file://): Upload this site to a PHP server (or run localhost) to send emails via send-mail.php.";
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      const formData = new FormData(form);

      try {
        const response = await fetch("send-mail.php", {
          method: "POST",
          body: formData
        });

        let result;
        try {
          result = await response.json();
        } catch (parseErr) {
          throw new Error("Server did not return a valid JSON response. Ensure PHP is active on your hosting.");
        }

        if (response.ok && result.status === "success") {
          if (statusBox) {
            statusBox.className = "form-status-msg success";
            statusBox.textContent = result.message;
          }
          form.reset();
          fields.forEach(field => setFieldError(field, ""));
        } else {
          throw new Error(result.message || "Unable to send your message. Please try again.");
        }
      } catch (err) {
        if (statusBox) {
          statusBox.className = "form-status-msg error";
          statusBox.textContent = err.message || "Server error while sending email. Please try again later.";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });
});