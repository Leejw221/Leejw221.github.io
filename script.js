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

  function showCopiedState(button) {
    var originalText = button.dataset.originalLabel || button.textContent.trim();
    button.dataset.originalLabel = originalText;
    button.textContent = "Copied!";
    button.classList.add("is-copied");

    window.clearTimeout(Number(button.dataset.resetTimer || 0));
    var timerId = window.setTimeout(function () {
      button.textContent = originalText;
      button.classList.remove("is-copied");
    }, 1800);
    button.dataset.resetTimer = String(timerId);
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (button) {
    button.addEventListener("click", function () {
      var targetId = button.getAttribute("data-copy-target");
      var codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      var text = codeEl.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            showCopiedState(button);
          })
          .catch(function () {
            if (fallbackCopy(text)) {
              showCopiedState(button);
            }
          });
      } else if (fallbackCopy(text)) {
        showCopiedState(button);
      }
    });
  });
})();
