const form = document.getElementById("uploadForm");
const resultEl = document.getElementById("result");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("fileInput");
  if (!input.files.length) {
    resultEl.textContent = "Please select a file!";
    return;
  }
  resultEl.textContent = "Upload image sucessfully✅";
});