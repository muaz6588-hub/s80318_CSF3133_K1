document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep footer copyright year up to date
  const yearEl = document.getElementById("copyrightYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navbar menu automatically after clicking a nav link
  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll("#resortNav .nav-link");
  if (navCollapseEl && window.bootstrap) {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, { toggle: false });
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992 && navCollapseEl.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
  }

  // 3. Pre-select room in enquiry form when a "Book" button is clicked
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 4. Bootstrap form validation + confirmation alert
  const form = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (successAlert) successAlert.classList.add("d-none");
        return;
      }

      form.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});