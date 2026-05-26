const waBtn = document.getElementById("waBtn");

const phone = "6287872302798"; 

const msg = "Hey! I have some questions about your pieces! 👀";

const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

waBtn.href = url;
waBtn.target = "_blank";