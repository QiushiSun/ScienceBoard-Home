(() => {
  const copyButton = document.querySelector("#copy-citation");
  const citation = document.querySelector("#citation-code");
  const copyStatus = document.querySelector("#copy-status");

  if (copyButton && citation && copyStatus) {
    const copyLabel = copyButton.textContent.trim();
    let resetCopyLabel;

    copyButton.addEventListener("click", async () => {
      clearTimeout(resetCopyLabel);
      copyButton.disabled = true;
      copyStatus.textContent = "";
      try {
        await navigator.clipboard.writeText(citation.textContent);
        copyButton.textContent = "Copied";
        copyStatus.textContent = "Citation copied to clipboard.";
        resetCopyLabel = setTimeout(() => {
          copyButton.textContent = copyLabel;
        }, 2000);
      } catch {
        copyButton.textContent = copyLabel;
        copyStatus.textContent = "Copy failed. Select the citation text and copy it manually.";
      } finally {
        copyButton.disabled = false;
      }
    });
  }

})();
