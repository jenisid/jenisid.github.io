/**
 * Validates that a link href is strictly an internal anchor or HTTPS URL.
 * Blocks javascript:, data:, and unexpected protocols.
 */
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

/**
 * Creates a safe anchor element using textContent and noopener noreferrer.
 */
function createSafeLink(label, href, external = false) {
  const anchor = document.createElement("a");
  anchor.textContent = label;
  anchor.className = "text-primary underline hover:opacity-80";

  if (isSafeHref(href)) {
    anchor.href = href;
  } else {
    anchor.href = "#";
  }

  if (external && href.startsWith("https://")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

  return anchor;
}

/**
 * Renders structured message blocks into DOM nodes without innerHTML.
 */
function buildMessageContent(blocks = []) {
  const container = document.createElement("div");
  container.className = "space-y-2";

  for (const block of blocks) {
    switch (block.type) {
      case "heading": {
        const heading = document.createElement("p");
        heading.className = "font-semibold text-slate-900";
        heading.textContent = block.text;
        container.appendChild(heading);
        break;
      }

      case "text": {
        const paragraph = document.createElement("p");
        const colorClass = block.small
          ? "text-xs text-slate-500"
          : block.muted
            ? "text-slate-600"
            : "text-slate-800";
        paragraph.className = colorClass;
        paragraph.textContent = block.text;
        container.appendChild(paragraph);
        break;
      }

      case "list": {
        const list = document.createElement("ul");
        list.className = "list-disc space-y-1 pl-5 marker:text-primary";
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
        list.className = "list-disc space-y-1 pl-5 marker:text-primary";
        for (const entry of block.items || []) {
          const item = document.createElement("li");
          const label = document.createElement("strong");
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

/**
 * Initializes the Floris interactive chat widget.
 */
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

  const scrollToBottom = () => {
    chatBody.scrollTo({
      top: chatBody.scrollHeight,
      behavior: "smooth",
    });
  };

  const openPopup = () => {
    popup.classList.remove("hidden");
    popup.classList.add("flex");
    toggleBtn.setAttribute("aria-expanded", "true");

    if (!hasInitialized) {
      hasInitialized = true;
      pendingTimer = window.setTimeout(() => renderStep(currentStep), 250);
    }
  };

  const closePopup = () => {
    popup.classList.add("hidden");
    popup.classList.remove("flex");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  const addBotMessage = (blocks) => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex";

    const bubble = document.createElement("div");
    bubble.className =
      "max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-sm leading-relaxed shadow-sm";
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
      "max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm text-white";
    bubble.textContent = text;

    wrapper.appendChild(bubble);
    chatBody.appendChild(wrapper);
    scrollToBottom();
  };

  const showTyping = (callback) => {
    if (pendingTimer) {
      window.clearTimeout(pendingTimer);
    }

    const wrapper = document.createElement("div");
    wrapper.className = "flex";

    const typing = document.createElement("div");
    typing.className =
      "flex gap-1 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 shadow-sm";
    typing.setAttribute("aria-label", "Floris is typing");

    const delays = ["", "delay-150", "delay-300"];
    for (const delayClass of delays) {
      const dot = document.createElement("span");
      dot.className =
        `h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 ${delayClass}`.trim();
      typing.appendChild(dot);
    }

    wrapper.appendChild(typing);
    chatBody.appendChild(wrapper);
    scrollToBottom();

    pendingTimer = window.setTimeout(() => {
      wrapper.remove();
      pendingTimer = null;
      callback();
    }, 650);
  };

  const renderOptions = (options = []) => {
    optionsContainer.replaceChildren();

    for (const opt of options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "cursor-pointer rounded-full bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary";
      btn.textContent = opt.text;

      btn.addEventListener("click", () => {
        addUserMessage(opt.text);
        optionsContainer.replaceChildren();
        currentStep = opt.next;
        pendingTimer = window.setTimeout(() => renderStep(opt.next), 350);
      });

      optionsContainer.appendChild(btn);
    }

    scrollToBottom();
  };

  const renderStep = (step) => {
    const data = Object.hasOwn(responses, step)
      ? responses[step]
      : responses.fallback;

    showTyping(() => {
      addBotMessage(data.blocks);
      renderOptions(data.options);
    });
  };

  toggleBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    if (popup.classList.contains("hidden")) {
      openPopup();
    } else {
      closePopup();
    }
  });

  chatClose.addEventListener("click", () => {
    closePopup();
    toggleBtn.focus();
  });

  popup.addEventListener("click", (event) => {
    event.stopPropagation();
    const link = event.target.closest("a");
    if (link && link.getAttribute("href")?.startsWith("#")) {
      closePopup();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !popup.classList.contains("hidden") &&
      !popup.contains(event.target) &&
      !toggleBtn.contains(event.target)
    ) {
      closePopup();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !popup.classList.contains("hidden")) {
      closePopup();
      toggleBtn.focus();
    }
  });
}
