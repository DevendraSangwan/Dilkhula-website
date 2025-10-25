const textarea = document.getElementById('input');
const entriesDiv = document.getElementById('entries');

// Console me real-time show karna
textarea.addEventListener('input', function() {
    console.clear();
    console.log(textarea.value);
});

// Save button functionality
function saveEntry() {
    const text = textarea.value.trim();
    if (text === "") return alert("😅 Pehle kuch likho!");

    const entry = document.createElement('div');
    entry.className = "entry";

    // Emoji-friendly: ❤️ text ke start me add
    entry.textContent = "💌 " + text;
    entriesDiv.prepend(entry); // latest entry upar show ho

    // Clear textarea
    textarea.value = "";
}
