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
      const consentCb = form.querySelector('input[type="checkbox"][required]');
      if (consentCb && !consentCb.checked) {
        status.textContent = 'Please confirm consent under our Privacy & DPDP Notice before submitting.';
        status.classList.add('visible');
        consentCb.focus();
        return;
      }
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

  // DPDP Act 2023 / GDPR / ePrivacy / CCPA Cookie & Privacy Governance
  const CONSENT_KEY = 'ha_consent_v1';
  const gpcEnabled = Boolean(navigator.globalPrivacyControl);
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieModal = document.getElementById('cookie-modal');
  const legalModal = document.getElementById('legal-modal');
  const legalModalBody = document.getElementById('legal-modal-body');
  const toggleFunctional = document.getElementById('toggle-functional');
  const toggleAnalytics = document.getElementById('toggle-analytics');
  const gpcStatusNote = document.getElementById('gpc-status-note');

  const readConsent = () => {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_KEY}=([^;]*)`));
    if (match) {
      try { return JSON.parse(decodeURIComponent(match[1])); } catch (_) {}
    }
    return null;
  };

  const writeConsent = (prefs) => {
    const payload = {
      necessary: true,
      functional: Boolean(prefs.functional),
      analytics: Boolean(prefs.analytics),
      gpcApplied: gpcEnabled,
      updatedAt: new Date().toISOString()
    };
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${CONSENT_KEY}=${encodeURIComponent(JSON.stringify(payload))}; Max-Age=15552000; Path=/; SameSite=Lax${secure}`;
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(payload)); } catch (_) {}
    if (cookieBanner) cookieBanner.setAttribute('hidden', '');
    return payload;
  };

  const openModalEl = (el) => {
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
  };

  const closeModalEl = (el) => {
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
  };

  const openCookiePrefs = () => {
    const curr = readConsent() || { functional: false, analytics: false };
    if (toggleFunctional) toggleFunctional.checked = gpcEnabled ? false : Boolean(curr.functional);
    if (toggleAnalytics) toggleAnalytics.checked = gpcEnabled ? false : Boolean(curr.analytics);
    if (gpcStatusNote) {
      if (gpcEnabled) gpcStatusNote.removeAttribute('hidden');
      else gpcStatusNote.setAttribute('hidden', '');
    }
    openModalEl(cookieModal);
  };

  const legalDocs = {
    privacy: `
      <div class="legal-doc">
        <h3 id="legal-modal-title">Privacy &amp; Data Protection Notice</h3>
        <p><strong>Data Fiduciary:</strong> Health Aids (406 Global Foyer, Golf Course Road, Sector 43, Gurugram 122002, India)</p>
        <h4>1. Personal Data &amp; Purpose (DPDP Act 2023 / GDPR)</h4>
        <p>Enquiry forms collect institutional/company name, contact name, email, phone number, and product details solely to respond to hospital procurement and manufacturer partnership enquiries via email (<code>info@healthaids.in</code>).</p>
        <h4>2. Consent &amp; Withdrawal</h4>
        <p>Processing relies on your explicit consent. You may withdraw or modify browser storage preferences anytime via <strong>Cookie Settings</strong> in the footer, or request data erasure via our Grievance Officer.</p>
        <h4>3. Grievance Officer &amp; Data Rights</h4>
        <p>Grievance Officer: <strong>info@healthaids.in</strong> &bull; Phone: <strong>+91-9615961587 / 0124-4258167</strong>. We honor <strong>Global Privacy Control (GPC)</strong> signals and do not sell personal data.</p>
      </div>
    `,
    cookies: `
      <div class="legal-doc">
        <h3 id="legal-modal-title">Cookie &amp; Browser Storage Policy</h3>
        <p>Health Aids uses no advertising trackers or unconsented third-party analytics.</p>
        <ul>
          <li><strong>Strictly Necessary:</strong> Stores your consent choice (<code>ha_consent_v1</code>, 180 days).</li>
          <li><strong>Functional &amp; Analytics (Opt-In Only):</strong> Off by default until explicitly enabled.</li>
        </ul>
      </div>
    `,
    terms: `
      <div class="legal-doc">
        <h3 id="legal-modal-title">Terms of Use &amp; Regulatory Notice</h3>
        <p>Health Aids distributes medical devices, pharmaceuticals, and clinical equipment to authorized hospitals, healthcare professionals, and institutional buyers across India subject to applicable CDSCO and manufacturer clearances.</p>
        <h4>Grievance Redressal (India DPDP Act 2023 &amp; IT Rules)</h4>
        <p>Email: <strong>info@healthaids.in</strong> &bull; Address: 406 Global Foyer, Sector 43, Gurugram 122002, India.</p>
      </div>
    `
  };

  if (!readConsent()) {
    if (gpcEnabled) writeConsent({ functional: false, analytics: false });
    else if (cookieBanner) cookieBanner.removeAttribute('hidden');
  }

  document.getElementById('cookie-accept-btn')?.addEventListener('click', () => writeConsent({ functional: true, analytics: true }));
  document.getElementById('cookie-reject-btn')?.addEventListener('click', () => writeConsent({ functional: false, analytics: false }));
  document.getElementById('cookie-customize-btn')?.addEventListener('click', openCookiePrefs);
  document.getElementById('open-cookie-prefs-footer')?.addEventListener('click', openCookiePrefs);

  document.getElementById('cookie-modal-accept')?.addEventListener('click', () => { writeConsent({ functional: true, analytics: true }); closeModalEl(cookieModal); });
  document.getElementById('cookie-modal-reject')?.addEventListener('click', () => { writeConsent({ functional: false, analytics: false }); closeModalEl(cookieModal); });
  document.getElementById('cookie-modal-save')?.addEventListener('click', () => {
    writeConsent({ functional: toggleFunctional?.checked, analytics: toggleAnalytics?.checked });
    closeModalEl(cookieModal);
  });
  document.getElementById('cookie-modal-close')?.addEventListener('click', () => closeModalEl(cookieModal));
  document.getElementById('legal-modal-close')?.addEventListener('click', () => closeModalEl(legalModal));
  cookieModal?.addEventListener('click', (e) => { if (e.target === cookieModal) closeModalEl(cookieModal); });
  legalModal?.addEventListener('click', (e) => { if (e.target === legalModal) closeModalEl(legalModal); });

  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!legalModalBody) return;
      legalModalBody.innerHTML = legalDocs[btn.dataset.openLegal] || legalDocs.privacy;
      openModalEl(legalModal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (cookieModal?.classList.contains('open')) closeModalEl(cookieModal);
      if (legalModal?.classList.contains('open')) closeModalEl(legalModal);
    }
  });
});
