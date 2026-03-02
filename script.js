document.addEventListener("DOMContentLoaded", function() {

  emailjs.init("gUCP-Lv0zMwFYIM0F");

  const contactSection = document.getElementById("contact");
  const form = document.getElementById("contact-form");
  const thankYou = document.getElementById("thank-you");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("service_pl3aazn",
                     "template_ngpjtch",
                     this)
      .then(function() {

        // ✅ pura contact section hide
        contactSection.style.display = "none";

        // ✅ thank you message show
        thankYou.style.display = "block";
        // 10 sec baad thank you hide & form wapas
        setTimeout(function () {
          thankYou.style.display = "none";
          contactSection.style.display = "block";
          form.reset(); // form clear
        }, 10000); // 10 seconds


      }, function(error) {
        alert("Failed  " + JSON.stringify(error));
      });

  });

});
 function downloadCV() {
    console.log("hello");
  const link = document.createElement("a");
  link.href = "./resumes/resumes.pdf";
  link.download = "Silky_Sinha_Resume.pdf";
  link.click();
}