// Function to save a note
async function saveNote() {

    const noteInput = document.getElementById("noteInput");

    const note = noteInput.value.trim();

    if (note === "") {
        alert("Please write a note first!");
        return;
    }

    try {
        const response = await fetch("/add_note", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ note: note })
        });

        const result = await response.json();

        if (response.ok) {
            noteInput.value = "";
            loadNotes();
        } else {
            alert(result.error || "Unable to save note");
        }

    } catch (error) {
        alert("Server connection failed!");
        console.error(error);
    }
}


// Function to display saved notes
async function loadNotes() {

    try {
        const response = await fetch("/get_notes");

        const notes = await response.json();

        const notesList = document.getElementById("notesList");

        notesList.innerHTML = "";

        notes.forEach(function(note) {

            const noteDiv = document.createElement("div");

            noteDiv.className = "note";

            noteDiv.textContent = note.content;

            notesList.appendChild(noteDiv);

        });

    } catch (error) {
        console.error("Error loading notes:", error);
    }
}


// Load notes when the page opens
document.addEventListener("DOMContentLoaded", loadNotes);