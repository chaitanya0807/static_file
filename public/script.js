
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("clickMe");

  if (button) {
    button.addEventListener("click", () => {
      alert("Hello! 🎉 You clicked the button.");
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("error");
    if (button) {
        button.addEventListener("click", () => {
            alert("Error 404! Page not found");
        });
    }   
});