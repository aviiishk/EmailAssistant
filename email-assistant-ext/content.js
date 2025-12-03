console.log("Hello from Email Writer");

function injectButton() {
  // If button already exists, STOP.
  const existingButton = document.querySelector(".ai-reply-button");
  if (existingButton) {
    console.log("Button already exists. Skipping injection.");
    return;
  }

  const toolbar = findComposedToolbar();
  if (!toolbar) {
    console.log("Toolbar not found");
    return;
  }

  console.log("Toolbar found, injecting button...");

  const button = createAiButton();
  button.classList.add("ai-reply-button"); // FIXED (removed .)

  button.addEventListener("click", async () => {
    try {
      button.innerHTML = "Generating...";
      button.style.opacity = "0.6";
      button.style.pointerEvents = "none";

      const emailContent = getEmailContent();

      const response = await fetch("http://localhost:8080/api/email/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emailContent: emailContent,
          tone: "PROFESSIONAL",
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const generatedReply = await response.text();

      // FIXED compose box selector
      const composeBox = document.querySelector(
        '[role="textbox"][g_editable="true"]'
      );

      if (composeBox) {
        composeBox.focus();
        document.execCommand("insertText", false, generatedReply);
      } else {
        console.log("Compose box not found");
      }
    } catch (error) {
      console.error("Error generating reply:", error);
    } finally {
      // RESET BUTTON
      button.innerHTML = "AI Reply";
      button.style.opacity = "1";
      button.style.pointerEvents = "auto";
    }
  });

  toolbar.insertBefore(button, toolbar.firstChild);
}

function getEmailContent() {
  const selectors = [
    ".h7",
    ".a3s.aiL",
    ".gmail_quote",
    '[role="presentation"]',
  ];

  for (const selector of selectors) {
    const content = document.querySelector(selector);
    if (content) {
      return content.innerText.trim();
    }
  }
  return "";
}

function createAiButton() {
  const button = document.createElement("div");
  button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3";
  button.innerHTML = "AI Reply";
  button.style.marginRight = "8px";
  button.setAttribute("role", "button");
  button.setAttribute("data-tooltip", "Generate AI Reply");
  return button;
}

function findComposedToolbar() {
  const selectors = [".btC", ".aDh", '[role="toolbar"]', ".gU.Up"];

  for (const selector of selectors) {
    const toolbar = document.querySelector(selector);
    if (toolbar) {
      return toolbar;
    }
  }

  return null; // FIXED placement
}

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    const addedNodes = Array.from(mutation.addedNodes);

    const hasComposeElements = addedNodes.some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE &&
        (node.matches('.aDh, .btC, [role="dialog"]') ||
          node.querySelector?.('.aDh, .btC, [role="dialog"]'))
    );

    if (hasComposeElements) {
      console.log("Detected compose UI change...");
      setTimeout(injectButton, 300);
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
