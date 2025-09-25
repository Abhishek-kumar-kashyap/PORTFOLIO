// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card').forEach((el) => {
    observer.observe(el);
});

// Form submission
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // Add your form handling logic
});
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let formData = new FormData(e.target);
    let jsonData = {};
    formData.forEach((value, key) => jsonData[key] = value);
  
    fetch("YOUR_SCRIPT_URL", { // Replace with deployed Apps Script URL
      method: "POST",
      body: JSON.stringify(jsonData),
      headers: { "Content-Type": "application/json" }
    })
    .then(response => response.text())
    .then(data => alert(data));
  });
  function doPost(e) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Form Responses"); // Change to your sheet name
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([new Date(), data.name, data.email, data.message]); // Adjust fields as needed
  
    return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
  }

  document.getElementById("mobile").addEventListener("input", function (e) {
    this.value = this.value.replace(/\D/g, ""); // Remove non-numeric characters
});

  