document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Interactive Client Panel tabs in Hero
  const panelTabs = document.querySelectorAll('.panel-tab');
  const panelPanes = document.querySelectorAll('.panel-pane');

  panelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      panelTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      panelPanes.forEach((pane) => {
        const active = pane.dataset.pane === target;
        pane.classList.toggle('is-active', active);
        pane.hidden = !active;
      });
    });
  });

  // Demo upload button inside Panel Klienta preview
  const demoUploadBtn = document.getElementById('demo-upload-btn');
  const demoUploadFeedback = document.getElementById('demo-upload-feedback');

  if (demoUploadBtn && demoUploadFeedback) {
    demoUploadBtn.addEventListener('click', () => {
      demoUploadFeedback.hidden = false;
      demoUploadBtn.textContent = 'Dodano dokument testowy';
      demoUploadBtn.disabled = true;
    });
  }

  // Pricing switch (JDG vs Spółka z o.o.)
  const switchBtns = document.querySelectorAll('.switch-btn');
  const planGroups = document.querySelectorAll('.pricing-grid');

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.planType;

      switchBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      planGroups.forEach((group) => {
        group.hidden = group.dataset.planGroup !== type;
      });
    });
  });

  // Pre-fill selected plan in contact form when clicking a pricing CTA
  const selectedPlanInput = document.getElementById('selected-plan');
  const companyTypeSelect = document.getElementById('company-type');

  document.querySelectorAll('.plan-cta').forEach((cta) => {
    cta.addEventListener('click', () => {
      const planName = cta.dataset.selectPlan;
      if (selectedPlanInput && planName) {
        selectedPlanInput.value = planName;
      }
      if (companyTypeSelect && planName) {
        if (planName.startsWith('Spółka')) {
          companyTypeSelect.value = 'Spółka z o.o.';
        } else {
          companyTypeSelect.value = 'JDG — KPiR';
        }
      }
    });
  });

  // Contact form submission feedback
  const offerForm = document.getElementById('offer-form');
  const formStatus = document.getElementById('form-status');

  if (offerForm && formStatus) {
    offerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('client-name').value.trim();
      const email = document.getElementById('client-email').value.trim();

      if (!name || !email || !email.includes('@')) {
        formStatus.textContent = 'Podaj imię i nazwisko oraz poprawny adres e-mail, abyśmy mogli przygotować wycenę.';
        formStatus.className = 'form-status is-error';
        formStatus.hidden = false;
        return;
      }

      formStatus.textContent = `Dziękujemy, ${name}. Otrzymaliśmy Twoje zapytanie — odezwiemy się na adres ${email} w ciągu jednego dnia roboczego.`;
      formStatus.className = 'form-status is-success';
      formStatus.hidden = false;
      offerForm.reset();
    });
  }
});
