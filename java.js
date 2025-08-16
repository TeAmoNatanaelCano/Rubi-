onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};

document.addEventListener("DOMContentLoaded", function() {
  const text = "Con mucho cariño para ti 💕✨";
  const typedElement = document.getElementById("typed");
  let i = 0;
  
  function typeEffect() {
    if (i < text.length) {
      typedElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeEffect, 100); // velocidad de escritura
    }
  }
  
  typeEffect();
});document.addEventListener("DOMContentLoaded", function() {
  const text = "Con mucho cariño para ti 💕✨";
  const typedElement = document.getElementById("typed");
  let i = 0;
  
  function typeEffect() {
    if (i < text.length) {
      typedElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeEffect, 100); // velocidad de escritura
    }
  }
  
  typeEffect();
});