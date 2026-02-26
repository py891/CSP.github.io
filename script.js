function toggleMenu(){
  const links = document.querySelector(".links");
  links.classList.toggle("open");
}

document.getElementById("year").textContent = new Date().getFullYear();