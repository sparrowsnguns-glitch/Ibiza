// Smooth scroll
const quizSection = () =>
    window.scrollTo({
        top: document.querySelector(".quiz").offsetTop - 40,
        behavior: "smooth",
    });

document.getElementById("startQuiz").onclick = quizSection;
document.getElementById("startQuiz2").onclick = quizSection;

// WhatsApp Booking
document.getElementById("whatsappBtn").onclick = () => {
    const name = document.getElementById("clientName").value.trim();
    const phone = "YOUR_WHATSAPP_NUMBER"; // add number

    const text = encodeURIComponent(
        `Hello! I'd like to book a Maderotherapy session. My name: ${name}`
    );

    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
};
