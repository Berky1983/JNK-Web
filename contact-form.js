(() => {
  const allowedModels = new Set([
    "S510",
    "L510s",
    "E510",
    "E510s",
    "F510",
    "A510s",
    "E710",
  ]);

  const form = document.getElementById("inquiryForm");
  const note = document.getElementById("formNote");
  if (!form || !note) return;

  const params = new URLSearchParams(window.location.search);
  const requestedModel = params.get("model") || "";
  const model = allowedModels.has(requestedModel) ? requestedModel : "";
  const messageField = form.elements.message;

  if (params.get("sent") === "1") {
    note.textContent = "Děkujeme, poptávka byla odeslána.";
  }

  if (model && !messageField.value) {
    messageField.value = `Dobrý den,\n\nmám zájem o frekvenční měnič TECO ${model}. Prosím kontaktujte mě ohledně výběru vhodného typu.\n\n`;
  }

  form.addEventListener("submit", (event) => {
    note.dataset.state = "";

    if (!form.reportValidity()) {
      event.preventDefault();
      return;
    }

    const captchaResponse = form.querySelector('[name="h-captcha-response"]');
    if (!captchaResponse || !captchaResponse.value.trim()) {
      event.preventDefault();
      note.dataset.state = "error";
      note.textContent = "Potvrďte prosím, že nejste robot.";
      return;
    }

    const subjectModel = model ? ` TECO ${model}` : " TECO";
    const redirectUrl = new URL(window.location.pathname, window.location.origin);
    redirectUrl.searchParams.set("sent", "1");
    redirectUrl.hash = "poptavka";

    form.elements.subject.value = `Poptávka${subjectModel} z webu`;
    form.elements.replyto.value = form.elements.email.value.trim();
    form.elements.redirect.value = redirectUrl.toString();

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    note.textContent = "Odesílám poptávku...";
  });
})();
