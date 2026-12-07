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
    baxter: {
      name: 'Baxter',
      subtitle: 'Baxter International Inc. — Hospital & Surgical Care',
      logo: 'assets/principals/baxter.svg',
      about:
        'Baxter is a global medtech leader delivering essential hospital, surgical, and critical care products across operating rooms, ICUs, and inpatient wards worldwide.',
      distributes:
        'Intravenous therapies, infusion systems, parenteral nutrition, surgical hemostats, and hospital consumables across tertiary and multi-specialty hospitals in India.',
      url: 'https://www.baxter.com/'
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
      subtitle: 'Specialized Clinical & Transfusion Diagnostics',
      logo: 'assets/principals/werfen.png',
      about:
        'Werfen is a worldwide leader in specialized diagnostics across Hemostasis, Acute Care Diagnostics, Autoimmunity, and Transfusion & Transplant medicine, serving hospitals and clinical labs globally.',
      distributes:
        'Coagulation and hemostasis analyzers, point-of-care blood gas systems, transfusion & immunohematology diagnostics, and specialized assay reagents.',
      url: 'https://www.werfen.com/'
    },
    solventum: {
      name: 'Solventum',
      subtitle: 'Medical Surgical & Infection Prevention Solutions',
      logo: 'assets/principals/solventum.svg',
      about:
        'Solventum (formerly 3M Health Care) is a global healthcare company operating at the intersection of health science, material science, and clinical workflow safety.',
      distributes:
        'Sterilization assurance products, surgical drapes and tapes, IV site management consumables, wound care dressings, and hospital infection prevention supplies.',
      url: 'https://www.solventum.com/'
    },
    grifols: {
      name: 'Grifols',
      subtitle: 'Plasma-Derived Medicines & Diagnostic Solutions',
      logo: 'assets/principals/grifols.png',
      about:
        'Grifols is a global healthcare company founded in Barcelona, Spain, pioneering plasma-derived medicines, transfusion safety diagnostics, and hospital pharmacy solutions.',
      distributes:
        'Transfusion medicine diagnostics, blood typing gel cards and instrumentation, hospital pharmacy compounding solutions, and specialized clinical care products.',
      url: 'https://www.grifols.com/'
    },
    'organ-recovery-systems': {
      name: 'Organ Recovery Systems',
      subtitle: 'Organ Preservation Devices & Perfusion Solutions',
      logo: 'assets/principals/organ-recovery-systems.png',
      about:
        'Organ Recovery Systems is a global leader in organ preservation technology, supporting transplant centers with hypothermic machine perfusion devices and preservation solutions.',
      distributes:
        'LifePort® organ transporter systems, sterile single-use perfusion circuits, cannulas, and organ preservation solutions (KPS-1® / SPS-1®) for transplant hospitals.',
      url: 'https://www.organ-recovery.com/'
    },
    'abbott-diagnostics': {
      name: 'Abbott Diagnostics',
      subtitle: 'Abbott Core Laboratory & Point-of-Care Diagnostics',
      logo: 'assets/principals/abbott-diagnostics.png',
      about:
        'Abbott Diagnostics is a global leader in in vitro diagnostics, providing automated laboratory instruments, assays, and point-of-care testing systems that inform clinical decisions worldwide.',
      distributes:
        'Automated immunoassay and clinical chemistry analyzers, hematology systems, diagnostic test kits, reagents, and laboratory consumables across hospital and reference labs.',
      url: 'https://www.corelaboratory.abbott/'
    },
    natrox: {
      name: 'NATROX® Wound Care',
      subtitle: 'Continuous Topical Oxygen Therapy (Inotec AMD Ltd.)',
      logo: 'assets/principals/natrox.png',
      about:
        'NATROX® Wound Care (developed by Inotec AMD Ltd., UK) pioneers portable Continuous Topical Oxygen Therapy (cTOT) technologies designed to promote healing in hard-to-heal and chronic wounds.',
      distributes:
        'NATROX® O₂ oxygen generators, sterile oxygen delivery systems, and advanced chronic wound therapy consumables for diabetic foot, venous, and surgical wound care.',
      url: 'https://www.natroxwoundcare.com/'
    },
    'medskin-solutions': {
      name: 'MedSkin Solutions',
      subtitle: 'MedSkin Solutions Dr. Suwelack AG — Biomaterials & Regenerative Medicine',
      logo: 'assets/principals/medskin-solutions.png',
      about:
        'MedSkin Solutions Dr. Suwelack AG is a German biotechnology and medical device manufacturer specializing in native collagen biomaterials and regenerative tissue scaffolds.',
      distributes:
        'Biological dermal reconstruction matrices, collagen-elastin tissue scaffolds, and regenerative biomaterials for reconstructive, burn, trauma, and surgical care.',
      url: 'https://www.medskin-suwelack.com/'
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
