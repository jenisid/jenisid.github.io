// Restrict generated links to same-page anchors or HTTPS URLs.
function isSafeHref(href) {
  if (typeof href !== "string") return false;
  if (href.startsWith("#")) return true;
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function createSafeLink(label, href, external = false) {
  const anchor = document.createElement("a");
  const safe = isSafeHref(href);
  anchor.textContent = label;
  anchor.className =
    "font-medium text-primary underline underline-offset-2 hover:text-primary-hover";
  anchor.href = safe ? href : "#";

  if (external && safe && href.startsWith("https://")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

  return anchor;
}

function buildMessageContent(blocks = []) {
  const container = document.createElement("div");
  container.className = "space-y-2";

  for (const block of blocks) {
    switch (block.type) {
      case "heading": {
        const heading = document.createElement("p");
        heading.className = "font-semibold text-ink";
        heading.textContent = block.text;
        container.appendChild(heading);
        break;
      }

      case "text": {
        const paragraph = document.createElement("p");
        paragraph.className = block.muted ? "text-secondary" : "text-ink";
        paragraph.textContent = block.text;
        container.appendChild(paragraph);
        break;
      }

      case "list": {
        const list = document.createElement("ul");
        list.className =
          "list-disc space-y-1 pl-5 text-secondary marker:text-primary";
        for (const itemText of block.items || []) {
          const item = document.createElement("li");
          item.textContent = itemText;
          list.appendChild(item);
        }
        container.appendChild(list);
        break;
      }

      case "links": {
        const list = document.createElement("ul");
        list.className = "list-disc space-y-1 pl-5 marker:text-primary";
        for (const linkItem of block.items || []) {
          const item = document.createElement("li");
          item.appendChild(
            createSafeLink(linkItem.label, linkItem.href, linkItem.external),
          );
          list.appendChild(item);
        }
        container.appendChild(list);
        break;
      }

      case "keyValueList": {
        const list = document.createElement("ul");
        list.className =
          "list-disc space-y-1 pl-5 text-secondary marker:text-primary";
        for (const entry of block.items || []) {
          const item = document.createElement("li");
          const label = document.createElement("strong");
          label.className = "font-semibold text-ink";
          label.textContent = `${entry.label}: `;
          item.appendChild(label);
          item.appendChild(document.createTextNode(entry.value));
          list.appendChild(item);
        }
        container.appendChild(list);
        break;
      }

      case "link": {
        const wrapper = document.createElement("div");
        wrapper.className = "pt-1";
        wrapper.appendChild(
          createSafeLink(block.label, block.href, block.external),
        );
        container.appendChild(wrapper);
        break;
      }

      default:
        break;
    }
  }

  return container;
}

export function initChatbot(responses) {
  const toggleBtn = document.getElementById("chat-toggle");
  const popup = document.getElementById("chat-popup");
  const chatClose = document.getElementById("chat-close");
  const chatBody = document.getElementById("chat-body");
  const optionsContainer = document.getElementById("chat-options");

  if (!toggleBtn || !popup || !chatClose || !chatBody || !optionsContainer) {
    return;
  }

  let currentStep = "start";
  let hasInitialized = false;
  let pendingTimer = null;

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clearPending = () => {
    if (pendingTimer !== null) {
      window.clearTimeout(pendingTimer);
      pendingTimer = null;
    }
  };

  const scrollToBottom = () => {
    chatBody.scrollTo({
      top: chatBody.scrollHeight,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const getFocusableElements = () =>
    Array.from(
      popup.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.disabled && el.offsetParent !== null);

  const openPopup = () => {
    popup.classList.remove("hidden");
    popup.classList.add("flex");
    toggleBtn.setAttribute("aria-expanded", "true");
    chatClose.focus();

    if (!hasInitialized) {
      hasInitialized = true;
      renderStep(currentStep);
    }
  };

  const closePopup = (restoreFocus = false) => {
    clearPending();
    popup.classList.add("hidden");
    popup.classList.remove("flex");
    toggleBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      toggleBtn.focus();
    }
  };

  const addBotMessage = (blocks) => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex";

    const bubble = document.createElement("div");
    bubble.className =
      "max-w-[90%] rounded-lg rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed";
    bubble.appendChild(buildMessageContent(blocks));

    wrapper.appendChild(bubble);
    chatBody.appendChild(wrapper);
    scrollToBottom();
  };

  const addUserMessage = (text) => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex justify-end";

    const bubble = document.createElement("div");
    bubble.className =
      "max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3.5 py-2 text-sm text-white";
    bubble.textContent = text;

    wrapper.appendChild(bubble);
    chatBody.appendChild(wrapper);
    scrollToBottom();
  };

  const renderOptions = (options = []) => {
    optionsContainer.replaceChildren();

    for (const opt of options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "min-h-11 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-ink transition hover:border-primary hover:bg-primary hover:text-white active:bg-primary-active";
      btn.textContent = opt.text;

      btn.addEventListener("click", () => {
        addUserMessage(opt.text);
        optionsContainer.replaceChildren();
        currentStep = opt.next;
        renderStep(opt.next);
      });

      optionsContainer.appendChild(btn);
    }

    scrollToBottom();
  };

  const renderStep = (step) => {
    clearPending();
    const data = Object.hasOwn(responses, step)
      ? responses[step]
      : responses.fallback;

    const delay = prefersReducedMotion() ? 0 : 250;
    if (delay === 0) {
      addBotMessage(data.blocks);
      renderOptions(data.options);
      return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "flex";
    const status = document.createElement("div");
    status.className =
      "rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-secondary";
    status.textContent = "Floris is replying...";
    wrapper.appendChild(status);
    chatBody.appendChild(wrapper);
    scrollToBottom();

    pendingTimer = window.setTimeout(() => {
      wrapper.remove();
      pendingTimer = null;
      addBotMessage(data.blocks);
      renderOptions(data.options);
    }, delay);
  };

  toggleBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    if (popup.classList.contains("hidden")) {
      openPopup();
    } else {
      closePopup(true);
    }
  });

  chatClose.addEventListener("click", () => {
    closePopup(true);
  });

  popup.addEventListener("click", (event) => {
    event.stopPropagation();
    const link = event.target.closest("a");
    if (link && link.getAttribute("href")?.startsWith("#")) {
      closePopup(false);
    }
  });

  // Trap Tab focus inside the open dialog until dismissed.
  popup.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = getFocusableElements();
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !popup.classList.contains("hidden") &&
      !popup.contains(event.target) &&
      !toggleBtn.contains(event.target)
    ) {
      closePopup(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !popup.classList.contains("hidden")) {
      closePopup(true);
    }
  });
}
