(function () {
  const TRANSLATIONS = {
    en: {
      pageTitleHome: "[Clinic Name] | Dr. [Full Name] — Standalone Clinic",
      pageTitlePrivacy: "Privacy Policy & Data Protection Notice | [Clinic Name]",
      pageTitleTerms: "Terms, Medical Disclaimer & Statutory Disclosures | [Clinic Name]",
      navAria: "Primary navigation",
      a11yToolbarAria: "Accessibility controls",
      langGroupAria: "Language",
      sizeGroupAria: "Text size",
      themeGroupAria: "Theme",
      readingGroupAria: "Reading options",
      actionsGroupAria: "Page actions",
      skip: "Skip to main content",
      backHome: "← Back to Clinic Home",
      langLabel: "Language",
      a11yToggle: "Accessibility",
      sizeLabel: "Text size",
      sizeDefault: "Default",
      sizeLarge: "Large",
      sizeLarger: "Larger",
      themeLabel: "Theme",
      themeLight: "Light",
      themeDark: "Dark",
      themeSystemLight: "System (Light)",
      themeSystemDark: "System (Dark)",
      displayLabel: "Reading",
      highContrast: "High contrast",
      extraSpacing: "Extra spacing",
      printPage: "Print",
      resetA11y: "Reset",
      eyebrow: "Standalone Medical Clinic · Maharashtra",
      clinicName: "[Clinic Name]",
      doctorName: "Dr. [Full Name]",
      qualifications: "[MBBS, MD/MS or other NMC/MMC-recognized qualifications]",
      regStatusBadge: "Registration: Active",
      mmcLabel: "MMC Registration No.",
      nmrLabel: "NMR ID",
      estLabel: "Clinical Establishment Reg. No.",
      estAuthority: "[Local Authority]",
      navHome: "Clinic Home",
      navDetails: "Details & Timings",
      navRates: "Rate List (EN / मराठी / हिन्दी)",
      navGrievance: "Grievance & Authority",
      navPrivacy: "Privacy Policy",
      navTerms: "Terms & Disclosures",
      emergencyTitle: "Emergency Notice:",
      emergencyBefore: "This website is for factual clinic information only and is not monitored for emergencies. Call",
      orWord: "or",
      emergencyAfter: ", or visit the nearest hospital emergency department.",
      detailsHeading: "Clinic Details & Timings",
      addressHeading: "Address & Contact",
      clinicNameAddr: "[Clinic Name]",
      streetAddr: "[Shop/Flat No., Building Name, Street/Area]",
      cityAddr: "[City], Maharashtra – [PIN Code]",
      phoneLabel: "Phone",
      emailLabel: "Email",
      spokenLangLabel: "Languages Spoken",
      spokenLangValue: "English, Marathi, Hindi",
      timingsHeading: "Consultation Timings",
      monSatLabel: "Monday – Saturday",
      morningHours: "Morning: [10:00 AM – 01:30 PM]",
      eveningHours: "Evening: [05:30 PM – 09:00 PM]",
      sundayLabel: "Sunday & Public Holidays",
      sundayValue: "Closed [or specify hours]",
      servicesHeading: "Scope of Services (Factual Summary)",
      service1: "General outpatient (OPD) consultation — [Allopathy / Ayurveda / Homoeopathy / etc.]",
      service2: "Routine follow-up and prescription review",
      service3: "Basic clinic procedures (e.g., dressing, injection administration, blood pressure & blood glucose check)",
      service4: "[Add or remove factual services actually provided at the clinic]",
      ratesHeading: "Rate List / दरपत्रक / दर सूची",
      ratesIntro: "Published in English, Marathi, and Hindi in accordance with the transparency requirements of the Maharashtra Clinical Establishments framework. No charges exceed the displayed rates. Itemized bills are issued for all services.",
      effectiveLabel: "Effective from:",
      updatedLabel: "Last updated:",
      datePlaceholder1: "[DD Month YYYY]",
      datePlaceholder2: "[DD Month YYYY]",
      datePlaceholder3: "[DD Month YYYY]",
      ratesCaption: "Standard clinic fee schedule (English, मराठी, हिन्दी)",
      colEn: "Service (English)",
      colFee: "Fee (₹) / शुल्क",
      grievanceHeading: "Grievance Redressal & Supervising Authority",
      officerHeading: "Clinic Grievance Contact / Officer",
      nameLabel: "Name",
      officerName: "[Dr. Full Name / Designated Person]",
      phoneLabel2: "Phone",
      emailLabel2: "Email",
      addressLabel: "Address",
      sameAddress: "[Same as clinic address]",
      responseLabel: "Response Window",
      responseWindow: "Within [7] working days",
      authorityHeading: "Local Supervising Authority",
      officeLabel: "Office",
      officeValue: "[Municipal Corporation Health Department / District Civil Surgeon Office]",
      addressLabel2: "Address",
      authorityAddress: "[Office Address, City, Maharashtra]",
      helplineLabel: "Phone / Helpline",
      helplineValue: "[Official Helpline Number]",
      cellLabel: "Grievance Redressal Cell",
      cellValue: "[Cell Phone / Email]",
      portalsLabel: "Official regulatory portals:",
      portalMMC: "Maharashtra Medical Council (MMC)",
      portalNMC: "National Medical Commission (NMC)",
      portalMH: "Public Health Dept., Maharashtra",
      privacyHeading: "Privacy Policy / Data Protection Notice",
      privacySubtitle: "Issued in accordance with the Digital Personal Data Protection (DPDP) Act, 2023 and applicable rules.",
      priv1Title: "1. Data Fiduciary",
      priv1Body: "[Clinic Name] (Dr. [Full Name]), [Full Address, City, Maharashtra – PIN Code].",
      priv2Title: "2. Website Data Collection",
      priv2Body: "This informational website does not collect personal data through online forms, user accounts, or advertising trackers. Language and accessibility preferences are stored only locally in your browser if storage is available.",
      priv3Title: "3. Direct Inquiries",
      priv3Body: "If you contact the clinic directly by phone, email, or in person, any personal details you share (such as your name and phone number) are used solely to respond to your inquiry, provide care, and maintain records required under applicable medical laws. We do not sell personal data or use it for third-party advertising.",
      priv4Title: "4. Consent & Security",
      priv4Body: "Personal data shared with the clinic is handled with reasonable technical and organizational safeguards and retained only as needed for care or as required by law. You may withdraw consent where applicable (withdrawal does not affect mandatory legal record-keeping).",
      priv5Title: "5. Your Rights",
      priv5Body: "Under the Digital Personal Data Protection (DPDP) Act, 2023, you may request access to, correction of, or erasure of your personal data (subject to mandatory clinical record retention rules), or submit a grievance to the Clinic Grievance Officer listed below. You also have the right to escalate unresolved complaints to the Data Protection Board of India.",
      priv6Title: "6. Data Breaches",
      priv6Body: "In the event of a personal data breach, affected individuals and the Data Protection Board of India will be notified as required by law.",
      priv7Title: "7. Grievance Contact",
      priv7Body: "For privacy requests or grievances, contact [Dr. Full Name / Designated Person] at [+91 XXXXXXXXXX] or [grievance@example.com]. Expected response window: within [7] working days.",
      termsHeading: "Terms, Medical Disclaimer & Statutory Disclosures",
      termsSubtitle: "Mandatory statutory and ethical disclosures applicable to [Clinic Name], Maharashtra.",
      term1Title: "1. Medical Disclaimer",
      term1Body: "Information on this website is factual and general in nature. It does not constitute a medical diagnosis, prescription, or substitute for an in-person clinical examination.",
      term2Title: "2. Emergency Care",
      term2Body: "This website is not monitored for emergencies. In a medical emergency, call 108 or 112, or visit the nearest hospital emergency department immediately.",
      term3Title: "3. Payments & Refunds",
      term3Body: "[No online payments are accepted on this website. All fees are payable directly at the clinic as per the displayed rate list. If online booking payments are enabled later, publish clear cancellation and refund timelines here.]",
      term4Title: "4. Ethical Advertising Compliance",
      term4Body: "In compliance with National Medical Commission (NMC) and Maharashtra Medical Council (MMC) professional conduct guidelines, this website does not display patient testimonials, reviews, before-and-after photographs, superlative claims, guaranteed cures, or promotional discounts.",
      term5Title: "5. Statutory Prohibitions (DMR Act & PCPNDT Act)",
      term5Body: "No content or service advertised here violates the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 or the PCPNDT Act, 1994. Pre-natal sex determination and sex selection are strictly illegal and punishable by law.",
      term6Title: "6. AI-Generated Content Disclosure",
      term6Body: "[No AI-generated text, images, or videos are published on this website. If any AI-assisted content is added, label it clearly as \"AI-generated\".]",
      term7Title: "7. External Links & Jurisdiction",
      term7Body: "Links to official regulatory portals are provided for patient reference only. This clinic operates in Maharashtra, India, and website information is subject to applicable Indian and Maharashtra state laws.",
      footerDoctor: "Dr. [Full Name]",
      footerQual: "[MBBS, MD/MS — Recognized Qualifications]",
      footerMMC: "MMC Reg. No.:",
      footerNMR: "NMR ID:",
      footerAddress: "[Clinic Name], [Full Address, City, Maharashtra – PIN Code]",
      footerPhone: "Phone:",
      footerEmail: "Email:",
      footerNote: "© [Year] [Clinic Name]. Replace all bracketed placeholders and verify details with local counsel before publishing.",
      announceLang: "Language switched to English.",
      announceSize: "Text size updated.",
      announceTheme: "Color theme updated.",
      announceContrastOn: "High contrast enabled.",
      announceContrastOff: "High contrast disabled.",
      announceSpacingOn: "Extra text spacing enabled.",
      announceSpacingOff: "Extra text spacing disabled.",
      announceReset: "Accessibility options reset to defaults."
    },
    mr: {
      pageTitleHome: "[क्लिनिकचे नाव] | डॉ. [पूर्ण नाव] — स्वतंत्र क्लिनिक",
      pageTitlePrivacy: "गोपनीयता धोरण आणि डेटा संरक्षण सूचना | [क्लिनिकचे नाव]",
      pageTitleTerms: "अटी, वैद्यकीय अस्वीकरण व वैधानिक खुलासे | [क्लिनिकचे नाव]",
      navAria: "मुख्य नेव्हिगेशन",
      a11yToolbarAria: "सुलभता नियंत्रणे",
      langGroupAria: "भाषा",
      sizeGroupAria: "अक्षरांचा आकार",
      themeGroupAria: "थीम",
      readingGroupAria: "वाचन पर्याय",
      actionsGroupAria: "पृष्ठ कृती",
      skip: "मुख्य मजकुरावर जा",
      backHome: "← क्लिनिक मुख्यपृष्ठावर परत जा",
      langLabel: "भाषा",
      a11yToggle: "सुलभता",
      sizeLabel: "अक्षरांचा आकार",
      sizeDefault: "सामान्य",
      sizeLarge: "मोठा",
      sizeLarger: "अधिक मोठा",
      themeLabel: "थीम",
      themeLight: "फिकी",
      themeDark: "गडद",
      themeSystemLight: "सिस्टम (फिकी)",
      themeSystemDark: "सिस्टम (गडद)",
      displayLabel: "वाचन",
      highContrast: "उच्च कॉन्ट्रास्ट",
      extraSpacing: "जास्त अंतर",
      printPage: "प्रिंट",
      resetA11y: "रीसेट",
      eyebrow: "स्वतंत्र वैद्यकीय क्लिनिक · महाराष्ट्र",
      clinicName: "[क्लिनिकचे नाव]",
      doctorName: "डॉ. [पूर्ण नाव]",
      qualifications: "[MBBS, MD/MS किंवा इतर NMC/MMC मान्यताप्राप्त पात्रता]",
      regStatusBadge: "नोंदणी: सक्रिय",
      mmcLabel: "MMC नोंदणी क्र.",
      nmrLabel: "NMR ओळख क्र.",
      estLabel: "वैद्यकीय आस्थापना नोंदणी क्र.",
      estAuthority: "[स्थानिक प्राधिकरण]",
      navHome: "मुख्यपृष्ठ",
      navDetails: "तपशील आणि वेळा",
      navRates: "दरपत्रक (EN / मराठी / हिन्दी)",
      navGrievance: "तक्रार निवारण व प्राधिकरण",
      navPrivacy: "गोपनीयता धोरण",
      navTerms: "अटी व वैधानिक खुलासे",
      emergencyTitle: "तातडीची सूचना:",
      emergencyBefore: "ही वेबसाइट केवळ क्लिनिकच्या वस्तुनिष्ठ माहितीसाठी आहे आणि आणीबाणीसाठी पाहिली जात नाही. कॉल करा:",
      orWord: "किंवा",
      emergencyAfter: ", किंवा जवळच्या रुग्णालयाच्या आपत्कालीन विभागात जा.",
      detailsHeading: "क्लिनिकचे तपशील आणि वेळा",
      addressHeading: "पत्ता आणि संपर्क",
      clinicNameAddr: "[क्लिनिकचे नाव]",
      streetAddr: "[दुकान/फ्लॅट क्र., इमारतीचे नाव, रस्ता/परिसर]",
      cityAddr: "[शहर], महाराष्ट्र – [पिन कोड]",
      phoneLabel: "दूरध्वनी",
      emailLabel: "ईमेल",
      spokenLangLabel: "बोलल्या जाणाऱ्या भाषा",
      spokenLangValue: "मराठी, हिन्दी, इंग्रजी",
      timingsHeading: "तपासणीच्या वेळा",
      monSatLabel: "सोमवार – शनिवार",
      morningHours: "सकाळ: [स. १०:०० – दु. ०१:३०]",
      eveningHours: "संध्याकाळ: [सायं. ०५:३० – रा. ०९:००]",
      sundayLabel: "रविवार व सार्वजनिक सुट्ट्या",
      sundayValue: "बंद [किंवा वेळा नमूद करा]",
      servicesHeading: "उपलब्ध सेवा (वस्तुनिष्ठ सारांश)",
      service1: "सामान्य बाह्यरुग्ण (ओपीडी) तपासणी — [ॲलोपॅथी / आयुर्वेद / होमिओपॅथी / इ.]",
      service2: "नियमित फॉलो-अप आणि प्रिस्क्रिप्शन आढावा",
      service3: "प्राथमिक क्लिनिक उपचार (उदा. ड्रेसिंग, इंजेक्शन देणे, रक्तदाब व रक्तातील साखर तपासणी)",
      service4: "[क्लिनिकमध्ये प्रत्यक्ष दिल्या जाणाऱ्या सेवा जोडा किंवा काढून टाका]",
      ratesHeading: "दरपत्रक / Rate List / दर सूची",
      ratesIntro: "महाराष्ट्र वैद्यकीय आस्थापना पारदर्शकता नियमांनुसार हे दरपत्रक इंग्रजी, मराठी आणि हिन्दीमध्ये प्रसिद्ध केले आहे. दर्शवलेल्या दरांपेक्षा अधिक शुल्क आकारले जात नाही. प्रत्येक सेवेसाठी तपशीलवार बिल दिले जाते.",
      effectiveLabel: "लागू दिनांक:",
      updatedLabel: "शेवटचे अद्यतन:",
      datePlaceholder1: "[दि. महिना वर्ष]",
      datePlaceholder2: "[दि. महिना वर्ष]",
      datePlaceholder3: "[दि. महिना वर्ष]",
      ratesCaption: "मानक क्लिनिक शुल्क पत्रक (English, मराठी, हिन्दी)",
      colEn: "सेवा (English)",
      colFee: "शुल्क (₹)",
      grievanceHeading: "तक्रार निवारण व पर्यवेक्षी प्राधिकरण",
      officerHeading: "क्लिनिक तक्रार निवारण अधिकारी",
      nameLabel: "नाव",
      officerName: "[डॉ. पूर्ण नाव / नियुक्त व्यक्ती]",
      phoneLabel2: "दूरध्वनी",
      emailLabel2: "ईमेल",
      addressLabel: "पत्ता",
      sameAddress: "[क्लिनिकच्या पत्त्याप्रमाणेच]",
      responseLabel: "प्रतिसाद कालावधी",
      responseWindow: "[७] कामकाजाच्या दिवसांत",
      authorityHeading: "स्थानिक पर्यवेक्षी प्राधिकरण",
      officeLabel: "कार्यालय",
      officeValue: "[महानगरपालिका आरोग्य विभाग / जिल्हा शल्यचिकित्सक कार्यालय]",
      addressLabel2: "पत्ता",
      authorityAddress: "[कार्यालयाचा पत्ता, शहर, महाराष्ट्र]",
      helplineLabel: "दूरध्वनी / हेल्पलाइन",
      helplineValue: "[अधिकृत हेल्पलाइन क्रमांक]",
      cellLabel: "तक्रार निवारण कक्ष",
      cellValue: "[कक्ष दूरध्वनी / ईमेल]",
      portalsLabel: "अधिकृत नियामक पोर्टल:",
      portalMMC: "महाराष्ट्र मेडिकल कौन्सिल (MMC)",
      portalNMC: "राष्ट्रीय वैद्यकीय आयोग (NMC)",
      portalMH: "सार्वजनिक आरोग्य विभाग, महाराष्ट्र",
      privacyHeading: "गोपनीयता धोरण / डेटा संरक्षण सूचना",
      privacySubtitle: "डिजिटल पर्सनल डेटा प्रोटेक्शन (DPDP) कायदा, २०२३ आणि लागू नियमांनुसार प्रसिद्ध.",
      priv1Title: "१. डेटा न्यासी (Data Fiduciary)",
      priv1Body: "[क्लिनिकचे नाव] (डॉ. [पूर्ण नाव]), [पूर्ण पत्ता, शहर, महाराष्ट्र – पिन कोड].",
      priv2Title: "२. वेबसाइट डेटा संकलन",
      priv2Body: "ही माहितीपूर्ण वेबसाइट ऑनलाइन फॉर्म, वापरकर्ता खाती किंवा जाहिरात ट्रॅकर्सद्वारे कोणताही वैयक्तिक डेटा गोळा करत नाही. भाषा आणि सुलभता पर्याय केवळ तुमच्या ब्राउझरमध्ये स्थानिकरीत्या जतन केले जातात (स्टोरेज उपलब्ध असल्यास).",
      priv3Title: "३. थेट चौकशी",
      priv3Body: "तुम्ही क्लिनिकशी फोन, ईमेल किंवा प्रत्यक्ष संपर्काद्वारे बोलल्यास, तुम्ही दिलेली वैयक्तिक माहिती (जसे की नाव आणि फोन क्रमांक) केवळ तुमच्या चौकशीला उत्तर देण्यासाठी, उपचार देण्यासाठी आणि लागू वैद्यकीय कायद्यांनुसार आवश्यक नोंदी ठेवण्यासाठी वापरली जाते. आम्ही वैयक्तिक डेटा विकत नाही किंवा तृतीय-पक्ष जाहिरातीसाठी वापरत नाही.",
      priv4Title: "४. संमती व सुरक्षा",
      priv4Body: "क्लिनिकला दिलेला वैयक्तिक डेटा योग्य तांत्रिक व व्यवस्थापकीय सुरक्षा उपायांनी जतन केला जातो आणि केवळ उपचार किंवा कायदेशीर आवश्यकतेपुरता ठेवला जातो. लागू असल्यास तुम्ही संमती मागे घेऊ शकता (याचा अनिवार्य कायदेशीर नोंदींवर परिणाम होत नाही).",
      priv5Title: "५. तुमचे हक्क",
      priv5Body: "डिजिटल पर्सनल डेटा प्रोटेक्शन (DPDP) कायदा, २०२३ अंतर्गत, तुम्ही तुमचा वैयक्तिक डेटा पाहण्याची, दुरुस्त करण्याची किंवा हटवण्याची विनंती करू शकता (अनिवार्य वैद्यकीय नोंदी जतन करण्याच्या नियमांच्या अधीन राहून), किंवा खाली नमूद केलेल्या क्लिनिक तक्रार अधिकाऱ्याकडे तक्रार नोंदवू शकता. न सुटलेल्या तक्रारी भारतीय डेटा संरक्षण मंडळाकडे नेण्याचा हक्कही तुम्हाला आहे.",
      priv6Title: "६. डेटा भंग (Data Breaches)",
      priv6Body: "वैयक्तिक डेटा भंगाची घटना घडल्यास, कायद्यानुसार प्रभावित व्यक्ती आणि भारतीय डेटा संरक्षण मंडळाला कळवले जाईल.",
      priv7Title: "७. तक्रार निवारण संपर्क",
      priv7Body: "गोपनीयता विनंती किंवा तक्रारींसाठी संपर्क: [डॉ. पूर्ण नाव / नियुक्त व्यक्ती], [+91 XXXXXXXXXX] किंवा [grievance@example.com]. अपेक्षित प्रतिसाद कालावधी: [७] कामकाजाच्या दिवसांत.",
      termsHeading: "अटी, वैद्यकीय अस्वीकरण व वैधानिक खुलासे",
      termsSubtitle: "[क्लिनिकचे नाव], महाराष्ट्र याला लागू असलेले अनिवार्य वैधानिक आणि नैतिक खुलासे.",
      term1Title: "१. वैद्यकीय अस्वीकरण",
      term1Body: "या वेबसाइटवरील माहिती वस्तुनिष्ठ आणि सर्वसाधारण स्वरूपाची आहे. ती वैद्यकीय निदान, प्रिस्क्रिप्शन किंवा प्रत्यक्ष तपासणीचा पर्याय नाही.",
      term2Title: "२. आपत्कालीन सेवा",
      term2Body: "ही वेबसाइट आपत्कालीन परिस्थितीसाठी पाहिली जात नाही. वैद्यकीय आणीबाणीत तात्काळ 108 किंवा 112 वर कॉल करा किंवा जवळच्या रुग्णालयाच्या आपत्कालीन विभागात जा.",
      term3Title: "३. शुल्क व परतावा",
      term3Body: "[या वेबसाइटवर कोणतेही ऑनलाइन पेमेंट स्वीकारले जात नाही. सर्व शुल्क दर्शवलेल्या दरपत्रकानुसार थेट क्लिनिकमध्ये देय आहे. भविष्यात ऑनलाइन पेमेंट सुरू केल्यास रद्द करणे व परतावा धोरण येथे स्पष्टपणे प्रसिद्ध करावे.]",
      term4Title: "४. नैतिक जाहिरात पालन",
      term4Body: "राष्ट्रीय वैद्यकीय आयोग (NMC) आणि महाराष्ट्र मेडिकल कौन्सिल (MMC) आचारसंहितेनुसार, या वेबसाइटवर रुग्णांची प्रशंसापत्रे, रिव्ह्यू, उपचारापूर्वी/नंतरची छायाचित्रे, अतिशयोक्तीपूर्ण दावे, खात्रीशीर बरे होण्याचे दावे किंवा सवलतीच्या जाहिराती नाहीत.",
      term5Title: "५. वैधानिक बंदी (DMR आणि PCPNDT कायदा)",
      term5Body: "येथे कोणताही मजकूर किंवा सेवा ड्रग्स अँड मॅजिक रेमेडीज (आक्षेपार्ह जाहिराती) कायदा, १९५४ किंवा PCPNDT कायदा, १९९४ चे उल्लंघन करत नाही. गर्भलिंग निदान व निवड करणे हा कायद्याने गंभीर गुन्हा आहे.",
      term6Title: "६. AI-निर्मित मजकूर खुलासा",
      term6Body: "[या वेबसाइटवर कोणताही AI-निर्मित मजकूर, प्रतिमा किंवा व्हिडिओ प्रसिद्ध केलेला नाही. भविष्यात कोणताही AI-आधारित मजकूर जोडल्यास तो स्पष्टपणे 'AI-निर्मित' म्हणून चिन्हांकित केला जाईल.]",
      term7Title: "७. बाह्य दुवे व कार्यक्षेत्र",
      term7Body: "अधिकृत नियामक पोर्टलचे दुवे केवळ रुग्णांच्या संदर्भासाठी दिले आहेत. हे क्लिनिक महाराष्ट्र, भारत येथे कार्यरत असून वेबसाइटवरील माहिती लागू भारतीय व महाराष्ट्र राज्य कायद्यांच्या अधीन आहे.",
      footerDoctor: "डॉ. [पूर्ण नाव]",
      footerQual: "[MBBS, MD/MS — मान्यताप्राप्त पात्रता]",
      footerMMC: "MMC नोंदणी क्र.:",
      footerNMR: "NMR ओळख क्र.:",
      footerAddress: "[क्लिनिकचे नाव], [पूर्ण पत्ता, शहर, महाराष्ट्र – पिन कोड]",
      footerPhone: "दूरध्वनी:",
      footerEmail: "ईमेल:",
      footerNote: "© [वर्ष] [क्लिनिकचे नाव]. प्रसिद्ध करण्यापूर्वी कंसातील सर्व माहिती बदला आणि स्थानिक कायदेशीर सल्लागाराकडून तपासून घ्या.",
      announceLang: "वेबसाइटची भाषा मराठीमध्ये बदलली आहे.",
      announceSize: "अक्षरांचा आकार अद्ययावत केला आहे.",
      announceTheme: "रंग थीम अद्ययावत केली आहे.",
      announceContrastOn: "उच्च कॉन्ट्रास्ट सुरू केले आहे.",
      announceContrastOff: "उच्च कॉन्ट्रास्ट बंद केले आहे.",
      announceSpacingOn: "जास्त मजकूर अंतर सुरू केले आहे.",
      announceSpacingOff: "जास्त मजकूर अंतर बंद केले आहे.",
      announceReset: "सुलभता पर्याय मूळ स्थितीत आणले आहेत."
    },
    hi: {
      pageTitleHome: "[क्लिनिक का नाम] | डॉ. [पूरा नाम] — स्वतंत्र क्लिनिक",
      pageTitlePrivacy: "गोपनीयता नीति और डेटा संरक्षण सूचना | [क्लिनिक का नाम]",
      pageTitleTerms: "शर्तें, चिकित्सा अस्वीकरण व वैधानिक प्रकटीकरण | [क्लिनिक का नाम]",
      navAria: "मुख्य नेविगेशन",
      a11yToolbarAria: "सुगम्यता नियंत्रण",
      langGroupAria: "भाषा",
      sizeGroupAria: "अक्षर का आकार",
      themeGroupAria: "थीम",
      readingGroupAria: "पठन विकल्प",
      actionsGroupAria: "पृष्ठ क्रियाएं",
      skip: "मुख्य सामग्री पर जाएं",
      backHome: "← क्लिनिक मुख्यपृष्ठ पर वापस जाएं",
      langLabel: "भाषा",
      a11yToggle: "सुगम्यता",
      sizeLabel: "अक्षर का आकार",
      sizeDefault: "सामान्य",
      sizeLarge: "बड़ा",
      sizeLarger: "अधिक बड़ा",
      themeLabel: "थीम",
      themeLight: "हल्की",
      themeDark: "गहरी",
      themeSystemLight: "सिस्टम (हल्की)",
      themeSystemDark: "सिस्टम (गहरी)",
      displayLabel: "पठन",
      highContrast: "उच्च कॉन्ट्रास्ट",
      extraSpacing: "अतिरिक्त अंतर",
      printPage: "प्रिंट",
      resetA11y: "रीसेट",
      eyebrow: "स्वतंत्र चिकित्सा क्लिनिक · महाराष्ट्र",
      clinicName: "[क्लिनिक का नाम]",
      doctorName: "डॉ. [पूरा नाम]",
      qualifications: "[MBBS, MD/MS या अन्य NMC/MMC मान्यताप्राप्त योग्यता]",
      regStatusBadge: "पंजीकरण: सक्रिय",
      mmcLabel: "MMC पंजीकरण सं.",
      nmrLabel: "NMR आईडी",
      estLabel: "क्लीनिकल एस्टैब्लिशमेंट पंजीकरण सं.",
      estAuthority: "[स्थानीय प्राधिकरण]",
      navHome: "मुख्यपृष्ठ",
      navDetails: "विवरण व समय",
      navRates: "दर सूची (EN / मराठी / हिन्दी)",
      navGrievance: "शिकायत व प्राधिकरण",
      navPrivacy: "गोपनीयता नीति",
      navTerms: "शर्तें व वैधानिक प्रकटीकरण",
      emergencyTitle: "आपातकालीन सूचना:",
      emergencyBefore: "यह वेबसाइट केवल क्लिनिक की तथ्यात्मक जानकारी के लिए है और आपात स्थिति के लिए मॉनिटर नहीं की जाती। कॉल करें:",
      orWord: "या",
      emergencyAfter: ", या निकटतम अस्पताल के आपातकालीन विभाग में जाएं।",
      detailsHeading: "क्लिनिक का विवरण व समय",
      addressHeading: "पता व संपर्क",
      clinicNameAddr: "[क्लिनिक का नाम]",
      streetAddr: "[दुकान/फ्लैट सं., भवन का नाम, गली/क्षेत्र]",
      cityAddr: "[शहर], महाराष्ट्र – [पिन कोड]",
      phoneLabel: "फ़ोन",
      emailLabel: "ईमेल",
      spokenLangLabel: "बोली जाने वाली भाषाएं",
      spokenLangValue: "हिन्दी, मराठी, अंग्रेज़ी",
      timingsHeading: "परामर्श का समय",
      monSatLabel: "सोमवार – शनिवार",
      morningHours: "सुबह: [प्रातः १०:०० – दोप. ०१:३०]",
      eveningHours: "शाम: [सायं ०५:३० – रा. ०९:००]",
      sundayLabel: "रविवार व सार्वजनिक अवकाश",
      sundayValue: "बंद [या समय लिखें]",
      servicesHeading: "सेवाओं का दायरा (तथ्यात्मक सारांश)",
      service1: "सामान्य बाह्य रोगी (ओपीडी) परामर्श — [एलोपैथी / आयुर्वेद / होम्योपैथी / आदि]",
      service2: "नियमित फॉलो-अप और प्रिस्क्रिप्शन समीक्षा",
      service3: "बुनियादी क्लिनिक प्रक्रियाएं (जैसे ड्रेसिंग, इंजेक्शन, रक्तचाप व रक्त शर्करा जांच)",
      service4: "[क्लिनिक में वास्तव में उपलब्ध सेवाएं जोड़ें या हटाएं]",
      ratesHeading: "दर सूची / Rate List / दरपत्रक",
      ratesIntro: "महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट पारदर्शिता नियमों के अनुरूप यह दर सूची अंग्रेज़ी, मराठी और हिन्दी में प्रकाशित की गई है। दर्शाई गई दरों से अधिक शुल्क नहीं लिया जाता। प्रत्येक सेवा के लिए विस्तृत बिल दिया जाता है।",
      effectiveLabel: "प्रभावी तिथि:",
      updatedLabel: "अंतिम अद्यतन:",
      datePlaceholder1: "[दिनांक माह वर्ष]",
      datePlaceholder2: "[दिनांक माह वर्ष]",
      datePlaceholder3: "[दिनांक माह वर्ष]",
      ratesCaption: "मानक क्लिनिक शुल्क अनुसूची (English, मराठी, हिन्दी)",
      colEn: "सेवा (English)",
      colFee: "शुल्क (₹)",
      grievanceHeading: "शिकायत निवारण व पर्यवेक्षी प्राधिकरण",
      officerHeading: "क्लिनिक शिकायत निवारण अधिकारी",
      nameLabel: "नाम",
      officerName: "[डॉ. पूरा नाम / नामित व्यक्ति]",
      phoneLabel2: "फ़ोन",
      emailLabel2: "ईमेल",
      addressLabel: "पता",
      sameAddress: "[क्लिनिक के पते के समान]",
      responseLabel: "प्रतिक्रिया समय",
      responseWindow: "[७] कार्य दिवसों के भीतर",
      authorityHeading: "स्थानीय पर्यवेक्षी प्राधिकरण",
      officeLabel: "कार्यालय",
      officeValue: "[नगर निगम स्वास्थ्य विभाग / जिला सिविल सर्जन कार्यालय]",
      addressLabel2: "पता",
      authorityAddress: "[कार्यालय का पता, शहर, महाराष्ट्र]",
      helplineLabel: "फ़ोन / हेल्पलाइन",
      helplineValue: "[आधिकारिक हेल्पलाइन नंबर]",
      cellLabel: "शिकायत निवारण प्रकोष्ठ",
      cellValue: "[प्रकोष्ठ फ़ोन / ईमेल]",
      portalsLabel: "आधिकारिक नियामक पोर्टल:",
      portalMMC: "महाराष्ट्र मेडिकल काउंसिल (MMC)",
      portalNMC: "राष्ट्रीय चिकित्सा आयोग (NMC)",
      portalMH: "सार्वजनिक स्वास्थ्य विभाग, महाराष्ट्र",
      privacyHeading: "गोपनीयता नीति / डेटा संरक्षण सूचना",
      privacySubtitle: "डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम, 2023 और लागू नियमों के अनुरूप जारी।",
      priv1Title: "१. डेटा न्यासी (Data Fiduciary)",
      priv1Body: "[क्लिनिक का नाम] (डॉ. [पूरा नाम]), [पूरा पता, शहर, महाराष्ट्र – पिन कोड]।",
      priv2Title: "२. वेबसाइट डेटा संग्रह",
      priv2Body: "यह सूचनात्मक वेबसाइट ऑनलाइन फ़ॉर्म, उपयोगकर्ता खातों या विज्ञापन ट्रैकर्स के माध्यम से कोई व्यक्तिगत डेटा एकत्र नहीं करती। भाषा और सुगम्यता विकल्प केवल आपके ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं (यदि स्टोरेज उपलब्ध हो)।",
      priv3Title: "३. सीधी पूछताछ",
      priv3Body: "यदि आप क्लिनिक से फ़ोन, ईमेल या व्यक्तिगत रूप से संपर्क करते हैं, तो आपके द्वारा साझा किया गया व्यक्तिगत विवरण (जैसे नाम और फ़ोन नंबर) केवल आपकी पूछताछ का उत्तर देने, देखभाल प्रदान करने और लागू चिकित्सा कानूनों के अनुसार रिकॉर्ड बनाए रखने के लिए उपयोग किया जाता है। हम व्यक्तिगत डेटा बेचते नहीं हैं और न ही तृतीय-पक्ष विज्ञापन के लिए उपयोग करते हैं।",
      priv4Title: "४. सहमति व सुरक्षा",
      priv4Body: "क्लिनिक के साथ साझा किए गए व्यक्तिगत डेटा को उचित तकनीकी व संगठनात्मक सुरक्षा उपायों के साथ संभाला जाता है और केवल देखभाल या कानूनी आवश्यकता तक रखा जाता है। लागू होने पर आप सहमति वापस ले सकते हैं (इससे अनिवार्य कानूनी रिकॉर्ड रखने पर प्रभाव नहीं पड़ता)।",
      priv5Title: "५. आपके अधिकार",
      priv5Body: "डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम, 2023 के तहत, आप अपने व्यक्तिगत डेटा तक पहुंच, सुधार या उसे मिटाने का अनुरोध कर सकते हैं (अनिवार्य चिकित्सा रिकॉर्ड प्रतिधारण नियमों के अधीन), या नीचे दिए गए क्लिनिक शिकायत अधिकारी के पास शिकायत दर्ज कर सकते हैं। अनसुलझी शिकायतों को भारतीय डेटा संरक्षण बोर्ड के समक्ष रखने का भी अधिकार है।",
      priv6Title: "६. डेटा उल्लंघन",
      priv6Body: "व्यक्तिगत डेटा उल्लंघन की स्थिति में, प्रभावित व्यक्तियों और भारतीय डेटा संरक्षण बोर्ड को कानून के अनुसार सूचित किया जाएगा।",
      priv7Title: "७. शिकायत संपर्क",
      priv7Body: "गोपनीयता अनुरोध या शिकायतों के लिए संपर्क करें: [डॉ. पूरा नाम / नामित व्यक्ति], [+91 XXXXXXXXXX] या [grievance@example.com]। अपेक्षित प्रतिक्रिया समय: [७] कार्य दिवसों के भीतर।",
      termsHeading: "शर्तें, चिकित्सा अस्वीकरण व वैधानिक प्रकटीकरण",
      termsSubtitle: "[क्लिनिक का नाम], महाराष्ट्र पर लागू अनिवार्य वैधानिक और नैतिक प्रकटीकरण।",
      term1Title: "१. चिकित्सा अस्वीकरण",
      term1Body: "इस वेबसाइट की जानकारी तथ्यात्मक और सामान्य है। यह चिकित्सा निदान, प्रिस्क्रिप्शन या प्रत्यक्ष नैदानिक परीक्षण का विकल्प नहीं है।",
      term2Title: "२. आपातकालीन देखभाल",
      term2Body: "यह वेबसाइट आपात स्थिति के लिए मॉनिटर नहीं की जाती। चिकित्सा आपात स्थिति में तुरंत 108 या 112 पर कॉल करें या निकटतम अस्पताल के आपातकालीन विभाग में जाएं।",
      term3Title: "३. भुगतान व रिफंड",
      term3Body: "[इस वेबसाइट पर कोई ऑनलाइन भुगतान स्वीकार नहीं किया जाता। सभी शुल्क प्रदर्शित दर सूची के अनुसार सीधे क्लिनिक में देय हैं। यदि बाद में ऑनलाइन भुगतान शुरू किया जाए, तो स्पष्ट रद्दीकरण और रिफंड नीति यहां प्रकाशित करें।]",
      term4Title: "४. नैतिक विज्ञापन अनुपालन",
      term4Body: "राष्ट्रीय चिकित्सा आयोग (NMC) और महाराष्ट्र मेडिकल कौंसिल (MMC) पेशेवर आचरण दिशानिर्देशों के अनुरूप, इस वेबसाइट पर रोगी प्रशंसापत्र, समीक्षाएं, पहले-और-बाद की तस्वीरें, अतिशयोक्तिपूर्ण दावे, निश्चित इलाज के वादे या प्रचार छूट प्रदर्शित नहीं की जाती।",
      term5Title: "५. वैधानिक प्रतिबंध (DMR व PCPNDT अधिनियम)",
      term5Body: "यहां प्रकाशित कोई भी सामग्री या सेवा ड्रग्स एंड मैजिक रेमेडीज (आपत्तिजनक विज्ञापन) अधिनियम, 1954 या PCPNDT अधिनियम, 1994 का उल्लंघन नहीं करती। प्रसव-पूर्व लिंग निर्धारण और लिंग चयन कानूनन सख्त वर्जित व दंडनीय है।",
      term6Title: "६. AI-जनित सामग्री प्रकटीकरण",
      term6Body: "[इस वेबसाइट पर कोई AI-जनित टेक्स्ट, चित्र या वीडियो प्रकाशित नहीं है। यदि कोई AI-सहायता प्राप्त सामग्री जोड़ी जाती है, तो उसे स्पष्ट रूप से 'AI-जनित' के रूप में चिह्नित किया जाएगा।]",
      term7Title: "७. बाह्य लिंक व क्षेत्राधिकार",
      term7Body: "आधिकारिक नियामक पोर्टलों के लिंक केवल रोगी संदर्भ के लिए दिए गए हैं। यह क्लिनिक महाराष्ट्र, भारत में संचालित है और वेबसाइट की जानकारी लागू भारतीय व महाराष्ट्र राज्य कानूनों के अधीन है।",
      footerDoctor: "डॉ. [पूरा नाम]",
      footerQual: "[MBBS, MD/MS — मान्यताप्राप्त योग्यता]",
      footerMMC: "MMC पंजीकरण सं.:",
      footerNMR: "NMR आईडी:",
      footerAddress: "[क्लिनिक का नाम], [पूरा पता, शहर, महाराष्ट्र – पिन कोड]",
      footerPhone: "फ़ोन:",
      footerEmail: "ईमेल:",
      footerNote: "© [वर्ष] [क्लिनिक का नाम]। प्रकाशित करने से पहले कोष्ठक में दिए गए सभी विवरण बदलें और स्थानीय कानूनी सलाहकार से जांच करवाएं।",
      announceLang: "वेबसाइट की भाषा हिन्दी में बदल दी गई है।",
      announceSize: "अक्षर का आकार अद्यतन किया गया।",
      announceTheme: "रंग थीम अद्यतन की गई।",
      announceContrastOn: "उच्च कॉन्ट्रास्ट चालू किया गया।",
      announceContrastOff: "उच्च कॉन्ट्रास्ट बंद किया गया।",
      announceSpacingOn: "अतिरिक्त टेक्स्ट अंतर चालू किया गया।",
      announceSpacingOff: "अतिरिक्त टेक्स्ट अंतर बंद किया गया।",
      announceReset: "सुगम्यता विकल्प डिफ़ॉल्ट पर रीसेट किए गए।"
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
      const formatted = new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 2
      }).format(fee);
      return (symbol || "₹") + formatted;
    }
    return String(fee == null ? "" : fee);
  }

  const TRANSLATION_CACHE_KEY = "clinic-rate-translations-v1";
  const RATE_TARGET_LANGS = ["mr", "hi"];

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
      const fb = fallbackMap && fallbackMap[uid] && fallbackMap[uid].name === name
        ? fallbackMap[uid]
        : null;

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
      if (mrText) {
        tdMr.setAttribute("lang", "mr");
        tdMr.textContent = mrText;
      } else {
        tdMr.setAttribute("lang", "en");
        tdMr.textContent = name;
      }
      tr.appendChild(tdMr);

      const tdHi = document.createElement("td");
      if (hiText) {
        tdHi.setAttribute("lang", "hi");
        tdHi.textContent = hiText;
      } else {
        tdHi.setAttribute("lang", "en");
        tdHi.textContent = name;
      }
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
        const alreadyHave = Boolean(item[target] || (cached && cached[target]));
        if (alreadyHave) return;
        const params = new URLSearchParams({
          q: name,
          langpair: "en|" + target
        });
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
              if (!cache[uid] || cache[uid].name !== name) {
                cache[uid] = { name: name, mr: "", hi: "" };
              }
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
      const hasMr = Boolean(item.mr || (cached && cached.mr));
      const hasHi = Boolean(item.hi || (cached && cached.hi));
      return !hasMr || !hasHi;
    });

    if (!missing.length) return;

    // Default: MyMemory free public API (no API key required)
    if (provider === "mymemory" || (!cfg.proxyUrl && !cfg.apiKey)) {
      translateMissingWithMyMemory(data, missing, cache, fallbackMap);
      return;
    }

    // Optional: Google Cloud Translation API v2 (via proxyUrl or restricted apiKey)
    const proxyUrl = (cfg.proxyUrl || "").trim();
    const apiKey = (cfg.apiKey || "").trim();
    const endpoint = proxyUrl ||
      ((cfg.endpoint || "https://translation.googleapis.com/language/translate/v2") +
        "?key=" + encodeURIComponent(apiKey));
    const texts = missing.map(function (item) { return item.name || item.en || ""; });

    Promise.all(
      RATE_TARGET_LANGS.map(function (target) {
        return fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            q: texts,
            source: "en",
            target: target,
            format: "text"
          })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Translation API error " + res.status);
            return res.json();
          })
          .then(function (json) {
            const list = (json.data && json.data.translations) || [];
            return { target: target, list: list };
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
            if (!cache[uid] || cache[uid].name !== name) {
              cache[uid] = { name: name, mr: "", hi: "" };
            }
            cache[uid][res.target] = translated;
          });
        });
        writeTranslationCache(cache);
        renderRateRows(data, fallbackMap);
      })
      .catch(function () {
        // Silently keep cached/fallback text if API request fails or is blocked
      });
  }

  function loadRatesJson() {
    if (pageKey !== "home" || typeof fetch !== "function") return;
    const fallbackMap = readFallbackMap();

    // Prefer pre-translated rates.translated.json (instant load, reviewed terms)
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
        // Fall back to English-only rates.json + automatic free translation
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
          .catch(function () {
            // Keep static HTML fallback rows when opened directly via file:// or offline
          });
      });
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
      if (value === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    } catch {}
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
      systemBtn.textContent = systemDarkQuery.matches
        ? dict.themeSystemDark
        : dict.themeSystemLight;
    }
  }

  function applyLanguage(lang, shouldAnnounce) {
    const valid = Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang) ? lang : "en";
    currentLang = valid;
    const dict = TRANSLATIONS[valid];

    root.lang = valid;
    const titleKey = PAGE_TITLE_KEYS[pageKey] || "pageTitleHome";
    document.title = dict[titleKey];
    if (navEl) navEl.setAttribute("aria-label", dict.navAria);

    const a11yToolbar = document.getElementById("a11y-toolbar");
    if (a11yToolbar) a11yToolbar.setAttribute("aria-label", dict.a11yToolbarAria);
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
      announce(enabled
        ? TRANSLATIONS[currentLang].announceContrastOn
        : TRANSLATIONS[currentLang].announceContrastOff);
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
      announce(enabled
        ? TRANSLATIONS[currentLang].announceSpacingOn
        : TRANSLATIONS[currentLang].announceSpacingOff);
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

  // Roving tabindex fallback for toolbars where native focusgroup is unsupported (Modern Web Guidance)
  function initToolbarFallback(bar) {
    if (!bar || "focusGroup" in HTMLElement.prototype) return;
    const items = Array.from(bar.querySelectorAll("button"));
    if (!items.length) return;

    items.forEach(function (b, i) {
      b.tabIndex = i === 0 ? 0 : -1;
    });

    bar.addEventListener("focusin", function (e) {
      if (items.indexOf(e.target) === -1) return;
      items.forEach(function (b) {
        b.tabIndex = b === e.target ? 0 : -1;
      });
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

  document.querySelectorAll('[role="toolbar"]').forEach(initToolbarFallback);

  // Initialize: default theme is explicitly Light
  applyLanguage(readStorage(STORAGE_KEYS.lang) || "en", false);
  applyTextSize(readStorage(STORAGE_KEYS.size) || "default", false);
  applyTheme(savedThemeToChoice(readStorage(STORAGE_KEYS.scheme)), false);
  applyContrast(readStorage(STORAGE_KEYS.contrast) === "high", false);
  applySpacing(readStorage(STORAGE_KEYS.spacing) === "wide", false);
  loadRatesJson();
})();
