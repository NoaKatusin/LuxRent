document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form[data-msg]");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let ok = true;
    form.querySelectorAll("[required]").forEach(el => {
      if (!el.value || el.value.trim() === "") {
        ok = false;
        el.classList.add("is-invalid");
      } else {
        el.classList.remove("is-invalid");
      }
    });

    const out = document.getElementById("poruka");
    if (!out) return;

    if (ok) {
      out.className = "alert alert-success mt-3";
      out.textContent = form.getAttribute("data-msg");
      form.reset();
    } else {
      out.className = "alert alert-danger mt-3";
      out.textContent = "Molimo ispunite sva obavezna polja.";
    }
  });

  const year = document.getElementById("god");
  if (year) year.textContent = new Date().getFullYear();
});
