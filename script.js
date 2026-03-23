document.addEventListener("DOMContentLoaded", function () {

  /* DARK MODE */

  const btn = document.getElementById("toggle-theme");

  btn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      btn.innerText = "☀️";
    } else {
      btn.innerText = "🌙";
    }
  });

  /* EFEITO DIGITANDO */

  const text = "Jaqueline";
  let index = 0;
  const speed = 100;
  const element = document.getElementById("typing");

  function typeWriter() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeWriter, speed);
    }
  }

  typeWriter();

  /* FORMULÁRIO */

  const form = document.getElementById("formContato");
  const msg = document.getElementById("msg");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    if (!nome || !email || !mensagem) {
      msg.innerText = "Preencha todos os campos!";
      msg.style.color = "red";
      return;
    }

    if (!email.includes("@")) {
      msg.innerText = "E-mail inválido!";
      msg.style.color = "red";
      return;
    }

    msg.innerText = "Mensagem enviada com sucesso!";
    msg.style.color = "green";

    form.reset();
  });

});