const draggable = document.querySelectorAll(".draggable");
const dropzone = document.querySelectorAll(".dropzone");
draggable.forEach((item) => {
  item.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", item.id);
    console.log(e.dataTransfer);
  });
});

dropzone.forEach((item) => {
  item.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  item.addEventListener("drop", (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const draggedElement = document.getElementById(id);
    if (draggedElement) {
      item.appendChild(draggedElement);
    }
  });
});
