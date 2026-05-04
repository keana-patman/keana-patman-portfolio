//---------variables-----------
const projects = [
    {title: "2D Rubik's Cube", details: "Languages: Java <br> This project is a 2D implementation of a working Rubik's Cube. Users can interact with the program by typing\
        in inputs to tell the computer which way to rotate the cube. The cube can print out in the terminal after every turn and can tell you how to solve it once you finish manually scrambling\
        it. <br> Built with 2D arrays and value switching.", linkText: "View Code in GitHub", href: "https://github.com/keana-patman/CS-152/tree/main/the-cube"},
    {title: "Go Board", details: "Languages: Java <br> This project is an implementation of a Go board. It is fully playable with placing pieces, capturing territory and calculating a score. Players\
        can place thier piece by typing in coordinates in the terminal. Rules like no suicides are also in effect. <br> Built with 2D arrays and recursion.", linkText: "View Code in GitHub", href: "https://github.com/keana-patman/CS-152/tree/main/go-board"},
    {title: "Living World Simulation", details: "Languages: Java <br> This project is a simulated environment where different creatures interact with the world around them. Features life cycle, reproduction, feeding, and death.\
        Collaboration with other classmates. Features a theme from The Dark Crystal. <br> Built with Object Oriented Programming and JFrame.", linkText: "View Code in GitHub", href: "https://github.com/UM-CS/project-4-the-dark-crystal-simulation"},
    {title: "Website Emulation Practice", details: "Languages: HTML, CSS, JavaScript <br> This project is an emmulation of a website to further learn and understand the capabilities of Web Development.\
        Website mimics the Applebee's home page and does not have working links. <br> Built with Flexbox and simple CSS.", linkText: "View Code in GitHub", href: "https://github.com/keana-patman/patman-csci181-p1"},
];

let modal = document.querySelector("#project-modal");
let modalTitle = document.querySelector("#modal-title");
let modalDetails = document.querySelector("#modal-text");
let modalLink = document.querySelector("#modal-link");
let modalClose = document.querySelector("#close-button");

let cards = document.querySelectorAll(".project-card");

//----------functions-----------
function openModalByIndex(index) {
  const project = projects[index];
  if (!project) return;

  modalTitle.textContent = project.title;
  modalDetails.innerHTML = project.details;
  modalLink.textContent = project.linkText;
  modalLink.href = project.href;

  modal.showModal();
  modal.focus();

  document.body.style.overflow = "hidden";
}

function onCardClicked(event) {
  const clicked_card = event.currentTarget;
  const index = Number(clicked_card.dataset.index);
  openModalByIndex(index);
}

function closeModal(){
    modal.close();
}    

//--------------event listeners--------------
for(const card of cards){
    card.addEventListener("click", onCardClicked);
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("close", function () {
  document.body.style.overflow = "";
});