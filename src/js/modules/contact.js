const CONTACT_EMAIL = "contact.jenis@gmail.com";

export function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const clearBtn = document.getElementById("form-clear");
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");

  const fallbackCopy = (text) => {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.className = "sr-only";
    document.body.appendChild(temp);
    temp.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    temp.remove();
    return copied;
  };

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", async () => {
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          copied = true;
        } catch {
          copied = fallbackCopy(CONTACT_EMAIL);
        }
      } else {
        copied = fallbackCopy(CONTACT_EMAIL);
      }

      if (copied) {
        copyStatus.className = "text-sm font-medium text-primary";
        copyStatus.textContent = `Copied ${CONTACT_EMAIL}`;
      } else {
        copyStatus.className = "text-sm font-medium text-danger";
        copyStatus.textContent = `Error: Could not copy automatically. Email: ${CONTACT_EMAIL}`;
      }
    });
  }

  if (!form || !statusEl) return;

  const fields = [
    {
      input: document.getElementById("name"),
      errorEl: document.getElementById("name-error"),
    },
    {
      input: document.getElementById("subject"),
      errorEl: document.getElementById("subject-error"),
    },
    {
      input: document.getElementById("message"),
      errorEl: document.getElementById("message-error"),
    },
  ];

  const setStatus = (message, isError = false) => {
    statusEl.textContent = message;
    if (!message) {
      statusEl.className = "text-sm font-medium empty:hidden";
      return;
    }
    statusEl.className = isError
      ? "rounded-md border border-danger bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-danger"
      : "rounded-md border border-primary bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-primary";
  };

  const clearFieldError = (input, errorEl) => {
    if (!input || !errorEl) return;
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    errorEl.textContent = "";
  };

  const setFieldError = (input, errorEl, message) => {
    if (!input || !errorEl) return;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", errorEl.id);
    errorEl.textContent = message;
  };

  const clearAllErrors = () => {
    for (const { input, errorEl } of fields) {
      clearFieldError(input, errorEl);
    }
    setStatus("");
  };

  for (const { input, errorEl } of fields) {
    if (!input || !errorEl) continue;
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        clearFieldError(input, errorEl);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      form.reset();
      clearAllErrors();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAllErrors();

    const [nameField, subjectField, messageField] = fields;
    if (!nameField.input || !subjectField.input || !messageField.input) return;

    const name = nameField.input.value.trim();
    const subject = subjectField.input.value.trim();
    const message = messageField.input.value.trim();
    const invalidInputs = [];

    if (!name) {
      setFieldError(
        nameField.input,
        nameField.errorEl,
        "Error: Enter your name.",
      );
      invalidInputs.push(nameField.input);
    }

    if (!subject) {
      setFieldError(
        subjectField.input,
        subjectField.errorEl,
        "Error: Enter a subject.",
      );
      invalidInputs.push(subjectField.input);
    }

    if (!message) {
      setFieldError(
        messageField.input,
        messageField.errorEl,
        "Error: Enter your message.",
      );
      invalidInputs.push(messageField.input);
    }

    if (invalidInputs.length > 0) {
      setStatus(
        `Error: Fix ${invalidInputs.length === 1 ? "the highlighted field" : `the ${invalidInputs.length} highlighted fields`} and try again.`,
        true,
      );
      invalidInputs[0].focus();
      return;
    }

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(`From: ${name}\n\n${message}`);

    // Keep entered text intact in case no local mail app is configured.
    setStatus(
      `Opening your email app for ${CONTACT_EMAIL}. If nothing opens, copy the email address in the Contact section.`,
      false,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
  });
}
