
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("clickMe");

  if (button) {
    button.addEventListener("click", () => {
      alert("Hello! 🎉 You clicked the button.");
    });
  }
});
