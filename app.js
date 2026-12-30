(function () {
  const TRANSLATIONS = {
    en: {
      pageTitleHome: "[Clinic Name] | Dr. [Full Name]",
      pageTitlePrivacy: "Privacy Policy | [Clinic Name]",
      pageTitleTerms: "Terms & Disclosures | [Clinic Name]",
      navAria: "Primary navigation",
      a11yToolbarAria: "Accessibility controls",
      langGroupAria: "Language",
      sizeGroupAria: "Text size",
      themeGroupAria: "Theme",
      readingGroupAria: "Reading options",
      actionsGroupAria: "Page actions",
      skip: "Skip to content",
      backHome: "← Back to About",
      a11yToggle: "Accessibility",
      sizeLabel: "Text",
      sizeDefault: "Normal",
      sizeLarge: "Large",
      sizeLarger: "XL",
      themeLabel: "Theme",
      themeLight: "Light",
      themeDark: "Dark",
      themeSystemLight: "System (L)",
      themeSystemDark: "System (D)",
      highContrast: "Contrast",
      extraSpacing: "Spacing",
      printPage: "Print",
      resetA11y: "Reset",
      statusLine: "Maharashtra · Registration Active",
      clinicName: "[Clinic Name]",
      doctorName: "Dr. [Full Name]",
      qualifications: "[MBBS, MD/MS]",
      heroDoctors: "Dr. [Full Name 1] & Dr. [Full Name 2]",
      heroClinicType: "[Allopathy / General Clinic]",
      heroDoctorsCountLabel: "MMC Registered Doctors",
      heroDoctorsCount: "2 Active Practitioners",
      mmcLabel: "MMC Reg. No.",
      nmrLabel: "NMR ID",
      estLabel: "Establishment Reg.",
      estAuthority: "[Local Authority]",
      navHome: "About",
      navDoctors: "Doctors",
      navDetails: "Timings",
      navRates: "Rates",
      navGrievance: "Grievance",
      navPrivacy: "Privacy",
      navTerms: "Terms",
      doctorsHeading: "Practising Doctors",
      docPhotoLabel: "Photo",
      docStatusActive: "Active",
      specialtyLabel: "Specialty",
      doc1Name: "Dr. [Full Name 1]",
      doc1Qual: "[MBBS, MD — Medicine]",
      doc1Specialty: "[General Medicine]",
      doc1Hours: "[Mon–Sat · 10:00 AM – 01:30 PM]",
      doc2Name: "Dr. [Full Name 2]",
      doc2Qual: "[MBBS, DGO / MS]",
      doc2Specialty: "[General Practice / Paediatrics]",
      doc2Hours: "[Mon–Sat · 05:30 PM – 09:00 PM]",
      emergencyTitle: "Emergency:",
      emergencyBefore: "Call",
      emergencyAmb: "for Ambulance",
      emergencyHelp: "for General Helpline",
      detailsHeading: "Clinic & Timings",
      addressHeading: "Location",
      streetAddr: "[Building, Street, Area]",
      cityAddr: "[City], Maharashtra – [PIN]",
      spokenLangLabel: "Languages",
      spokenLangValue: "English, Marathi, Hindi",
      contactHeading: "Contact",
      phoneLabel: "Phone",
      emailLabel: "Email",
      timingsHeading: "Hours",
      monSatLabel: "Mon – Sat",
      morningHours: "[10:00 AM – 01:30 PM]",
      eveningHours: "[05:30 PM – 09:00 PM]",
      sundayLabel: "Sun & Holidays",
      sundayValue: "Closed",
      servicesHeading: "Available Services",
      service1Title: "General OPD",
      service1Desc: "Outpatient consultations · [Allopathy / Ayurveda / Homoeopathy]",
      service2Title: "Follow-ups & Prescriptions",
      service2Desc: "Routine review visits, medication renewal & medical certificates",
      service3Title: "Basic Clinic Procedures",
      service3Desc: "Wound dressing, injections, nebulization, BP & blood sugar checks",
      mapTitle: "Thane Civil Hospital",
      mapAddress: "Tembhi Naka, Opp. Police Quarters, Thane West, Maharashtra 400601",
      mapCta: "Open in Google Maps ↗",
      mapFrameTitle: "Map of Thane Civil Hospital, Tembhi Naka, Thane West",
      ratesHeading: "Rates · दरपत्रक · दर सूची",
      effectiveLabel: "Effective:",
      updatedLabel: "Updated:",
      datePlaceholder1: "29 December 2026",
      datePlaceholder2: "29 December 2026",
      datePlaceholder3: "29 December 2026",
      ratesIntro: "Maximum applicable charges. Itemized bills issued for every service.",
      ratesCaption: "Fee schedule (English · मराठी · हिन्दी)",
      colEn: "Service",
      colFee: "Fee (₹)",
      grievanceHeading: "Grievance & Authority",
      officerHeading: "Clinic Grievance Officer",
      nameLabel: "Name",
      officerName: "[Dr. Full Name]",
      phoneLabel2: "Contact",
      responseLabel: "Response",
      responseWindow: "[7] working days",
      authorityHeading: "Local Supervising Authority",
      officeLabel: "Office",
      officeValue: "[Municipal Health Dept. / Civil Surgeon]",
      addressLabel2: "Address",
      authorityAddress: "[Office Address, City, Maharashtra]",
      helplineLabel: "Helpline & Grievance Cell",
      helplineValue: "[Helpline No. / Email]",
      portalsLabel: "Portals:",
      portalMMC: "MMC ↗",
      portalNMC: "NMC ↗",
      portalMH: "Maharashtra Health ↗",
      privacyHeading: "Privacy & Data Protection",
      privacySubtitle: "DPDP Act, 2023 notice.",
      priv1Title: "Data Fiduciary",
      priv1Body: "[Clinic Name] (Dr. [Full Name]), [City], Maharashtra.",
      priv2Title: "Website Data",
      priv2Body: "No forms, accounts, or ad trackers. Language and display preferences stay only in your browser. The embedded Google Map may load content from Google when viewed.",
      priv3Title: "Direct Inquiries",
      priv3Body: "Details shared by phone, email, or in person are used only for care, replies, and legally required records. Never sold or used for ads.",
      priv4Title: "Security & Retention",
      priv4Body: "Protected with reasonable safeguards and kept only as required for care or law. Consent may be withdrawn where applicable.",
      priv5Title: "Your Rights",
      priv5Body: "Request access, correction, or erasure (subject to mandatory medical record rules), or escalate unresolved issues to the Data Protection Board of India.",
      priv6Title: "Breach Notice",
      priv6Body: "Affected individuals and the Data Protection Board of India will be notified of any personal data breach as required by law.",
      priv7Title: "Grievance Officer",
      priv7Body: "[Dr. Full Name] · [+91 XXXXXXXXXX] · [grievance@example.com] · Response within [7] working days.",
      termsHeading: "Terms & Disclosures",
      termsSubtitle: "Statutory and ethical disclosures.",
      term1Title: "Medical Disclaimer",
      term1Body: "Factual information only — not a diagnosis, prescription, or substitute for an in-person exam.",
      term2Title: "Emergencies",
      term2Body: "Not monitored online. Call 108 for Ambulance or 112 for General Helpline, or visit the nearest emergency department.",
      term3Title: "Payments & Refunds",
      term3Body: "No online payments accepted. All fees are payable at the clinic per the displayed rate list.",
      term4Title: "NMC & MMC Conduct",
      term4Body: "No testimonials, reviews, before/after photos, superlatives, cure guarantees, or promotional discounts.",
      term5Title: "DMR & PCPNDT Acts",
      term5Body: "Compliant with the Drugs & Magic Remedies Act, 1954 and PCPNDT Act, 1994. Pre-natal sex determination is illegal and punishable.",
      term6Title: "AI Content",
      term6Body: "[No AI-generated media published. Any future AI-assisted content will be clearly labeled.]",
      term7Title: "Jurisdiction",
      term7Body: "External links are for official reference only. Governed by Indian and Maharashtra state law.",
      footerDoctor: "Dr. [Full Name]",
      footerQual: "[MBBS, MD/MS]",
      footerCredHeading: "Registration",
      footerLinksHeading: "Links",
      footerCreditPrefix: "Designed and developed by",
      footerNote: "© [Year] [Clinic Name] · [City], Maharashtra",
      announceLang: "Language switched to English.",
      announceSize: "Text size updated.",
      announceTheme: "Theme updated.",
      announceContrastOn: "High contrast on.",
      announceContrastOff: "High contrast off.",
      announceSpacingOn: "Extra spacing on.",
      announceSpacingOff: "Extra spacing off.",
      announceReset: "Display settings reset."
    },
    mr: {
      pageTitleHome: "[क्लिनिकचे नाव] | डॉ. [पूर्ण नाव]",
      pageTitlePrivacy: "गोपनीयता धोरण | [क्लिनिकचे नाव]",
      pageTitleTerms: "अटी व खुलासे | [क्लिनिकचे नाव]",
      navAria: "मुख्य नेव्हिगेशन",
      a11yToolbarAria: "सुलभता नियंत्रणे",
      langGroupAria: "भाषा",
      sizeGroupAria: "अक्षरांचा आकार",
      themeGroupAria: "थीम",
      readingGroupAria: "वाचन पर्याय",
      actionsGroupAria: "पृष्ठ कृती",
      skip: "मुख्य मजकुरावर जा",
      backHome: "← माहितीवर परत जा",
      a11yToggle: "सुलभता",
      sizeLabel: "अक्षर",
      sizeDefault: "सामान्य",
      sizeLarge: "मोठा",
      sizeLarger: "XL",
      themeLabel: "थीम",
      themeLight: "फिकी",
      themeDark: "गडद",
      themeSystemLight: "सिस्टम (फ)",
      themeSystemDark: "सिस्टम (ग)",
      highContrast: "कॉन्ट्रास्ट",
      extraSpacing: "अंतर",
      printPage: "प्रिंट",
      resetA11y: "रीसेट",
      statusLine: "महाराष्ट्र · नोंदणी सक्रिय",
      clinicName: "[क्लिनिकचे नाव]",
      doctorName: "डॉ. [पूर्ण नाव]",
      qualifications: "[MBBS, MD/MS]",
      heroDoctors: "डॉ. [पूर्ण नाव १] आणि डॉ. [पूर्ण नाव २]",
      heroClinicType: "[ॲलोपॅथी / सामान्य क्लिनिक]",
      heroDoctorsCountLabel: "MMC नोंदणीकृत डॉक्टर",
      heroDoctorsCount: "२ सक्रिय डॉक्टर",
      mmcLabel: "MMC नोंदणी क्र.",
      nmrLabel: "NMR क्र.",
      estLabel: "आस्थापना नोंदणी",
      estAuthority: "[स्थानिक प्राधिकरण]",
      navHome: "माहिती",
      navDoctors: "डॉक्टर",
      navDetails: "वेळा",
      navRates: "दरपत्रक",
      navGrievance: "तक्रार",
      navPrivacy: "गोपनीयता",
      navTerms: "अटी",
      doctorsHeading: "कार्यरत डॉक्टर",
      docPhotoLabel: "फोटो",
      docStatusActive: "सक्रिय",
      specialtyLabel: "विशेषज्ञता",
      doc1Name: "डॉ. [पूर्ण नाव १]",
      doc1Qual: "[MBBS, MD — मेडिसीन]",
      doc1Specialty: "[सामान्य वैद्यकशास्त्र]",
      doc1Hours: "[सोम–शनि · स. १०:०० – दु. ०१:३०]",
      doc2Name: "डॉ. [पूर्ण नाव २]",
      doc2Qual: "[MBBS, DGO / MS]",
      doc2Specialty: "[सामान्य चिकित्सा / बालरोग]",
      doc2Hours: "[सोम–शनि · सायं. ०५:३० – रा. ०९:००]",
      emergencyTitle: "आणीबाणी:",
      emergencyBefore: "कॉल करा",
      emergencyAmb: "रुग्णवाहिकेसाठी",
      emergencyHelp: "सामान्य हेल्पलाइनसाठी",
      detailsHeading: "क्लिनिक व वेळा",
      addressHeading: "पत्ता",
      streetAddr: "[इमारत, रस्ता, परिसर]",
      cityAddr: "[शहर], महाराष्ट्र – [पिन]",
      spokenLangLabel: "भाषा",
      spokenLangValue: "मराठी, हिन्दी, इंग्रजी",
      contactHeading: "संपर्क",
      phoneLabel: "फोन",
      emailLabel: "ईमेल",
      timingsHeading: "वेळा",
      monSatLabel: "सोम – शनि",
      morningHours: "[स. १०:०० – दु. ०१:३०]",
      eveningHours: "[सायं. ०५:३० – रा. ०९:००]",
      sundayLabel: "रविवार व सुट्ट्या",
      sundayValue: "बंद",
      servicesHeading: "उपलब्ध सेवा",
      service1Title: "सामान्य ओपीडी",
      service1Desc: "बाह्यरुग्ण तपासणी · [ॲलोपॅथी / आयुर्वेद / होमिओपॅथी]",
      service2Title: "फॉलो-अप व प्रिस्क्रिप्शन",
      service2Desc: "नियमित तपासणी, औषध नूतनीकरण व वैद्यकीय प्रमाणपत्रे",
      service3Title: "प्राथमिक क्लिनिक उपचार",
      service3Desc: "ड्रेसिंग, इंजेक्शन, नेब्युलायझेशन, रक्तदाब व साखर तपासणी",
      mapTitle: "ठाणे जिल्हा रुग्णालय (सिव्हिल हॉस्पिटल)",
      mapAddress: "टेंभी नाका, पोलीस क्वार्टर्ससमोर, ठाणे पश्चिम, महाराष्ट्र ४००६०१",
      mapCta: "Google Maps वर उघडा ↗",
      mapFrameTitle: "ठाणे जिल्हा रुग्णालय (सिव्हिल हॉस्पिटल), टेंभी नाका, ठाणे पश्चिम नकाशा",
      ratesHeading: "दरपत्रक · Rates · दर सूची",
      effectiveLabel: "लागू:",
      updatedLabel: "अद्यतन:",
      datePlaceholder1: "२९ डिसेंबर २०२६",
      datePlaceholder2: "२९ डिसेंबर २०२६",
      datePlaceholder3: "२९ डिसेंबर २०२६",
      ratesIntro: "दर्शवलेले दर कमाल शुल्क आहेत. प्रत्येक सेवेचे तपशीलवार बिल दिले जाते.",
      ratesCaption: "शुल्क पत्रक (English · मराठी · हिन्दी)",
      colEn: "सेवा",
      colFee: "शुल्क (₹)",
      grievanceHeading: "तक्रार व प्राधिकरण",
      officerHeading: "क्लिनिक तक्रार अधिकारी",
      nameLabel: "नाव",
      officerName: "[डॉ. पूर्ण नाव]",
      phoneLabel2: "संपर्क",
      responseLabel: "प्रतिसाद",
      responseWindow: "[७] कामकाज दिवस",
      authorityHeading: "स्थानिक पर्यवेक्षी प्राधिकरण",
      officeLabel: "कार्यालय",
      officeValue: "[मनपा आरोग्य विभाग / जिल्हा शल्यचिकित्सक]",
      addressLabel2: "पत्ता",
      authorityAddress: "[कार्यालय पत्ता, शहर, महाराष्ट्र]",
      helplineLabel: "हेल्पलाइन व तक्रार कक्ष",
      helplineValue: "[हेल्पलाइन क्र. / ईमेल]",
      portalsLabel: "पोर्टल:",
      portalMMC: "MMC ↗",
      portalNMC: "NMC ↗",
      portalMH: "महाराष्ट्र आरोग्य ↗",
      privacyHeading: "गोपनीयता व डेटा संरक्षण",
      privacySubtitle: "DPDP कायदा, २०२३ सूचना.",
      priv1Title: "डेटा न्यासी",
      priv1Body: "[क्लिनिकचे नाव] (डॉ. [पूर्ण नाव]), [शहर], महाराष्ट्र.",
      priv2Title: "वेबसाइट डेटा",
      priv2Body: "ऑनलाइन फॉर्म, खाती किंवा जाहिरात ट्रॅकर्स नाहीत. भाषा व सुलभता निवडी फक्त तुमच्या ब्राउझरमध्ये राहतात. एम्बेडेड Google Map पाहताना Google कडून सामग्री लोड होऊ शकते.",
      priv3Title: "थेट संपर्क",
      priv3Body: "फोन, ईमेल किंवा प्रत्यक्ष दिलेली माहिती केवळ उपचार, उत्तर व कायदेशीर नोंदींसाठी वापरली जाते.",
      priv4Title: "सुरक्षा व जतन",
      priv4Body: "योग्य सुरक्षा उपायांनी जतन केली जाते. लागू असल्यास संमती मागे घेता येते.",
      priv5Title: "तुमचे हक्क",
      priv5Body: "डेटा पाहणे, दुरुस्ती किंवा हटवण्याची विनंती करा (वैद्यकीय नियम अधीन), किंवा भारतीय डेटा संरक्षण मंडळाकडे दाद मागा.",
      priv6Title: "डेटा भंग सूचना",
      priv6Body: "कोणत्याही डेटा भंगाची माहिती कायद्यानुसार प्रभावित व्यक्ती व मंडळाला दिली जाईल.",
      priv7Title: "तक्रार अधिकारी",
      priv7Body: "[डॉ. पूर्ण नाव] · [+91 XXXXXXXXXX] · [grievance@example.com] · प्रतिसाद: [७] कामकाज दिवस.",
      termsHeading: "अटी व वैधानिक खुलासे",
      termsSubtitle: "वैधानिक व नैतिक खुलासे.",
      term1Title: "वैद्यकीय अस्वीकरण",
      term1Body: "केवळ वस्तुनिष्ठ माहिती — निदान, प्रिस्क्रिप्शन किंवा प्रत्यक्ष तपासणीचा पर्याय नाही.",
      term2Title: "आणीबाणी",
      term2Body: "ऑनलाइन मॉनिटर होत नाही. रुग्णवाहिकेसाठी 108 किंवा सामान्य हेल्पलाइनसाठी 112 वर कॉल करा, किंवा आपत्कालीन विभागात जा.",
      term3Title: "शुल्क व परतावा",
      term3Body: "ऑनलाइन पेमेंट नाही. सर्व शुल्क दरपत्रकानुसार थेट क्लिनिकमध्ये देय आहे.",
      term4Title: "NMC व MMC आचारसंहिता",
      term4Body: "प्रशंसापत्रे, रिव्ह्यू, आधी/नंतरचे फोटो, खात्रीशीर बरे होण्याचे दावे किंवा सवलती नाहीत.",
      term5Title: "DMR व PCPNDT कायदे",
      term5Body: "ड्रग्स अँड मॅजिक रेमेडीज (१९५४) व PCPNDT (१९९४) पालन. गर्भलिंग निदान बेकायदेशीर आहे.",
      term6Title: "AI मजकूर",
      term6Body: "[कोणताही AI-निर्मित मजकूर नाही. भविष्यात जोडल्यास स्पष्टपणे चिन्हांकित केला जाईल.]",
      term7Title: "कार्यक्षेत्र",
      term7Body: "बाह्य दुवे अधिकृत संदर्भासाठी आहेत. भारतीय व महाराष्ट्र राज्य कायदे लागू.",
      footerDoctor: "डॉ. [पूर्ण नाव]",
      footerQual: "[MBBS, MD/MS]",
      footerCredHeading: "नोंदणी",
      footerLinksHeading: "दुवे",
      footerCreditPrefix: "डिझाइन आणि विकसित:",
      footerNote: "© [वर्ष] [क्लिनिकचे नाव] · [शहर], महाराष्ट्र",
      announceLang: "भाषा मराठीमध्ये बदलली.",
      announceSize: "अक्षर आकार बदलला.",
      announceTheme: "थीम बदलली.",
      announceContrastOn: "उच्च कॉन्ट्रास्ट सुरू.",
      announceContrastOff: "उच्च कॉन्ट्रास्ट बंद.",
      announceSpacingOn: "जास्त अंतर सुरू.",
      announceSpacingOff: "जास्त अंतर बंद.",
      announceReset: "सेटिंग्ज रीसेट केल्या."
    },
    hi: {
      pageTitleHome: "[क्लिनिक का नाम] | डॉ. [पूरा नाम]",
      pageTitlePrivacy: "गोपनीयता नीति | [क्लिनिक का नाम]",
      pageTitleTerms: "शर्तें व प्रकटीकरण | [क्लिनिक का नाम]",
      navAria: "मुख्य नेविगेशन",
      a11yToolbarAria: "सुगम्यता नियंत्रण",
      langGroupAria: "भाषा",
      sizeGroupAria: "अक्षर का आकार",
      themeGroupAria: "थीम",
      readingGroupAria: "पठन विकल्प",
      actionsGroupAria: "पृष्ठ क्रियाएं",
      skip: "मुख्य सामग्री पर जाएं",
      backHome: "← परिचय पर वापस जाएं",
      a11yToggle: "सुगम्यता",
      sizeLabel: "अक्षर",
      sizeDefault: "सामान्य",
      sizeLarge: "बड़ा",
      sizeLarger: "XL",
      themeLabel: "थीम",
      themeLight: "हल्की",
      themeDark: "गहरी",
      themeSystemLight: "सिस्टम (ह)",
      themeSystemDark: "सिस्टम (ग)",
      highContrast: "कॉन्ट्रास्ट",
      extraSpacing: "अंतर",
      printPage: "प्रिंट",
      resetA11y: "रीसेट",
      statusLine: "महाराष्ट्र · पंजीकरण सक्रिय",
      clinicName: "[क्लिनिक का नाम]",
      doctorName: "डॉ. [पूरा नाम]",
      qualifications: "[MBBS, MD/MS]",
      heroDoctors: "डॉ. [पूरा नाम १] एवं डॉ. [पूरा नाम २]",
      heroClinicType: "[एलोपैथी / सामान्य क्लिनिक]",
      heroDoctorsCountLabel: "MMC पंजीकृत डॉक्टर",
      heroDoctorsCount: "2 सक्रिय चिकित्सक",
      mmcLabel: "MMC पंजीकरण सं.",
      nmrLabel: "NMR आईडी",
      estLabel: "संस्थान पंजीकरण",
      estAuthority: "[स्थानीय प्राधिकरण]",
      navHome: "परिचय",
      navDoctors: "डॉक्टर",
      navDetails: "समय",
      navRates: "दर सूची",
      navGrievance: "शिकायत",
      navPrivacy: "गोपनीयता",
      navTerms: "शर्तें",
      doctorsHeading: "चिकित्सक (डॉक्टर)",
      docPhotoLabel: "फ़ोटो",
      docStatusActive: "सक्रिय",
      specialtyLabel: "विशेषज्ञता",
      doc1Name: "डॉ. [पूरा नाम १]",
      doc1Qual: "[MBBS, MD — मेडिसिन]",
      doc1Specialty: "[सामान्य चिकित्सा]",
      doc1Hours: "[सोम–शनि · प्रातः १०:०० – दोप. ०१:३०]",
      doc2Name: "डॉ. [पूरा नाम २]",
      doc2Qual: "[MBBS, DGO / MS]",
      doc2Specialty: "[सामान्य अभ्यास / बाल रोग]",
      doc2Hours: "[सोम–शनि · सायं ०५:३० – रा. ०९:००]",
      emergencyTitle: "आपात स्थिति:",
      emergencyBefore: "कॉल करें",
      emergencyAmb: "एम्बुलेंस के लिए",
      emergencyHelp: "सामान्य हेल्पलाइन के लिए",
      detailsHeading: "क्लिनिक व समय",
      addressHeading: "पता",
      streetAddr: "[भवन, गली, क्षेत्र]",
      cityAddr: "[शहर], महाराष्ट्र – [पिन]",
      spokenLangLabel: "भाषाएं",
      spokenLangValue: "हिन्दी, मराठी, अंग्रेज़ी",
      contactHeading: "संपर्क",
      phoneLabel: "फ़ोन",
      emailLabel: "ईमेल",
      timingsHeading: "समय",
      monSatLabel: "सोम – शनि",
      morningHours: "[प्रातः १०:०० – दोप. ०१:३०]",
      eveningHours: "[सायं ०५:३० – रा. ०९:००]",
      sundayLabel: "रविवार व अवकाश",
      sundayValue: "बंद",
      servicesHeading: "उपलब्ध सेवाएं",
      service1Title: "सामान्य ओपीडी",
      service1Desc: "बाह्य रोगी परामर्श · [एलोपैथी / आयुर्वेद / होम्योपैथी]",
      service2Title: "फॉलो-अप व प्रिस्क्रिप्शन",
      service2Desc: "नियमित समीक्षा, दवा नवीनीकरण व चिकित्सा प्रमाणपत्र",
      service3Title: "बुनियादी क्लिनिक प्रक्रियाएं",
      service3Desc: "ड्रेसिंग, इंजेक्शन, नेबुलाइजेशन, रक्तचाप व शुगर जांच",
      mapTitle: "ठाणे सिविल अस्पताल (जिला अस्पताल)",
      mapAddress: "टेंभी नाका, पुलिस क्वार्टर्स के सामने, ठाणे पश्चिम, महाराष्ट्र 400601",
      mapCta: "Google Maps पर खोलें ↗",
      mapFrameTitle: "ठाणे सिविल अस्पताल, टेंभी नाका, ठाणे पश्चिम का नक्शा",
      ratesHeading: "दर सूची · Rates · दरपत्रक",
      effectiveLabel: "प्रभावी:",
      updatedLabel: "अद्यतन:",
      datePlaceholder1: "29 दिसंबर 2026",
      datePlaceholder2: "29 दिसंबर 2026",
      datePlaceholder3: "29 दिसंबर 2026",
      ratesIntro: "दर्शाई गई दरें अधिकतम शुल्क हैं। हर सेवा के लिए विस्तृत बिल दिया जाता है।",
      ratesCaption: "शुल्क अनुसूची (English · मराठी · हिन्दी)",
      colEn: "सेवा",
      colFee: "शुल्क (₹)",
      grievanceHeading: "शिकायत व प्राधिकरण",
      officerHeading: "क्लिनिक शिकायत अधिकारी",
      nameLabel: "नाम",
      officerName: "[डॉ. पूरा नाम]",
      phoneLabel2: "संपर्क",
      responseLabel: "प्रतिक्रिया",
      responseWindow: "[७] कार्य दिवस",
      authorityHeading: "स्थानीय पर्यवेक्षी प्राधिकरण",
      officeLabel: "कार्यालय",
      officeValue: "[नगर स्वास्थ्य विभाग / सिविल सर्जन]",
      addressLabel2: "पता",
      authorityAddress: "[कार्यालय पता, शहर, महाराष्ट्र]",
      helplineLabel: "हेल्पलाइन व शिकायत प्रकोष्ठ",
      helplineValue: "[हेल्पलाइन सं. / ईमेल]",
      portalsLabel: "पोर्टल:",
      portalMMC: "MMC ↗",
      portalNMC: "NMC ↗",
      portalMH: "महाराष्ट्र स्वास्थ्य ↗",
      privacyHeading: "गोपनीयता व डेटा संरक्षण",
      privacySubtitle: "DPDP अधिनियम, 2023 सूचना।",
      priv1Title: "डेटा न्यासी",
      priv1Body: "[क्लिनिक का नाम] (डॉ. [पूरा नाम]), [शहर], महाराष्ट्र।",
      priv2Title: "वेबसाइट डेटा",
      priv2Body: "कोई फ़ॉर्म, खाता या विज्ञापन ट्रैकर नहीं। भाषा व पठन विकल्प केवल आपके ब्राउज़र में रहते हैं। एम्बेडेड Google Map देखने पर Google से सामग्री लोड हो सकती है।",
      priv3Title: "सीधा संपर्क",
      priv3Body: "फ़ोन, ईमेल या व्यक्तिगत विवरण केवल उपचार, उत्तर व कानूनी रिकॉर्ड हेतु। बिक्री या विज्ञापन नहीं।",
      priv4Title: "सुरक्षा व प्रतिधारण",
      priv4Body: "उचित सुरक्षा उपायों से सुरक्षित। लागू होने पर सहमति वापस ले सकते हैं।",
      priv5Title: "आपके अधिकार",
      priv5Body: "डेटा पहुंच, सुधार या मिटाने का अनुरोध करें (चिकित्सा नियम अधीन), या भारतीय डेटा संरक्षण बोर्ड से संपर्क करें।",
      priv6Title: "डेटा उल्लंघन सूचना",
      priv6Body: "किसी उल्लंघन पर प्रभावित व्यक्तियों व भारतीय डेटा संरक्षण बोर्ड को कानून अनुसार सूचित किया जाएगा।",
      priv7Title: "शिकायत अधिकारी",
      priv7Body: "[डॉ. पूरा नाम] · [+91 XXXXXXXXXX] · [grievance@example.com] · प्रतिक्रिया: [७] कार्य दिवस।",
      termsHeading: "शर्तें व वैधानिक प्रकटीकरण",
      termsSubtitle: "वैधानिक व नैतिक प्रकटीकरण।",
      term1Title: "चिकित्सा अस्वीकरण",
      term1Body: "केवल तथ्यात्मक जानकारी — निदान, प्रिस्क्रिप्शन या प्रत्यक्ष जांच का विकल्प नहीं।",
      term2Title: "आपात स्थिति",
      term2Body: "ऑनलाइन मॉनिटर नहीं। एम्बुलेंस के लिए 108 या सामान्य हेल्पलाइन के लिए 112 पर कॉल करें, या निकटतम आपातकालीन विभाग जाएं।",
      term3Title: "भुगतान व रिफंड",
      term3Body: "कोई ऑनलाइन भुगतान नहीं। सभी शुल्क दर सूची अनुसार क्लिनिक में देय हैं।",
      term4Title: "NMC व MMC आचरण",
      term4Body: "प्रशंसापत्र, समीक्षाएं, पहले/बाद की तस्वीरें, इलाज की गारंटी या प्रचार छूट नहीं।",
      term5Title: "DMR व PCPNDT अधिनियम",
      term5Body: "ड्रग्स एंड मैजिक रेमेडीज (1954) व PCPNDT (1994) अनुपालन। लिंग निर्धारण अवैध व दंडनीय है।",
      term6Title: "AI सामग्री",
      term6Body: "[कोई AI-जनित सामग्री नहीं। भविष्य में जोड़ी जाने पर स्पष्ट रूप से चिह्नित होगी।]",
      term7Title: "क्षेत्राधिकार",
      term7Body: "बाह्य लिंक केवल आधिकारिक संदर्भ हेतु। भारतीय व महाराष्ट्र राज्य कानून लागू।",
      footerDoctor: "डॉ. [पूरा नाम]",
      footerQual: "[MBBS, MD/MS]",
      footerCredHeading: "पंजीकरण",
      footerLinksHeading: "लिंक",
      footerCreditPrefix: "डिज़ाइन और विकसित:",
      footerNote: "© [वर्ष] [क्लिनिक का नाम] · [शहर], महाराष्ट्र",
      announceLang: "भाषा हिन्दी में बदल दी गई।",
      announceSize: "अक्षर आकार बदला गया।",
      announceTheme: "थीम बदली गई।",
      announceContrastOn: "उच्च कॉन्ट्रास्ट चालू।",
      announceContrastOff: "उच्च कॉन्ट्रास्ट बंद।",
      announceSpacingOn: "अतिरिक्त अंतर चालू।",
      announceSpacingOff: "अतिरिक्त अंतर बंद।",
      announceReset: "सेटिंग्स रीसेट की गईं।"
    }
  };

  const PAGE_TITLE_KEYS = {
    home: "pageTitleHome",
    privacy: "pageTitlePrivacy",
    terms: "pageTitleTerms"
  };

  const STORAGE_KEYS = {
    lang: "clinic-lang",
    size: "clinic-text-size",
    contrast: "clinic-contrast",
    spacing: "clinic-spacing",
    scheme: "color-scheme"
  };

  const TRANSLATION_CACHE_KEY = "clinic-rate-translations-v1";
  const RATE_TARGET_LANGS = ["mr", "hi"];

  const root = document.documentElement;
  const pageKey = document.body.getAttribute("data-page") || "home";
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const statusEl = document.getElementById("a11y-status");
  const navEl = document.getElementById("primary-nav");
  const contrastBtn = document.getElementById("contrast-btn");
  const spacingBtn = document.getElementById("spacing-btn");
  const printBtn = document.getElementById("print-btn");
  const resetBtn = document.getElementById("reset-btn");
  const langBtns = document.querySelectorAll("[data-lang-btn]");
  const sizeBtns = document.querySelectorAll("[data-size-btn]");
  const themeBtns = document.querySelectorAll("[data-theme-btn]");
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  let currentLang = "en";
  let ratesData = null;

  function formatFee(fee, symbol) {
    if (typeof fee === "number" && Number.isFinite(fee)) {
      const formatted = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(fee);
      return (symbol || "₹") + formatted;
    }
    return String(fee == null ? "" : fee);
  }

  function formatIsoDate(isoDate, lang) {
    if (!isoDate) return "";
    const parts = String(isoDate).split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return String(isoDate);
    const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    const locale = lang === "mr" ? "mr-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    try {
      return new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
      }).format(date);
    } catch {
      return String(isoDate);
    }
  }

  function updateRateDates() {
    if (!ratesData) return;
    const effEl = document.querySelector('[data-i18n="datePlaceholder1"]');
    const updEl = document.querySelector('[data-i18n="datePlaceholder2"]');

    if (effEl && ratesData.effectiveFrom) {
      effEl.setAttribute("datetime", ratesData.effectiveFrom);
      effEl.textContent = formatIsoDate(ratesData.effectiveFrom, currentLang);
    }
    if (updEl && ratesData.lastUpdated) {
      updEl.setAttribute("datetime", ratesData.lastUpdated);
      updEl.textContent = formatIsoDate(ratesData.lastUpdated, currentLang);
    }
  }

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {}
  }

  function readTranslationCache() {
    try {
      const raw = localStorage.getItem(TRANSLATION_CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function writeTranslationCache(cache) {
    try {
      localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(cache));
    } catch {}
  }

  function readFallbackMap() {
    const map = {};
    document.querySelectorAll("#rates table tbody tr[data-uid]").forEach(function (tr) {
      const uid = tr.getAttribute("data-uid");
      const th = tr.querySelector("th");
      const mrTd = tr.querySelector('td[lang="mr"]');
      const hiTd = tr.querySelector('td[lang="hi"]');
      if (uid) {
        map[uid] = {
          name: th ? th.textContent.trim() : "",
          mr: mrTd ? mrTd.textContent.trim() : "",
          hi: hiTd ? hiTd.textContent.trim() : ""
        };
      }
    });
    return map;
  }

  function renderRateRows(data, fallbackMap) {
    const tbody = document.querySelector("#rates table tbody");
    if (!tbody || !data || !Array.isArray(data.items) || !data.items.length) return;

    const cache = readTranslationCache();
    const fragment = document.createDocumentFragment();

    data.items.forEach(function (item) {
      const uid = item.uid || item.id || "";
      const name = item.name || item.en || "";
      const cached = cache[uid] && cache[uid].name === name ? cache[uid] : null;
      const fb = fallbackMap && fallbackMap[uid] && fallbackMap[uid].name === name ? fallbackMap[uid] : null;
      const mrText = item.mr || (cached && cached.mr) || (fb && fb.mr) || "";
      const hiText = item.hi || (cached && cached.hi) || (fb && fb.hi) || "";

      const tr = document.createElement("tr");
      if (uid) tr.setAttribute("data-uid", uid);

      const th = document.createElement("th");
      th.setAttribute("scope", "row");
      th.setAttribute("lang", "en");
      th.textContent = name;
      tr.appendChild(th);

      const tdMr = document.createElement("td");
      tdMr.setAttribute("lang", mrText ? "mr" : "en");
      tdMr.textContent = mrText || name;
      tr.appendChild(tdMr);

      const tdHi = document.createElement("td");
      tdHi.setAttribute("lang", hiText ? "hi" : "en");
      tdHi.textContent = hiText || name;
      tr.appendChild(tdHi);

      const tdFee = document.createElement("td");
      tdFee.className = "price";
      tdFee.textContent = formatFee(item.fee, data.symbol);
      tr.appendChild(tdFee);

      fragment.appendChild(tr);
    });

    tbody.replaceChildren(fragment);
  }

  function translateMissingWithMyMemory(data, missing, cache, fallbackMap) {
    const cfg = data && data.translation ? data.translation : {};
    const email = (cfg.email || "").trim();
    const tasks = [];

    missing.forEach(function (item) {
      const uid = item.uid || "";
      const name = item.name || item.en || "";
      const cached = cache[uid] && cache[uid].name === name ? cache[uid] : null;
      RATE_TARGET_LANGS.forEach(function (target) {
        if (item[target] || (cached && cached[target])) return;
        const params = new URLSearchParams({ q: name, langpair: "en|" + target });
        if (email) params.set("de", email);
        tasks.push(
          fetch("https://api.mymemory.translated.net/get?" + params.toString())
            .then(function (res) {
              if (!res.ok) throw new Error("MyMemory HTTP " + res.status);
              return res.json();
            })
            .then(function (json) {
              if (json.quotaFinished || json.responseStatus !== 200) return;
              const translated = json.responseData && json.responseData.translatedText;
              if (!translated) return;
              if (!cache[uid] || cache[uid].name !== name) cache[uid] = { name: name, mr: "", hi: "" };
              cache[uid][target] = translated;
            })
            .catch(function () {})
        );
      });
    });

    if (!tasks.length) return;
    Promise.all(tasks).then(function () {
      writeTranslationCache(cache);
      renderRateRows(data, fallbackMap);
    });
  }

  function translateMissingRates(data, fallbackMap) {
    const cfg = data && data.translation ? data.translation : {};
    const provider = (cfg.provider || "mymemory").trim();
    const cache = readTranslationCache();
    const missing = data.items.filter(function (item) {
      const uid = item.uid || "";
      const name = item.name || item.en || "";
      if (!name) return false;
      const cached = cache[uid] && cache[uid].name === name ? cache[uid] : null;
      return !(item.mr || (cached && cached.mr)) || !(item.hi || (cached && cached.hi));
    });
    if (!missing.length) return;

    if (provider === "mymemory" || (!cfg.proxyUrl && !cfg.apiKey)) {
      translateMissingWithMyMemory(data, missing, cache, fallbackMap);
      return;
    }

    const endpoint = (cfg.proxyUrl || "").trim() ||
      ((cfg.endpoint || "https://translation.googleapis.com/language/translate/v2") +
        "?key=" + encodeURIComponent((cfg.apiKey || "").trim()));
    const texts = missing.map(function (item) { return item.name || item.en || ""; });

    Promise.all(
      RATE_TARGET_LANGS.map(function (target) {
        return fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ q: texts, source: "en", target: target, format: "text" })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Translation API error " + res.status);
            return res.json();
          })
          .then(function (json) {
            return { target: target, list: (json.data && json.data.translations) || [] };
          });
      })
    )
      .then(function (results) {
        results.forEach(function (res) {
          missing.forEach(function (item, idx) {
            const uid = item.uid || "";
            const name = item.name || item.en || "";
            const translated = res.list[idx] && res.list[idx].translatedText;
            if (!translated) return;
            if (!cache[uid] || cache[uid].name !== name) cache[uid] = { name: name, mr: "", hi: "" };
            cache[uid][res.target] = translated;
          });
        });
        writeTranslationCache(cache);
        renderRateRows(data, fallbackMap);
      })
      .catch(function () {});
  }

  function loadRatesJson() {
    if (pageKey !== "home" || typeof fetch !== "function") return;
    const fallbackMap = readFallbackMap();

    fetch("rates.translated.json", { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("No pre-translated file");
        return res.json();
      })
      .then(function (data) {
        ratesData = data;
        renderRateRows(data, fallbackMap);
        updateRateDates();
      })
      .catch(function () {
        fetch("rates.json", { cache: "no-store" })
          .then(function (res) {
            if (!res.ok) throw new Error("Failed to load rates.json");
            return res.json();
          })
          .then(function (data) {
            ratesData = data;
            renderRateRows(data, fallbackMap);
            updateRateDates();
            translateMissingRates(data, fallbackMap);
          })
          .catch(function () {});
      });
  }

  function announce(message) {
    if (!statusEl || !message) return;
    statusEl.textContent = "";
    setTimeout(function () {
      statusEl.textContent = message;
    }, 20);
  }

  function updateSystemThemeLabel() {
    const dict = TRANSLATIONS[currentLang];
    const systemBtn = document.querySelector('[data-theme-btn="system"]');
    if (systemBtn) {
      systemBtn.textContent = systemDarkQuery.matches ? dict.themeSystemDark : dict.themeSystemLight;
    }
  }

  function applyLanguage(lang, shouldAnnounce) {
    const valid = Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang) ? lang : "en";
    currentLang = valid;
    const dict = TRANSLATIONS[valid];

    root.lang = valid;
    document.title = dict[PAGE_TITLE_KEYS[pageKey] || "pageTitleHome"];
    if (navEl) navEl.setAttribute("aria-label", dict.navAria);

    const a11yToolbar = document.getElementById("a11y-toolbar");
    if (a11yToolbar) a11yToolbar.setAttribute("aria-label", dict.a11yToolbarAria);
    const mapFrame = document.getElementById("clinic-map");
    if (mapFrame && dict.mapFrameTitle) mapFrame.setAttribute("title", dict.mapFrameTitle);
    const groupAriaMap = {
      "lang-group": dict.langGroupAria,
      "size-group": dict.sizeGroupAria,
      "theme-group": dict.themeGroupAria,
      "reading-group": dict.readingGroupAria,
      "actions-group": dict.actionsGroupAria
    };
    Object.keys(groupAriaMap).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.setAttribute("aria-label", groupAriaMap[id]);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    updateSystemThemeLabel();
    updateRateDates();

    langBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang-btn") === valid));
    });

    writeStorage(STORAGE_KEYS.lang, valid);
    if (shouldAnnounce) announce(dict.announceLang);
  }

  function applyTextSize(size, shouldAnnounce) {
    const valid = size === "large" || size === "larger" ? size : "default";
    if (valid === "default") {
      root.removeAttribute("data-text-size");
      writeStorage(STORAGE_KEYS.size, null);
    } else {
      root.setAttribute("data-text-size", valid);
      writeStorage(STORAGE_KEYS.size, valid);
    }
    sizeBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-size-btn") === valid));
    });
    if (shouldAnnounce) announce(TRANSLATIONS[currentLang].announceSize);
  }

  function applyTheme(theme, shouldAnnounce) {
    const valid = theme === "dark" || theme === "system" ? theme : "light";
    if (valid === "light") {
      if (metaScheme) metaScheme.content = "light";
      writeStorage(STORAGE_KEYS.scheme, null);
    } else if (valid === "dark") {
      if (metaScheme) metaScheme.content = "dark";
      writeStorage(STORAGE_KEYS.scheme, "dark");
    } else {
      if (metaScheme) metaScheme.content = "light dark";
      writeStorage(STORAGE_KEYS.scheme, "light dark");
    }
    themeBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-btn") === valid));
    });
    if (shouldAnnounce) announce(TRANSLATIONS[currentLang].announceTheme);
  }

  function applyContrast(enabled, shouldAnnounce) {
    if (enabled) {
      root.setAttribute("data-contrast", "high");
      writeStorage(STORAGE_KEYS.contrast, "high");
    } else {
      root.removeAttribute("data-contrast");
      writeStorage(STORAGE_KEYS.contrast, null);
    }
    if (contrastBtn) contrastBtn.setAttribute("aria-pressed", String(enabled));
    if (shouldAnnounce) {
      announce(enabled ? TRANSLATIONS[currentLang].announceContrastOn : TRANSLATIONS[currentLang].announceContrastOff);
    }
  }

  function applySpacing(enabled, shouldAnnounce) {
    if (enabled) {
      root.setAttribute("data-spacing", "wide");
      writeStorage(STORAGE_KEYS.spacing, "wide");
    } else {
      root.removeAttribute("data-spacing");
      writeStorage(STORAGE_KEYS.spacing, null);
    }
    if (spacingBtn) spacingBtn.setAttribute("aria-pressed", String(enabled));
    if (shouldAnnounce) {
      announce(enabled ? TRANSLATIONS[currentLang].announceSpacingOn : TRANSLATIONS[currentLang].announceSpacingOff);
    }
  }

  function savedThemeToChoice(val) {
    if (val === "dark") return "dark";
    if (val === "light dark") return "system";
    return "light";
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang-btn"), true);
    });
  });

  sizeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTextSize(btn.getAttribute("data-size-btn"), true);
    });
  });

  themeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-btn"), true);
    });
  });

  if (contrastBtn) {
    contrastBtn.addEventListener("click", function () {
      applyContrast(root.getAttribute("data-contrast") !== "high", true);
    });
  }

  if (spacingBtn) {
    spacingBtn.addEventListener("click", function () {
      applySpacing(root.getAttribute("data-spacing") !== "wide", true);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      applyTextSize("default", false);
      applyTheme("light", false);
      applyContrast(false, false);
      applySpacing(false, false);
      announce(TRANSLATIONS[currentLang].announceReset);
    });
  }

  systemDarkQuery.addEventListener("change", updateSystemThemeLabel);

  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEYS.lang) applyLanguage(e.newValue || "en", false);
    if (e.key === STORAGE_KEYS.size) applyTextSize(e.newValue || "default", false);
    if (e.key === STORAGE_KEYS.scheme) applyTheme(savedThemeToChoice(e.newValue), false);
    if (e.key === STORAGE_KEYS.contrast) applyContrast(e.newValue === "high", false);
    if (e.key === STORAGE_KEYS.spacing) applySpacing(e.newValue === "wide", false);
  });

  // Roving tabindex fallback for toolbars where native focusgroup is unsupported
  function initToolbarFallback(bar) {
    if (!bar || "focusGroup" in HTMLElement.prototype) return;
    const items = Array.from(bar.querySelectorAll("button"));
    if (!items.length) return;

    items.forEach(function (b, i) { b.tabIndex = i === 0 ? 0 : -1; });

    bar.addEventListener("focusin", function (e) {
      if (items.indexOf(e.target) === -1) return;
      items.forEach(function (b) { b.tabIndex = b === e.target ? 0 : -1; });
    });

    bar.addEventListener("keydown", function (e) {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(bar).direction === "rtl";
      const step =
        e.key === "ArrowRight" ? (rtl ? -1 : 1) :
        e.key === "ArrowLeft" ? (rtl ? 1 : -1) :
        0;

      if (step !== 0) {
        e.preventDefault();
        items[(idx + step + items.length) % items.length].focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    });
  }

  // Track active nav link on home page (Home vs #doctors / #details / #rates / #grievance)
  function initActiveNavTracking() {
    if (pageKey !== "home" || !navEl) return;
    const links = Array.from(navEl.querySelectorAll("a"));
    const homeLink = links.find(function (a) { return a.getAttribute("href") === "index.html"; });
    const sectionPairs = links
      .map(function (a) {
        const href = a.getAttribute("href") || "";
        if (!href.startsWith("#")) return null;
        const target = document.getElementById(href.slice(1));
        return target ? { link: a, section: target, hash: href } : null;
      })
      .filter(Boolean);

    if (!sectionPairs.length) return;

    function setActive(activeLink, currentValue) {
      links.forEach(function (a) {
        if (a === activeLink) a.setAttribute("aria-current", currentValue);
        else a.removeAttribute("aria-current");
      });
    }

    function syncFromHash() {
      const hash = window.location.hash;
      const match = sectionPairs.find(function (p) { return p.hash === hash; });
      if (match) setActive(match.link, "location");
      else if (homeLink) setActive(homeLink, "page");
    }

    let clickLockUntil = 0;

    links.forEach(function (a) {
      a.addEventListener("click", function () {
        const href = a.getAttribute("href") || "";
        if (href.startsWith("#")) {
          clickLockUntil = Date.now() + 700;
          setActive(a, "location");
        } else if (href === "index.html") {
          clickLockUntil = Date.now() + 700;
          setActive(a, "page");
        }
      });
    });

    window.addEventListener("hashchange", syncFromHash);

    function syncFromScroll() {
      if (Date.now() < clickLockUntil) return;
      const triggerY = 160;
      let active = null;
      for (let i = 0; i < sectionPairs.length; i++) {
        const rect = sectionPairs[i].section.getBoundingClientRect();
        if (rect.top <= triggerY) active = sectionPairs[i];
      }
      if (active) setActive(active.link, "location");
      else if (homeLink) setActive(homeLink, "page");
    }

    let ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        syncFromScroll();
        ticking = false;
      });
    }, { passive: true });

    if (window.location.hash) syncFromHash();
    else syncFromScroll();
  }

  document.querySelectorAll('[role="toolbar"]').forEach(initToolbarFallback);
  initActiveNavTracking();

  applyLanguage(readStorage(STORAGE_KEYS.lang) || "en", false);
  applyTextSize(readStorage(STORAGE_KEYS.size) || "default", false);
  applyTheme(savedThemeToChoice(readStorage(STORAGE_KEYS.scheme)), false);
  applyContrast(readStorage(STORAGE_KEYS.contrast) === "high", false);
  applySpacing(readStorage(STORAGE_KEYS.spacing) === "wide", false);
  loadRatesJson();
})();
