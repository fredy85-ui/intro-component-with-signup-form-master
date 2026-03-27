const $form = document.querySelector(".logging__form");
const $fields = document.querySelectorAll(".logging__data");
const $emailError= document.querySelector(".email-error");
$form.addEventListener("submit", (e) => {
  e.preventDefault();
    console.log("funciona");

  $fields.forEach((field) => {
    const $input = field.querySelector(".verify");
    const $errorImg = field.querySelector(".icono");
    const $errorSpan = field.querySelector(".logging__error");

    // 🔹 RESET (ocultar errores antes de validar)
    $errorImg.classList.add("desactivate");
    $errorSpan.classList.add("desactivate");

    // 🔸 VALIDAR VACÍO
    if ($input.validity.valueMissing) {
      $errorImg.classList.remove("desactivate");
      $errorSpan.classList.remove("desactivate");
      $emailError.classList.remove("desactivate");
      $input.placeholder="";
      $input.classList.add("error")
    }
    
    // 🔸 VALIDAR EMAIL
    if ($input.type === "email" && $input.validity.typeMismatch) {
      $errorImg.classList.remove("desactivate");
      $input.classList.add("error")
      $errorSpan.classList.remove("desactivate");
    }
  });
});

$fields.forEach((field) => {
  const $input = field.querySelector(".verify");
  const $errorImg = field.querySelector(".icono");
  const $errorSpan = field.querySelector(".logging__error");

  $input.addEventListener("focus", () => {
    $errorImg.classList.add("desactivate");
    $errorSpan.classList.add("desactivate");
    $input.classList.remove("error")
    $emailError.classList.add("desactivate")
    if($input.id==="first-name"){
      $input.placeholder="First Name"
    }
    if($input.id==="last-name"){
      $input.placeholder="Last Name"
    }
    if($input.id==="email-address"){
      $input.placeholder="Email Address"
    }
    if($input.id==="password"){
      $input.placeholder="Password"
    }

  });
});
