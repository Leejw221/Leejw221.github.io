(function () {
  "use strict";

  document.querySelectorAll("[data-bibtex-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var targetId = button.getAttribute("data-bibtex-toggle");
      var drawer = document.getElementById(targetId);
      if (!drawer) return;

      var isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      drawer.hidden = isExpanded;
    });
  });

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();

    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function copyText(text, onSuccess) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(onSuccess)
        .catch(function () {
          if (fallbackCopy(text)) {
            onSuccess();
          }
        });
    } else if (fallbackCopy(text)) {
      onSuccess();
    }
  }

  function showCopiedState(button) {
    var labelEl = button.querySelector(".copy-label");
    var targetEl = labelEl || button;
    var originalText = button.dataset.originalLabel || targetEl.textContent.trim();
    button.dataset.originalLabel = originalText;

    if (labelEl && !button.classList.contains("is-copied")) {
      button.style.minWidth = Math.ceil(button.getBoundingClientRect().width) + "px";
    }

    targetEl.textContent = "Copied!";
    button.classList.add("is-copied");

    window.clearTimeout(Number(button.dataset.resetTimer || 0));
    var timerId = window.setTimeout(function () {
      targetEl.textContent = originalText;
      button.classList.remove("is-copied");
      if (labelEl) {
        button.style.minWidth = "";
      }
    }, 1800);
    button.dataset.resetTimer = String(timerId);
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (button) {
    button.addEventListener("click", function () {
      var targetId = button.getAttribute("data-copy-target");
      var codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      copyText(codeEl.textContent, function () {
        showCopiedState(button);
      });
    });
  });

  document.querySelectorAll("[data-copy-text]").forEach(function (button) {
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy-text");
      if (!text) return;

      copyText(text, function () {
        showCopiedState(button);
      });
    });
  });
})();
