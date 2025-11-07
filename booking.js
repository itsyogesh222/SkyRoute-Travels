
emailjs.init("YL7LCj66g4NZD-MDR"); 


const params = new URLSearchParams(window.location.search);
const destination = params.get("destination") || "Selected Tour";
const price = params.get("price");
const days = params.get("days");


const images = {
  "Goa Beach Tour": ["goa.jpg", "goa2.jpg"],
  "Rishikesh Adventure": ["Rishikesh.jpg", "Rishikesh2.jpg"],
  "Paris Romantic Trip": ["paris.jpg", "paris2.jpg"],
  "Kerala Backwaters Cruise": ["Kerala.jpg", "Kerala2.jpg"],
  "Leh Ladakh Bike Trip": ["Ladakh.jpg", "Ladakh2.jpg"],
  "Andaman & Nicobar Islands": ["Andaman.jpg", "Andaman2.jpg"]
};


document.getElementById("destTitle").textContent = destination;
document.getElementById("daysText").textContent = days ? `${days} Days` : "";
document.getElementById("priceText").textContent = price ? `₹${Number(price).toLocaleString("en-IN")}` : "";
document.getElementById("destHidden").value = destination;


if (images[destination]) {
  document.getElementById("destImg").src = images[destination][0];
  document.getElementById("destImg2").src = images[destination][1];
} else {
  document.getElementById("destImg").src = "https://via.placeholder.com/600x400?text=No+Image";
  document.getElementById("destImg2").style.display = "none";
}


document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    destination,
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    dates: document.getElementById("dates").value.trim(),
    travellers: document.getElementById("travellers").value,
    message: document.getElementById("message").value.trim()
  };

 
  if (!data.name || !data.email || !data.phone || !data.dates) {
    setStatus("❌ Please fill all required fields.", true);
    return;
  }

 
  emailjs.send("service_y81wnps", "template_nh9217b", data)
    .then(() => {
     
      return emailjs.send("service_y81wnps", "template_l60j97b", data);
    })
    .then(() => {
      setStatus("✅ Booking Confirmed! Confirmation email sent successfully.");
      document.getElementById("bookingForm").reset();
    })
    .catch((error) => {
      console.warn("Customer email may have failed:", error);
      setStatus("✅ Booking Received! Our team will contact you.", false);
    });

});


function setStatus(msg, isError = false) {
  const el = document.getElementById("status");
  el.textContent = msg;
  el.style.color = isError ? "red" : "green";
}
