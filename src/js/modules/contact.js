const CONTACT_EMAIL = "contact.jenis@gmail.com";

/**
 * Initializes client-side validation and mailto submission for the contact form.
 */
export function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (!form || !statusEl) return;

  const setStatus = (message, isError = false) => {
    statusEl.textContent = message;
    statusEl.className = isError
      ? "mt-4 text-center text-sm font-medium text-red-600"
      : "mt-4 text-center text-sm font-medium text-primary";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    if (!nameInput || !emailInput || !messageInput) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, email, and message.", true);
      return;
    }

    if (!emailInput.checkValidity()) {
      setStatus("Please enter a valid email address.", true);
      emailInput.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    setStatus(
      `Opening your email client to send your message to ${CONTACT_EMAIL}...`,
      false,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    form.reset();
  });
}
