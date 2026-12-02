document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Principals profile data
  const principals = {
    immucor: {
      name: 'Immucor',
      subtitle: 'Transfusion & Transplantation Diagnostics (a Werfen company)',
      logo: 'assets/principals/immucor.png',
      about:
        'Immucor is a global leader in transfusion and transplantation in vitro diagnostics, helping blood banks, donor centers, and clinical laboratories deliver safe, compatible blood and transplant testing worldwide.',
      distributes:
        'Automated immunohematology analyzers, blood typing and antibody screening reagents, solid-phase assays, and transfusion laboratory consumables across Indian hospital blood centers.',
      url: 'https://transfusionandtransplant.werfen.com/'
    },
    'fresenius-kabi': {
      name: 'Fresenius Kabi',
      subtitle: 'Infusion, Transfusion & Clinical Nutrition',
      logo: 'assets/principals/fresenius-kabi.svg',
      about:
        'Fresenius Kabi is a global healthcare company specializing in lifesaving medicines and technologies for infusion, transfusion, and clinical nutrition used in critical and chronic care.',
      distributes:
        'Parenteral nutrition formulations, intravenous therapies, infusion technologies, and hospital-grade transfusion consumables for ICUs, surgical wards, and oncology centers.',
      url: 'https://www.fresenius-kabi.com/'
    },
    vantive: {
      name: 'Vantive',
      subtitle: 'Vital Organ & Renal Care Therapies',
      logo: 'assets/principals/vantive.svg',
      about:
        'Vantive is a global vital organ therapy company dedicated to extending lives through innovative chronic kidney care, acute organ support, and connected dialysis solutions.',
      distributes:
        'Peritoneal dialysis (PD) solutions and cyclers, hemodialysis equipment and dialyzers, and continuous renal replacement therapy (CRRT) systems for nephrology and critical care.',
      url: 'https://www.vantive.com/'
    },
    werfen: {
      name: 'Werfen',
      subtitle: 'Specialized Clinical Diagnostics',
      logo: 'assets/principals/werfen.png',
      about:
        'Werfen is a worldwide leader in specialized diagnostics across Hemostasis, Acute Care Diagnostics, Autoimmunity, and Transfusion, serving hospitals and independent laboratories globally.',
      distributes:
        'Coagulation and hemostasis analyzers, point-of-care blood gas and acute care systems, specialized assay reagents, and laboratory automation consumables.',
      url: 'https://www.werfen.com/'
    },
    solventum: {
      name: 'Solventum',
      subtitle: 'Medical Surgical & Infection Prevention Solutions',
      logo: 'assets/principals/solventum.svg',
      about:
        'Solventum (formerly 3M Health Care) is a global healthcare company operating at the intersection of health science, material science, and clinical workflow safety.',
      distributes:
        'Sterilization assurance products, surgical drapes and tapes, IV site management consumables, and hospital infection prevention supplies.',
      url: 'https://www.solventum.com/'
    }
  };

  // Principal profile modal
  const modal = document.getElementById('principal-modal');
  const modalClose = document.getElementById('modal-close');
  const modalLogo = document.getElementById('modal-logo');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalAbout = document.getElementById('modal-about');
  const modalDistributes = document.getElementById('modal-distributes');
  const modalUrl = document.getElementById('modal-url');

  const openModal = (key) => {
    const data = principals[key];
    if (!data || !modal) return;
    modalLogo.src = data.logo;
    modalLogo.alt = `${data.name} logo`;
    modalTitle.textContent = data.name;
    modalSubtitle.textContent = data.subtitle;
    modalAbout.textContent = data.about;
    modalDistributes.textContent = data.distributes;
    modalUrl.href = data.url;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.principal-card[data-principal]').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.principal));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Enquiry form handlers (Hospitals & Buyers / Manufacturers)
  const bindEnquiryForm = (formId, statusId, subjectPrefix) => {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const lines = [];
      for (const [key, val] of formData.entries()) {
        if (String(val).trim()) {
          lines.push(`${key}: ${String(val).trim()}`);
        }
      }
      const subject = encodeURIComponent(`${subjectPrefix} — Health Aids Enquiry`);
      const body = encodeURIComponent(lines.join('\n'));
      status.textContent =
        'Thank you. Your enquiry has been prepared — opening your email client to send directly to info@healthaids.in.';
      status.classList.add('visible');
      window.location.href = `mailto:info@healthaids.in?subject=${subject}&body=${body}`;
      form.reset();
    });
  };

  bindEnquiryForm('buyer-form', 'buyer-status', 'Hospital / Buyer Enquiry');
  bindEnquiryForm('manufacturer-form', 'manufacturer-status', 'Manufacturer Distribution Partnership');
});
