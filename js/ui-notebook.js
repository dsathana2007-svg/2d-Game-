/**
 * Botanist growth records modal drawer and case selector.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function createNotebookController(onSelectCase) {
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const closeBtn = document.getElementById("btn-close-modal");

    function close() {
      overlay.classList.add("hidden");
    }

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    function openRecords(cases, progress, currentIndex) {
      titleEl.textContent = "Botanist Growth Records";
      bodyEl.innerHTML = "";
      cases.forEach((item, idx) => {
        const solved = progress.completed[item.id];
        const card = document.createElement("div");
        card.className = "record-item";
        const starsText = solved ? "★".repeat(solved.stars) + "☆".repeat(3 - solved.stars) : "Unsolved";
        card.innerHTML = `
          <strong>${item.title}</strong> <em>(${item.species})</em><br/>
          <small>${item.growthLog}</small><br/>
          <small>Status: ${starsText}</small>
        `;
        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "btn btn-secondary";
        jumpBtn.style.marginTop = "6px";
        jumpBtn.textContent = idx === currentIndex ? "Current Case" : "Inspect Tree";
        jumpBtn.addEventListener("click", () => {
          onSelectCase(idx);
          close();
        });
        card.appendChild(document.createElement("br"));
        card.appendChild(jumpBtn);
        bodyEl.appendChild(card);
      });
      overlay.classList.remove("hidden");
    }

    return { openRecords, close };
  }

  ns.Notebook = {
    createNotebookController,
  };
})(window);
