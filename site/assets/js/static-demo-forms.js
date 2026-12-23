(() => {
  document.querySelectorAll('form[data-static-demo-form]').forEach((form) => {
    const button = form.querySelector('[data-static-demo-submit]');
    const status = form.querySelector('.vertice-form__notice');
    if (!button || !status) return;
    button.addEventListener('click', () => {
      const fields = [...form.querySelectorAll('[data-static-demo-field]')];
      const invalid = fields.find((field) => field.required && !field.value.trim());
      if (invalid) { invalid.focus(); invalid.reportValidity(); return; }
      const email = fields.find((field) => field.dataset.staticDemoField === 'email');
      if (email && !email.validity.valid) { email.focus(); email.reportValidity(); return; }
      status.textContent = 'A demonstração não transmitiu nem armazenou os dados e não realizou agendamento.';
      status.classList.add('vertice-form__notice--active');
      status.focus();
    });
  });
})();
