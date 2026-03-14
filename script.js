const form = document.querySelector("#form-container");
const listItem = document.querySelector("#items");
const search = document.querySelector("#Search");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const rollno = document.getElementById("rollno").value;

    const li = document.createElement("li");
    li.style.listStyle = "none"

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.backgroundColor = "green";

    editBtn.addEventListener("click", () => {
        // const newName = prompt("Edit Name")
        // const newRollno = prompt("Edit RollNo")
        // if(newName || newRollno){
        //     li.firstChild.textContent = newName + " - " + newRollno + " ";
        // }

        const text = li.firstChild.textContent;
        const data = text.split(" - ");

        document.getElementById("name").value = data[0];
        document.getElementById("rollno").value = data[1];

        li.remove();
    })

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete"
    deleteBtn.style.backgroundColor = "red"

    deleteBtn.addEventListener("click", () => {
        li.remove();
    })

    li.textContent = name + " - " + rollno;

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    listItem.appendChild(li);

    form.reset();
})
search.addEventListener("input", () => {
    const searchText = search.value.toLowerCase();
    const students = document.querySelectorAll("#items li");

    students.forEach(function(student) {
        const text = student.textContent.toLowerCase();

        if(text.includes(searchText)) {
            student.style.display = "";
        }
        else{
            student.style.display = "none";
        }
    })
})