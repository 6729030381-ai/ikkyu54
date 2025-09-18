document.getElementById("promoBtn").addEventListener("click", function () {
  const promoSection = document.getElementById("promotion");
  
  // แสดง section ถ้ายังไม่แสดง
  promoSection.classList.remove("hidden");

  // เลื่อนลงไปยังส่วนโปรโมชั่น
  promoSection.scrollIntoView({ behavior: "smooth" });
});
