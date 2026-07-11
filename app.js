
const whatsappNumber = "917631737406";

document.getElementById("whatsappOrder")?.addEventListener("click", () => {
  const message = [
    "नमस्ते VEDIORA,",
    "मुझे मधुमित्र (MadhuMitra) ऑर्डर करना है।",
    "कीमत: ₹349",
    "मात्रा: 1 पैक (30 टैबलेट्स)",
    "",
    "नाम:",
    "मोबाइल:",
    "पूरा पता:",
    "पिन कोड:"
  ].join("\n");

  window.location.href =
    "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
});
