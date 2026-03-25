// const ourItemDiv = document.getElementsByClassName("item");
const ourItemDiv = document.getElementsByClassName("item");
const openItem = document.getElementsByClassName("iconOpen");
const closeIcon = document.getElementsByClassName("iconClose");
for (let i = 0; i < ourItemDiv.length; i++) {
  closeIcon[i].style.display = "none";
  ourItemDiv[i].addEventListener("click", () => {
    const result = ourItemDiv[i].classList.toggle("active");
    if (result) {
      closeIcon[i].style.display = "block";
      openItem[i].style.display = "none";
    } else {
      closeIcon[i].style.display = "none";
      openItem[i].style.display = "block";
    }
  });
}
