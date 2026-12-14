//   كود بسيط لفتح وقفل القائمة في الموبايل 

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

 menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  // تغيير شكل الأيقونة بين الثلاث شرطات وعلامة X
  const icon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("show")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
});
