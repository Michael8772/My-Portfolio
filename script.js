
      const menuToggle = document.querySelector(".menu-toggle");
      const navLinks = document.querySelector(".nav-links");

      if (menuToggle && navLinks) {

      menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "arial-label", 
            isOpen ? "Close navigation menu" : "Open navigation menu");
      });

      navLinks.querySelectorAll("a") .forEach(function (link) {

        link.addEventListener("click", function () {

          navLinks.classList.remove("active");

          menuToggle.setAttribute("aria-expanded", "false");

          menuToggle.setAttribute(
            "aria-label", 
            "Open navigation menu");
        });
      });
    }
