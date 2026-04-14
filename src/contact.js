export function loadContact() {
  const content = document.getElementById("content");
  content.innerHTML = "";

     const contactContainer = document.getElementById("content");
     contactContainer.innerHTML = `
    <div class="mainContactContent">
  <h2 class="contactHeading">Visit the Lab</h2>
  
  <div class="contactGrid">
    <div class="contactCard">
      <h3>Reach Out</h3>
      <p>123 Shake Boulevard<br>Flavor Town, FT 54321</p>
      <p><strong>Phone:</strong> +1 (555) SHAKE-IT</p>
      <p><strong>Email:</strong> hello@nothingbutshakes.com</p>
    </div>

    <div class="contactCard">
      <h3>Hours</h3>
      <ul class="hoursList">
        <li><span>Mon - Thu:</span> 08:00 - 22:00</li>
        <li><span>Fri - Sat:</span> 09:00 - 00:00</li>
        <li><span>Sunday:</span> 10:00 - 20:00</li>
      </ul>
    </div>
  </div>

  <div class="contactFooter">
    <p>We’re always spinning something new. Follow the drift.</p>
  </div>
</div>
     `;
 };