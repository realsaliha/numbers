const draggable_list = document.getElementById("draggable-list");
const check = document.getElementById("check");

const richestPeople = [
  "Elon Musk",
  "Larry Page",
  "Sergey Brin",
  "Jeff Bezos",
  "Mark Zuckerberg",
  "Larry Ellison",
  "Jensen Huang",
  "Bernard Arnault",
  "Warren Buffett",
  "Rob Walton"
];

const listItems = [];
let dragStartIndex;

createList()

function createList() {
    [...richestPeople]
    .map((a) => ({ value: a, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((a) => a.value)
    .forEach((person, index) => {

        const listItem = document.createElement("li");
        listItem.classList.add("over");

        listItem.setAttribute("data-index", index);
        listItem.innerHTML = `
        <span class="number">${index + 1}</span>
        <div class="draggable" draggable="true">
        <p class="person-name">${person}</p> 
        <i class="fa-solid fa-grip-lines"></i>
        </div>
        `;
        listItems.push(listItem);
        draggable_list.appendChild(listItem);
      });
    addEventListener()   
}
function dragStart(){
      dragStartIndex = +this.closest("li").getAttribute("data-index");
}
function dragEnter(){
      this.classList.add("over");
}
function dragLeave(){
      this.classList.remove("over");
}
function dragOver(e){
   e.preventDefault();
}
function dragDrop(){
       const dragEndIndex = +this.getAttribute("data-index");
       swapItems(dragStartIndex, dragEndIndex);
       this.classList.remove("over");
}
function swapItems(fromIndex, toIndex) {
  const itemOne = listItems[fromIndex].querySelector(".draggable");
  const itemTwo = listItems[toIndex].querySelector(".draggable");
  const numberOne = listItems[fromIndex].querySelector(".number");
  const numberTwo = listItems[toIndex].querySelector(".number");

  // Swap the draggable elements
  listItems[fromIndex].appendChild(itemTwo);
  listItems[toIndex].appendChild(itemOne);

   listItems[fromIndex].insertBefore(numberTwo, listItems[fromIndex].firstChild);
  listItems[toIndex].insertBefore(numberOne, listItems[toIndex].firstChild);
}

function checkOrder(){
    listItems.forEach((listItem, index) => {
        const personName = listItem.querySelector(".draggable").innerText.trim();

        if (personName !== richestPeople[index]){
            listItem.classList.add("wrong");
        } else {
            listItem.classList.remove("wrong");
            listItem.classList.add("right");
        }
    });
}
// function dragEnter(){
    
// }
// function dragLeave(){
     
// }

function addEventListener(){
    const draggables = document.querySelectorAll(".draggable");
    const dragListItems = document.querySelectorAll(".draggable-list li");

    draggables.forEach(draggable => {
        draggable.addEventListener("dragstart", dragStart)
    });

    dragListItems.forEach((item) => {
        item.addEventListener("dragover", dragOver)
        item.addEventListener("drop", dragDrop)
        item.addEventListener("dragenter", dragEnter)
        item.addEventListener("dragleave", dragLeave)
    });
}

check.addEventListener('click', checkOrder)
 

