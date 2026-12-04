import { responses } from "./data/responses.js";
import { initNavbar } from "./modules/navbar.js";
import { initChatbot } from "./modules/chatbot.js";
import { initContactForm } from "./modules/contact.js";

function bootstrap() {
  initNavbar();
  initChatbot(responses);
  initContactForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
