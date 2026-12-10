const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertInline(text) {
  return text
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*(?!\*)/g, "<strong>$1</strong>")
    .replace(/__(.+?)__(?!_)/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\b_(.+?)_\b/g, "<em>$1</em>");
}

function convertLine(line) {
  const heading = line.match(/^ *(#{1,3}) (.*)$/);
  if (heading) {
    const level = heading[1].length;
    return `<h${level}>${convertInline(heading[2])}</h${level}>`;
  }

  const quote = line.match(/^ *> (.*)$/);
  if (quote) {
    return `<blockquote>${convertInline(quote[1])}</blockquote>`;
  }

  return convertInline(line);
}

function convertMarkdown() {
  const lines = markdownInput.value.split(/\r?\n/);
  return lines.map(convertLine).join("");
}

function updateOutput() {
  const html = convertMarkdown();
  htmlOutput.textContent = html;
  preview.innerHTML = html;
}

markdownInput.addEventListener("input", updateOutput);
updateOutput();
