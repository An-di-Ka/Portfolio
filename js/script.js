const sectionEl = document.querySelectorAll("section"),
  navItems = document.querySelectorAll(".navbar li a");

window.onscroll = () => {
  // Remove underline on links
  let top = window.scrollY,
    tentang = document.querySelector(".tentang").offsetTop;
  if (top < tentang) {
    navItems.forEach((nav) => {
      nav.classList.remove("aktif");
    });
  }

  // Add underline on links
  sectionEl.forEach((section) => {
    let windowTop = window.scrollY,
      sectionTop = section.offsetTop - 300,
      sectionHeight = section.offsetHeight,
      sectionId = section.getAttribute("id");

    if (windowTop >= sectionTop && windowTop < sectionTop + sectionHeight) {
      navItems.forEach((nav) => {
        nav.classList.remove("aktif");

        document
          .querySelector(".navbar li a[href*=" + sectionId + "]")
          .classList.add("aktif");
      });
    }
  });

  // Add logo
  let wadahSosialMedia =
      document.querySelector(".wadah-sosial-media").offsetTop - 100,
    logo = document.querySelector(".logo");
  if (top > wadahSosialMedia) {
    logo.style.opacity = 1;
  } else {
    logo.style.opacity = 0;
  }

  // to Top
  let toTop = document.querySelector(".to-top");
  if (top > 300) {
    toTop.style.opacity = 1;
  } else {
    toTop.style.opacity = 0;
  }
};

// Hamburger Menu
const hamburgerBtn = document.querySelector(".hamburger-menu"),
  navBar = document.querySelector(".navbar"),
  cros1 = document.querySelector(".hamburger-menu span:nth-child(1)"),
  cros2 = document.querySelector(".hamburger-menu span:nth-child(2)");

hamburgerBtn.addEventListener("click", function () {
  navBar.classList.toggle("aktif");
  cros1.classList.toggle("aktif");
  cros2.classList.toggle("aktif");
});

// Klik sembarang untuk nonactive hamburger-menu
addEventListener("click", function (e) {
  if (!hamburgerBtn.contains(e.target)) {
    navBar.classList.remove("aktif");
    cros1.classList.remove("aktif");
    cros2.classList.remove("aktif");
  }
});
