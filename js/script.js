// navbar styling on scroll
const navbar = document.querySelector("nav");
window.onscroll = () => {
  const logo = navbar.querySelectorAll("a.logo , button");
  const links = navbar.querySelectorAll("a:not(.logo)");
  if (window.scrollY > 50) {
    navbar.classList.remove("bg-transparent");
    navbar.classList.add("bg-[#faf8f4]/90", "backdrop-blur-sm", "shadow-lg");
    // nav elements style
    logo.forEach((el) => {
      el.classList.replace("text-white", "text-[#3d2b1f]");
      //  nav button style
      el.classList.contains("border-white/50")
        ? el.classList.replace("border-white/50", "border-[#8b7355]")
        : null;
    });
    links.forEach((link) =>
      link.classList.replace("text-white/95", "text-[#8b7355]"),
    );
  } else {
    navbar.classList.remove("bg-[#faf8f4]/90", "backdrop-blur-sm", "shadow-lg");
    navbar.classList.add("bg-transparent");
    // nav elements style
    logo.forEach((el) => {
      el.classList.replace("text-[#3d2b1f]", "text-white");
      // nav button style
      el.classList.contains("border-[#8b7355]")
        ? el.classList.replace("border-[#8b7355]", "border-white/50")
        : null;
    });
    links.forEach((link) =>
      link.classList.replace("text-[#8b7355]", "text-white/95"),
    );
  }
};

// menu in mobile
const menuBtn =document.querySelector('.menu-icon')
const mobileMenu = document.querySelector('.mobile-menu')

menuBtn.onclick = () => {
  mobileMenu.classList.toggle('hidden')
  mobileMenu.classList.toggle('flex')
}
mobileMenu.querySelectorAll('a , button').forEach(el => {
    el.onclick = () => {
        mobileMenu.classList.replace('flex' , 'hidden')
    }
})