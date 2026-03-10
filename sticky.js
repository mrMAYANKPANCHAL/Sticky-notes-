const addBtn = document.getElementById("addBtn")
const container = document.getElementById("notesContainer")

let notes = JSON.parse(localStorage.getItem("notes")) || []

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes))
}

function renderNotes(){

    container.innerHTML=""

    notes.forEach((note,index)=>{

        const noteDiv = document.createElement("div")
        noteDiv.className="note"
        noteDiv.style.background = note.color

        const textarea = document.createElement("textarea")
        textarea.value = note.text

        textarea.addEventListener("input",()=>{
            notes[index].text = textarea.value
            saveNotes()
        })

        const deleteBtn = document.createElement("span")
        deleteBtn.innerHTML="❌"
        deleteBtn.className="delete"

        deleteBtn.onclick = ()=>{
            notes.splice(index,1)
            saveNotes()
            renderNotes()
        }

        const colorPicker = document.createElement("input")
        colorPicker.type="color"
        colorPicker.value = note.color
        colorPicker.className="color"

        colorPicker.addEventListener("input",()=>{
            noteDiv.style.background = colorPicker.value
            notes[index].color = colorPicker.value
            saveNotes()
        })

        noteDiv.appendChild(deleteBtn)
        noteDiv.appendChild(textarea)
        noteDiv.appendChild(colorPicker)

        container.appendChild(noteDiv)

    })

}

addBtn.onclick = ()=>{

    notes.push({
        text:"",
        color:"#ffff88"
    })

    saveNotes()
    renderNotes()

}

renderNotes()