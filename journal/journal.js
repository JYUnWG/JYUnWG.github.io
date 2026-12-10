function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

for (const [category, entries] of Object.entries(journalEntries)) {
  if (!entries.length) continue;
  const section = document.getElementById(category);
  const list = document.createElement("ul");
  for (const entry of entries) {
    const item = document.createElement("li");
    const url = httpsUrl(entry.url);
    const title = document.createElement(url ? "a" : "strong");
    if (url) title.href = url;
    title.textContent = entry.title;
    item.append(title);
    const metadata = [entry.date, entry.place].filter(Boolean).join(" ・ ");
    if (metadata) {
      const detail = document.createElement("p");
      detail.className = "meta";
      detail.textContent = metadata;
      item.append(detail);
    }
    if (entry.note) {
      const note = document.createElement("p");
      note.textContent = entry.note;
      item.append(note);
    }
    list.append(item);
  }
  section.querySelector(".empty").replaceWith(list);
}

const formUrl = httpsUrl(submissionFormUrl);
if (formUrl) {
  document.getElementById("form-link").href = formUrl;
  document.getElementById("form-closed").hidden = true;
  document.getElementById("form-open").hidden = false;
}
