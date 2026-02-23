// Scheme Data - Comprehensive list of government schemes
const schemesData = [
  {
    id: 1,
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    name_hi: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
    name_mr: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधी)",
    category: "farmer",
    description: "Direct income support of ₹6,000 per year to all landholding farmer families.",
    description_hi: "सभी भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता।",
    description_mr: "सर्व जमीनधारक शेतकरी कुटुंबांना दरवर्षी ₹6,000 ची थेट उत्पन्न सहायता।",
    benefits: "₹6,000 per year (₹2,000 every 4 months)",
    benefits_hi: "प्रति वर्ष ₹6,000 (हर 4 महीने में ₹2,000)",
    benefits_mr: "दरवर्षी ₹6,000 (दर 4 महिन्यांनी ₹2,000)",
    eligibility: [
      "Landholding farmers (small, marginal, and large)",
      "Must have cultivable land in their name"
    ],
    eligibility_hi: [
      "भूमिधारक किसान (छोटे, सीमांत और बड़े)",
      "उनके नाम पर कृषि योग्य भूमि होनी चाहिए"
    ],
    eligibility_mr: [
      "जमीनधारक शेतकरी (लहान, सीमांत आणि मोठे)",
      "त्यांच्या नावावर शेती करण्यायोग्य जमीन असणे आवश्यक"
    ],
    documents: [
      "Land ownership documents",
      "Aadhaar card",
      "Bank account details"
    ],
    documents_hi: [
      "भूमि स्वामित्व दस्तावेज",
      "आधार कार्ड",
      "बैंक खाता विवरण"
    ],
    documents_mr: [
      "जमीन मालकीचे कागदपत्रे",
      "आधार कार्ड",
      "बँक खात्याची माहिती"
    ],
    applicationProcess: "Online through PM-KISAN portal (pmkisan.gov.in) or offline at nearest Common Service Centre (CSC)",
    applicationProcess_hi: "पीएम-किसान पोर्टल (pmkisan.gov.in) के माध्यम से ऑनलाइन या निकटतम सीएससी पर ऑफलाइन",
    applicationProcess_mr: "पीएम-किसान पोर्टल (pmkisan.gov.in) द्वारे ऑनलाइन किंवा जवळच्या सामान्य सेवा केंद्रावर ऑफलाइन",
    link: "https://pmkisan.gov.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: ["small", "marginal", "large"]
  },
  {
    id: 2,
    name: "PM-KISAN for Landless Farmers",
    name_hi: "लैंडलेस किसानों के लिए पीएम-किसान",
    name_mr: "भूमिहीन शेतकरीांसाठी पीएम-किसान",
    category: "farmer",
    description: "Financial assistance for landless farmers engaged in agricultural activities.",
    description_hi: "कृषि गतिविधियों में लगे भूमिहीन किसानों के लिए वित्तीय सहायता।",
    description_mr: "कृषी क्रियाकलापांमध्ये गुंतलेल्या भूमिहीन शेतकरीांसाठी आर्थिक सहायता।",
    benefits: "₹5,000 per year",
    benefits_hi: "प्रति वर्ष ₹5,000",
    benefits_mr: "दरवर्षी ₹5,000",
    eligibility: [
      "Landless farmers",
      "Engaged in agricultural activities",
      "Annual income below ₹3 lakh"
    ],
    eligibility_hi: [
      "भूमिहीन किसान",
      "कृषि गतिविधियों में लगे हुए",
      "वार्षिक आय ₹3 लाख से कम"
    ],
    eligibility_mr: [
      "भूमिहीन शेतकरी",
      "कृषी क्रियाकलापांमध्ये गुंतलेले",
      "वार्षिक उत्पन्न ₹3 लाख पेक्षा कमी"
    ],
    documents: [
      "Aadhaar card",
      "Proof of agricultural engagement",
      "Income certificate",
      "Bank account details"
    ],
    documents_hi: [
      "आधार कार्ड",
      "कृषि संलग्नता का प्रमाण",
      "आय प्रमाणपत्र",
      "बैंक खाता विवरण"
    ],
    documents_mr: [
      "आधार कार्ड",
      "कृषी संलग्नतेचा पुरावा",
      "उत्पन्न प्रमाणपत्र",
      "बँक खात्याची माहिती"
    ],
    applicationProcess: "Apply through nearest Common Service Centre (CSC) or Block Development Office",
    applicationProcess_hi: "निकटतम सीएससी या ब्लॉक विकास कार्यालय के माध्यम से आवेदन करें",
    applicationProcess_mr: "जवळच्या सामान्य सेवा केंद्र किंवा ब्लॉक विकास कार्यालयाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: ["below_1lakh", "1lakh_3lakh"],
    landHolding: ["landless"]
  },
  {
    id: 3,
    name: "PM Fasal Bima Yojana (Crop Insurance)",
    name_hi: "पीएम फसल बीमा योजना",
    name_mr: "पीएम फसल विमा योजना",
    category: "farmer",
    description: "Comprehensive crop insurance scheme to protect farmers against crop losses due to natural calamities.",
    description_hi: "प्राकृतिक आपदाओं के कारण फसल नुकसान से किसानों की सुरक्षा के लिए व्यापक फसल बीमा योजना।",
    description_mr: "नैसर्गिक आपत्तींमुळे झालेल्या पिकांच्या नुकसानापासून शेतकरींचे संरक्षण करण्यासाठी व्यापक पीक विमा योजना।",
    benefits: "Crop loss compensation up to 100% of sum insured, Low premium rates",
    benefits_hi: "बीमित राशि का 100% तक फसल नुकसान मुआवजा, कम प्रीमियम दर",
    benefits_mr: "बीमा रक्कमच्या 100% पर्यंत पीक नुकसान भरपाई, कमी प्रीमियम दर",
    eligibility: [
      "All farmers growing notified crops",
      "Must have landholding (any size)"
    ],
    eligibility_hi: [
      "अधिसूचित फसलें उगाने वाले सभी किसान",
      "भूमिधारण होनी चाहिए (कोई भी आकार)"
    ],
    eligibility_mr: [
      "अधिसूचित पिके घेणारे सर्व शेतकरी",
      "जमीनधारक असणे आवश्यक (कोणताही आकार)"
    ],
    documents: [
      "Land records/7/12 extract",
      "Aadhaar card",
      "Bank account details",
      "Crop cultivation certificate"
    ],
    documents_hi: [
      "भूमि अभिलेख/7/12 उद्धरण",
      "आधार कार्ड",
      "बैंक खाता विवरण",
      "फसल खेती प्रमाणपत्र"
    ],
    documents_mr: [
      "जमीन रेकॉर्ड/7/12 उतारा",
      "आधार कार्ड",
      "बँक खात्याची माहिती",
      "पीक लागवड प्रमाणपत्र"
    ],
    applicationProcess: "Apply through bank, insurance company, or online portal during crop season",
    applicationProcess_hi: "फसल सीजन के दौरान बैंक, बीमा कंपनी या ऑनलाइन पोर्टल के माध्यम से आवेदन करें",
    applicationProcess_mr: "पीक हंगामात बँक, विमा कंपनी किंवा ऑनलाइन पोर्टलद्वारे अर्ज करा",
    link: "https://pmfby.gov.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: ["small", "marginal", "large"]
  },
  {
    id: 4,
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    name_hi: "प्रधानमंत्री मातृ वंदना योजना",
    name_mr: "प्रधानमंत्री मातृ वंदना योजना",
    category: "woman",
    description: "Maternity benefit program providing financial assistance to pregnant and lactating mothers.",
    description_hi: "गर्भवती और स्तनपान कराने वाली माताओं को वित्तीय सहायता प्रदान करने वाला मातृत्व लाभ कार्यक्रम।",
    description_mr: "गर्भवती आणि स्तनपान करणाऱ्या आईंना आर्थिक सहायता प्रदान करणारा मातृत्व लाभ कार्यक्रम।",
    benefits: "₹5,000 in three installments during pregnancy and early motherhood",
    benefits_hi: "गर्भावस्था और प्रारंभिक मातृत्व के दौरान तीन किस्तों में ₹5,000",
    benefits_mr: "गर्भधारणा आणि लवकर मातृत्व दरम्यान तीन हप्त्यांमध्ये ₹5,000",
    eligibility: [
      "Pregnant women aged 19 years and above",
      "For first living child",
      "Must be registered within 150 days of pregnancy"
    ],
    eligibility_hi: [
      "19 वर्ष और उससे अधिक आयु की गर्भवती महिलाएं",
      "पहले जीवित बच्चे के लिए",
      "गर्भावस्था के 150 दिनों के भीतर पंजीकृत होना चाहिए"
    ],
    eligibility_mr: [
      "19 वर्ष आणि त्याहून अधिक वयाच्या गर्भवती महिला",
      "पहिल्या जिवंत मुलासाठी",
      "गर्भधारणेच्या 150 दिवसांत नोंदणी झाली पाहिजे"
    ],
    documents: [
      "Aadhaar card",
      "MCP card (Mother and Child Protection card)",
      "Bank/Post Office account details",
      "Pregnancy certificate"
    ],
    documents_hi: [
      "आधार कार्ड",
      "एमसीपी कार्ड (मातृ एवं शिशु सुरक्षा कार्ड)",
      "बैंक/डाकघर खाता विवरण",
      "गर्भावस्था प्रमाणपत्र"
    ],
    documents_mr: [
      "आधार कार्ड",
      "एमसीपी कार्ड (माता आणि बाल संरक्षण कार्ड)",
      "बँक/पोस्ट ऑफिस खात्याची माहिती",
      "गर्भधारणेचे प्रमाणपत्र"
    ],
    applicationProcess: "Apply at Anganwadi Centre or through PMMVY portal (wcd.nic.in)",
    applicationProcess_hi: "आंगनवाड़ी केंद्र पर या पीएमएमवीवाई पोर्टल (wcd.nic.in) के माध्यम से आवेदन करें",
    applicationProcess_mr: "आंगणवाडी केंद्रावर किंवा पीएमएमवीवाई पोर्टलद्वारे अर्ज करा (wcd.nic.in)",
    link: "https://wcd.nic.in",
    minAge: 19,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 5,
    name: "Stand Up India Scheme",
    name_hi: "स्टैंड अप इंडिया योजना",
    name_mr: "स्टॅण्ड अप इंडिया योजना",
    category: "woman",
    description: "Bank loans for setting up greenfield enterprises by SC/ST and women entrepreneurs.",
    description_hi: "अनुसूचित जाति/जनजाति और महिला उद्यमियों द्वारा हरित क्षेत्र उद्यम स्थापित करने के लिए बैंक ऋण।",
    description_mr: "अनुसूचित जाती/जमाती आणि महिला उद्यम्यांद्वारे हरितक्षेत्र उद्योग स्थापन करण्यासाठी बँक कर्ज।",
    benefits: "Bank loans from ₹10 lakh to ₹1 crore for setting up enterprises",
    benefits_hi: "उद्यम स्थापित करने के लिए ₹10 लाख से ₹1 करोड़ तक के बैंक ऋण",
    benefits_mr: "उद्योग स्थापन करण्यासाठी ₹10 लाख ते ₹1 कोटी पर्यंत बँक कर्ज",
    eligibility: [
      "Women entrepreneurs (SC/ST or general category)",
      "Age: 18 years and above",
      "For greenfield enterprises (new ventures)"
    ],
    eligibility_hi: [
      "महिला उद्यमी (अनुसूचित जाति/जनजाति या सामान्य श्रेणी)",
      "आयु: 18 वर्ष और उससे अधिक",
      "हरित क्षेत्र उद्यमों के लिए (नए उद्यम)"
    ],
    eligibility_mr: [
      "महिला उद्यमी (अनुसूचित जाती/जमाती किंवा सामान्य श्रेणी)",
      "वय: 18 वर्ष आणि त्याहून अधिक",
      "हरितक्षेत्र उद्योगांसाठी (नवीन उपक्रम)"
    ],
    documents: [
      "Aadhaar card",
      "Caste certificate (if applicable)",
      "Business plan",
      "Bank account details",
      "Proof of address"
    ],
    documents_hi: [
      "आधार कार्ड",
      "जाति प्रमाणपत्र (यदि लागू हो)",
      "व्यवसाय योजना",
      "बैंक खाता विवरण",
      "पता प्रमाण"
    ],
    documents_mr: [
      "आधार कार्ड",
      "जाती प्रमाणपत्र (लागू असल्यास)",
      "व्यवसाय योजना",
      "बँक खात्याची माहिती",
      "पत्ता पुरावा"
    ],
    applicationProcess: "Apply through participating banks or Stand Up India portal (standupmitra.in)",
    applicationProcess_hi: "भाग लेने वाले बैंकों या स्टैंड अप इंडिया पोर्टल (standupmitra.in) के माध्यम से आवेदन करें",
    applicationProcess_mr: "सहभागी बँक किंवा स्टॅण्ड अप इंडिया पोर्टलद्वारे अर्ज करा (standupmitra.in)",
    link: "https://standupmitra.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 6,
    name: "Mahila Shakti Kendra (MSK)",
    name_hi: "महिला शक्ति केंद्र",
    name_mr: "महिला शक्ती केंद्र",
    category: "woman",
    description: "Comprehensive support for women through awareness programs, skill development, and government scheme linkages.",
    description_hi: "जागरूकता कार्यक्रम, कौशल विकास और सरकारी योजना संबंधों के माध्यम से महिलाओं के लिए व्यापक सहायता।",
    description_mr: "जागरूकता कार्यक्रम, कौशल विकास आणि सरकारी योजना दुव्याद्वारे महिलांसाठी व्यापक आधार।",
    benefits: "Skill training, awareness programs, access to various government schemes, counseling services",
    benefits_hi: "कौशल प्रशिक्षण, जागरूकता कार्यक्रम, विभिन्न सरकारी योजनाओं तक पहुंच, परामर्श सेवाएं",
    benefits_mr: "कौशल प्रशिक्षण, जागरूकता कार्यक्रम, विविध सरकारी योजनांमध्ये प्रवेश, मार्गदर्शन सेवा",
    eligibility: [
      "All women aged 18 years and above",
      "Rural and urban women"
    ],
    eligibility_hi: [
      "18 वर्ष और उससे अधिक आयु की सभी महिलाएं",
      "ग्रामीण और शहरी महिलाएं"
    ],
    eligibility_mr: [
      "18 वर्ष आणि त्याहून अधिक वयाच्या सर्व महिला",
      "ग्रामीण आणि शहरी महिला"
    ],
    documents: [
      "Aadhaar card",
      "Proof of address",
      "Educational certificates (if available)"
    ],
    documents_hi: [
      "आधार कार्ड",
      "पता प्रमाण",
      "शैक्षणिक प्रमाणपत्र (यदि उपलब्ध हो)"
    ],
    documents_mr: [
      "आधार कार्ड",
      "पत्ता पुरावा",
      "शैक्षणिक प्रमाणपत्रे (उपलब्ध असल्यास)"
    ],
    applicationProcess: "Contact nearest Mahila Shakti Kendra or visit WCD portal (wcd.nic.in)",
    applicationProcess_hi: "निकटतम महिला शक्ति केंद्र से संपर्क करें या WCD पोर्टल (wcd.nic.in) पर जाएं",
    applicationProcess_mr: "जवळच्या महिला शक्ती केंद्राशी संपर्क साधा किंवा WCD पोर्टलला भेट द्या (wcd.nic.in)",
    link: "https://wcd.nic.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 7,
    name: "Kisan Credit Card (KCC)",
    name_hi: "किसान क्रेडिट कार्ड",
    name_mr: "किसान क्रेडिट कार्ड",
    category: "farmer",
    description: "Flexible credit facility for farmers to meet their agricultural and allied needs.",
    description_hi: "किसानों की कृषि और संबद्ध आवश्यकताओं को पूरा करने के लिए लचीली ऋण सुविधा।",
    description_mr: "शेतकरींच्या कृषी आणि संबंधित गरजा पूर्ण करण्यासाठी लवचिक क्रेडिट सुविधा।",
    benefits: "Credit limit based on landholding, low interest rates, flexible repayment options",
    benefits_hi: "भूमिधारण के आधार पर क्रेडिट सीमा, कम ब्याज दरें, लचीला पुनर्भुगतान विकल्प",
    benefits_mr: "जमीनधारकावर आधारित क्रेडिट मर्यादा, कमी व्याज दर, लवचिक परतफेड पर्याय",
    eligibility: [
      "All farmers with cultivable land",
      "Age: 18 years and above"
    ],
    eligibility_hi: [
      "कृषि योग्य भूमि वाले सभी किसान",
      "आयु: 18 वर्ष और उससे अधिक"
    ],
    eligibility_mr: [
      "शेती करण्यायोग्य जमीन असलेले सर्व शेतकरी",
      "वय: 18 वर्ष आणि त्याहून अधिक"
    ],
    documents: [
      "Land records/7/12 extract",
      "Aadhaar card",
      "Bank account details",
      "Passport size photo"
    ],
    documents_hi: [
      "भूमि अभिलेख/7/12 उद्धरण",
      "आधार कार्ड",
      "बैंक खाता विवरण",
      "पासपोर्ट साइज फोटो"
    ],
    documents_mr: [
      "जमीन रेकॉर्ड/7/12 उतारा",
      "आधार कार्ड",
      "बँक खात्याची माहिती",
      "पासपोर्ट आकार फोटो"
    ],
    applicationProcess: "Apply at nearest bank branch (nationalized, cooperative, or private banks)",
    applicationProcess_hi: "निकटतम बैंक शाखा (राष्ट्रीयकृत, सहकारी या निजी बैंक) में आवेदन करें",
    applicationProcess_mr: "जवळच्या बँक शाखेत अर्ज करा (राष्ट्रीयीकृत, सहकारी किंवा खाजगी बँका)",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: ["small", "marginal", "large"]
  },
  {
    id: 8,
    name: "Pradhan Mantri Mudra Yojana (PMMY)",
    name_hi: "प्रधानमंत्री मुद्रा योजना",
    name_mr: "प्रधानमंत्री मुद्रा योजना",
    category: "woman",
    description: "Micro financing scheme providing loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises.",
    description_hi: "गैर-कॉर्पोरेट, गैर-कृषि छोटे/सूक्ष्म उद्यमों को ₹10 लाख तक का ऋण प्रदान करने वाली सूक्ष्म वित्त योजना।",
    description_mr: "गैर-कॉर्पोरेट, गैर-कृषी लहान/सूक्ष्म उद्योगांना ₹10 लाख पर्यंत कर्ज देणारी सूक्ष्म वित्त योजना।",
    benefits: "Loans up to ₹10 lakh without collateral, Three categories: Shishu (up to ₹50,000), Kishore (₹50,001 to ₹5 lakh), Tarun (₹5,00,001 to ₹10 lakh)",
    benefits_hi: "बिना जमानत के ₹10 लाख तक का ऋण, तीन श्रेणियां: शिशु (₹50,000 तक), किशोर (₹50,001 से ₹5 लाख), तरुण (₹5,00,001 से ₹10 लाख)",
    benefits_mr: "जामिनाशिवाय ₹10 लाख पर्यंत कर्ज, तीन श्रेणी: शिशु (₹50,000 पर्यंत), किशोर (₹50,001 ते ₹5 लाख), तरुण (₹5,00,001 ते ₹10 लाख)",
    eligibility: [
      "Women and men entrepreneurs",
      "For non-farm income generating activities",
      "Age: 18 years and above"
    ],
    eligibility_hi: [
      "महिला और पुरुष उद्यमी",
      "गैर-कृषि आय उत्पन्न करने वाली गतिविधियों के लिए",
      "आयु: 18 वर्ष और उससे अधिक"
    ],
    eligibility_mr: [
      "महिला आणि पुरुष उद्यमी",
      "गैर-कृषी उत्पन्न निर्माण करणाऱ्या क्रियाकलापांसाठी",
      "वय: 18 वर्ष आणि त्याहून अधिक"
    ],
    documents: [
      "Aadhaar card",
      "Proof of business/enterprise",
      "Bank account details",
      "Business plan (for higher loan amounts)"
    ],
    documents_hi: [
      "आधार कार्ड",
      "व्यवसाय/उद्यम का प्रमाण",
      "बैंक खाता विवरण",
      "व्यवसाय योजना (उच्च ऋण राशि के लिए)"
    ],
    documents_mr: [
      "आधार कार्ड",
      "व्यवसाय/उद्योगाचा पुरावा",
      "बँक खात्याची माहिती",
      "व्यवसाय योजना (जास्त कर्ज रकमेसाठी)"
    ],
    applicationProcess: "Apply through banks, NBFCs, or Micro Finance Institutions",
    applicationProcess_hi: "बैंक, एनबीएफसी या सूक्ष्म वित्त संस्थाओं के माध्यम से आवेदन करें",
    applicationProcess_mr: "बँका, NBFC किंवा सूक्ष्म वित्त संस्थांद्वारे अर्ज करा",
    link: "https://www.mudra.org.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  // Additional Farmer Schemes
  {
    id: 9,
    name: "Pradhan Mantri Krishi Sinchai Yojana (PMKSY)",
    name_hi: "प्रधानमंत्री कृषि सिंचाई योजना",
    name_mr: "प्रधानमंत्री कृषी सिंचन योजना",
    category: "farmer",
    description: "Scheme to enhance irrigation coverage and improve water use efficiency in agriculture.",
    description_hi: "कृषि में सिंचाई कवरेज बढ़ाने और जल उपयोग दक्षता में सुधार करने की योजना।",
    description_mr: "शेतीत सिंचन कव्हरेज वाढवणे आणि पाणी वापर कार्यक्षमता सुधारण्याची योजना।",
    benefits: "Improved irrigation facilities, water conservation, increased agricultural productivity",
    benefits_hi: "बेहतर सिंचाई सुविधाएं, जल संरक्षण, कृषि उत्पादकता में वृद्धि",
    benefits_mr: "सुधारित सिंचन सुविधा, पाणी संरक्षण, कृषी उत्पादकता वाढ",
    eligibility: ["All farmers", "Landholding farmers"],
    eligibility_hi: ["सभी किसान", "भूमिधारक किसान"],
    eligibility_mr: ["सर्व शेतकरी", "जमीनधारक शेतकरी"],
    documents: ["Land records", "Aadhaar card", "Bank account details"],
    documents_hi: ["भूमि अभिलेख", "आधार कार्ड", "बैंक खाता विवरण"],
    documents_mr: ["जमीन रेकॉर्ड", "आधार कार्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department or online portal",
    applicationProcess_hi: "राज्य कृषि विभाग या ऑनलाइन पोर्टल के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभाग किंवा ऑनलाइन पोर्टलद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: ["small", "marginal", "large"]
  },
  {
    id: 10,
    name: "E-NAM (National Agriculture Market)",
    name_hi: "ई-नाम (राष्ट्रीय कृषि बाजार)",
    name_mr: "ई-नाम (राष्ट्रीय कृषी बाजार)",
    category: "farmer",
    description: "Online trading platform for agricultural commodities to ensure better price discovery for farmers.",
    description_hi: "किसानों के लिए बेहतर मूल्य खोज सुनिश्चित करने के लिए कृषि वस्तुओं के लिए ऑनलाइन ट्रेडिंग प्लेटफॉर्म।",
    description_mr: "शेतकरींसाठी चांगली किंमत शोध सुनिश्चित करण्यासाठी कृषी वस्तूंसाठी ऑनलाइन व्यापार प्लॅटफॉर्म।",
    benefits: "Better price discovery, transparent trading, reduced intermediaries, direct market access",
    benefits_hi: "बेहतर मूल्य खोज, पारदर्शी व्यापार, कम बिचौलिए, प्रत्यक्ष बाजार पहुंच",
    benefits_mr: "चांगली किंमत शोध, पारदर्शक व्यापार, कमी मध्यस्थ, थेट बाजार प्रवेश",
    eligibility: ["All farmers", "Traders", "FPOs"],
    eligibility_hi: ["सभी किसान", "व्यापारी", "FPOs"],
    eligibility_mr: ["सर्व शेतकरी", "व्यापारी", "FPOs"],
    documents: ["Aadhaar card", "Bank account details", "Registration certificate"],
    documents_hi: ["आधार कार्ड", "बैंक खाता विवरण", "पंजीकरण प्रमाणपत्र"],
    documents_mr: ["आधार कार्ड", "बँक खात्याची माहिती", "नोंदणी प्रमाणपत्र"],
    applicationProcess: "Register online at e-nam.gov.in or through APMC",
    applicationProcess_hi: "e-nam.gov.in पर ऑनलाइन पंजीकरण करें या APMC के माध्यम से",
    applicationProcess_mr: "e-nam.gov.in वर ऑनलाइन नोंदणी करा किंवा APMC द्वारे",
    link: "https://www.enam.gov.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 11,
    name: "Pradhan Mantri Kisan Maan-Dhan Yojana (PM-KMY)",
    name_hi: "प्रधानमंत्री किसान मान-धन योजना",
    name_mr: "प्रधानमंत्री किसान मान-धन योजना",
    category: "farmer",
    description: "Pension scheme for small and marginal farmers providing monthly pension of ₹3,000 after 60 years of age.",
    description_hi: "छोटे और सीमांत किसानों के लिए पेंशन योजना जो 60 वर्ष की आयु के बाद ₹3,000 की मासिक पेंशन प्रदान करती है।",
    description_mr: "लहान आणि सीमांत शेतकरींसाठी पेन्शन योजना जी 60 वर्षांच्या वयानंतर ₹3,000 मासिक पेन्शन प्रदान करते।",
    benefits: "Monthly pension of ₹3,000 after 60 years, life insurance coverage",
    benefits_hi: "60 वर्ष के बाद ₹3,000 की मासिक पेंशन, जीवन बीमा कवरेज",
    benefits_mr: "60 वर्षांनंतर ₹3,000 मासिक पेन्शन, जीवन विमा कव्हरेज",
    eligibility: ["Small and marginal farmers", "Age: 18-40 years", "Landholding up to 2 hectares"],
    eligibility_hi: ["छोटे और सीमांत किसान", "आयु: 18-40 वर्ष", "2 हेक्टेयर तक भूमिधारण"],
    eligibility_mr: ["लहान आणि सीमांत शेतकरी", "वय: 18-40 वर्ष", "2 हेक्टर पर्यंत जमीनधारक"],
    documents: ["Aadhaar card", "Land records", "Bank account details", "Age proof"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "बैंक खाता विवरण", "आयु प्रमाणपत्र"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "बँक खात्याची माहिती", "वय पुरावा"],
    applicationProcess: "Apply online at pmkmy.gov.in or through Common Service Centres",
    applicationProcess_hi: "pmkmy.gov.in पर ऑनलाइन आवेदन करें या सामान्य सेवा केंद्रों के माध्यम से",
    applicationProcess_mr: "pmkmy.gov.in वर ऑनलाइन अर्ज करा किंवा सामान्य सेवा केंद्रांद्वारे",
    link: "https://pmkmy.gov.in",
    minAge: 18,
    maxAge: 40,
    incomeRange: null,
    landHolding: ["small", "marginal"]
  },
  {
    id: 12,
    name: "Soil Health Cards (SHC) Scheme",
    name_hi: "मृदा स्वास्थ्य कार्ड योजना",
    name_mr: "मृदा स्वास्थ्य कार्ड योजना",
    category: "farmer",
    description: "Scheme to provide soil health cards to farmers with information on soil nutrient status and recommendations.",
    description_hi: "किसानों को मृदा पोषक तत्व स्थिति और सिफारिशों की जानकारी के साथ मृदा स्वास्थ्य कार्ड प्रदान करने की योजना।",
    description_mr: "शेतकरींना मृदा पोषक तत्व स्थिती आणि शिफारसींची माहिती असलेले मृदा स्वास्थ्य कार्ड प्रदान करण्याची योजना।",
    benefits: "Free soil testing, nutrient status report, fertilizer recommendations, improved crop yield",
    benefits_hi: "मुफ्त मृदा परीक्षण, पोषक तत्व स्थिति रिपोर्ट, उर्वरक सिफारिशें, बेहतर फसल उत्पादन",
    benefits_mr: "मोफत मृदा चाचणी, पोषक तत्व स्थिती अहवाल, खत शिफारसी, सुधारित पीक उत्पादन",
    eligibility: ["All farmers"],
    eligibility_hi: ["सभी किसान"],
    eligibility_mr: ["सर्व शेतकरी"],
    documents: ["Aadhaar card", "Land records"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड"],
    applicationProcess: "Apply at nearest soil testing laboratory or through agriculture department",
    applicationProcess_hi: "निकटतम मृदा परीक्षण प्रयोगशाला या कृषि विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "जवळच्या मृदा चाचणी प्रयोगशाळेत किंवा कृषी विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 13,
    name: "National Bamboo Mission",
    name_hi: "राष्ट्रीय बांस मिशन",
    name_mr: "राष्ट्रीय बांस मिशन",
    category: "farmer",
    description: "Mission to promote bamboo cultivation and processing for economic development.",
    description_hi: "आर्थिक विकास के लिए बांस की खेती और प्रसंस्करण को बढ़ावा देने का मिशन।",
    description_mr: "आर्थिक विकासासाठी बांस लागवड आणि प्रक्रिया करण्यास प्रोत्साहन देण्याचे मिशन।",
    benefits: "Subsidy for bamboo cultivation, processing units, market linkages, skill training",
    benefits_hi: "बांस की खेती के लिए सब्सिडी, प्रसंस्करण इकाइयां, बाजार संबंध, कौशल प्रशिक्षण",
    benefits_mr: "बांस लागवडीसाठी सब्सिडी, प्रक्रिया युनिट्स, बाजार दुवे, कौशल प्रशिक्षण",
    eligibility: ["Farmers interested in bamboo cultivation", "Age: 18 years and above"],
    eligibility_hi: ["बांस की खेती में रुचि रखने वाले किसान", "आयु: 18 वर्ष और उससे अधिक"],
    eligibility_mr: ["बांस लागवडीत रस असलेले शेतकरी", "वय: 18 वर्ष आणि त्याहून अधिक"],
    documents: ["Aadhaar card", "Land records", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department or online portal",
    applicationProcess_hi: "राज्य कृषि विभाग या ऑनलाइन पोर्टल के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभाग किंवा ऑनलाइन पोर्टलद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 14,
    name: "Green Revolution – Krishonnati Yojana",
    name_hi: "हरित क्रांति - कृषोन्नति योजना",
    name_mr: "हरित क्रांति - कृषोन्नति योजना",
    category: "farmer",
    description: "Umbrella scheme for agriculture development covering various sub-schemes for farmers.",
    description_hi: "किसानों के लिए विभिन्न उप-योजनाओं को कवर करने वाली कृषि विकास की छत्र योजना।",
    description_mr: "शेतकरींसाठी विविध उप-योजना कव्हर करणारी कृषी विकासाची छत्री योजना।",
    benefits: "Comprehensive support for agriculture development, technology transfer, market support",
    benefits_hi: "कृषि विकास के लिए व्यापक सहायता, प्रौद्योगिकी हस्तांतरण, बाजार सहायता",
    benefits_mr: "कृषी विकासासाठी व्यापक आधार, तंत्रज्ञान हस्तांतरण, बाजार आधार",
    eligibility: ["All farmers"],
    eligibility_hi: ["सभी किसान"],
    eligibility_mr: ["सर्व शेतकरी"],
    documents: ["Aadhaar card", "Land records", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department",
    applicationProcess_hi: "राज्य कृषि विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 15,
    name: "Pradhan Mantri Annadata Aay SanraksHan Abhiyan (PM-AASHA)",
    name_hi: "प्रधानमंत्री अन्नदाता आय संरक्षण अभियान",
    name_mr: "प्रधानमंत्री अन्नदाता आय संरक्षण अभियान",
    category: "farmer",
    description: "Scheme to ensure Minimum Support Price (MSP) to farmers for their produce.",
    description_hi: "किसानों को उनकी उपज के लिए न्यूनतम समर्थन मूल्य (MSP) सुनिश्चित करने की योजना।",
    description_mr: "शेतकरींना त्यांच्या उत्पादनासाठी किमान समर्थन किंमत (MSP) सुनिश्चित करण्याची योजना।",
    benefits: "Assured MSP for crops, price stabilization, better income for farmers",
    benefits_hi: "फसलों के लिए आश्वस्त MSP, मूल्य स्थिरीकरण, किसानों के लिए बेहतर आय",
    benefits_mr: "पिकांसाठी आश्वासित MSP, किंमत स्थिरीकरण, शेतकरींसाठी चांगले उत्पन्न",
    eligibility: ["Farmers growing notified crops", "Must register with procurement agencies"],
    eligibility_hi: ["अधिसूचित फसलें उगाने वाले किसान", "खरीद एजेंसियों के साथ पंजीकरण करना होगा"],
    eligibility_mr: ["अधिसूचित पिके घेणारे शेतकरी", "खरेदी एजन्सींसोबत नोंदणी करावी लागेल"],
    documents: ["Land records", "Aadhaar card", "Bank account details", "Crop registration"],
    documents_hi: ["भूमि अभिलेख", "आधार कार्ड", "बैंक खाता विवरण", "फसल पंजीकरण"],
    documents_mr: ["जमीन रेकॉर्ड", "आधार कार्ड", "बँक खात्याची माहिती", "पीक नोंदणी"],
    applicationProcess: "Register with procurement agencies or through agriculture department",
    applicationProcess_hi: "खरीद एजेंसियों के साथ पंजीकरण करें या कृषि विभाग के माध्यम से",
    applicationProcess_mr: "खरेदी एजन्सींसोबत नोंदणी करा किंवा कृषी विभागाद्वारे",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 16,
    name: "Paramparagat Krishi Vikas Yojana (PKVY)",
    name_hi: "पारंपरिक कृषि विकास योजना",
    name_mr: "पारंपरिक कृषी विकास योजना",
    category: "farmer",
    description: "Promotes organic farming practices among farmers through cluster approach.",
    description_hi: "क्लस्टर दृष्टिकोण के माध्यम से किसानों के बीच जैविक खेती प्रथाओं को बढ़ावा देता है।",
    description_mr: "क्लस्टर दृष्टिकोनाद्वारे शेतकरींमध्ये जैविक शेती पद्धतींना प्रोत्साहन देते।",
    benefits: "Financial assistance for organic farming, certification support, market linkages",
    benefits_hi: "जैविक खेती के लिए वित्तीय सहायता, प्रमाणन सहायता, बाजार संबंध",
    benefits_mr: "जैविक शेतीसाठी आर्थिक सहायता, प्रमाणन आधार, बाजार दुवे",
    eligibility: ["Farmers interested in organic farming", "Formation of farmer groups/clusters"],
    eligibility_hi: ["जैविक खेती में रुचि रखने वाले किसान", "किसान समूहों/क्लस्टरों का गठन"],
    eligibility_mr: ["जैविक शेतीत रस असलेले शेतकरी", "शेतकरी गट/क्लस्टर्सची निर्मिती"],
    documents: ["Aadhaar card", "Land records", "Group formation certificate", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "समूह गठन प्रमाणपत्र", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "गट निर्मिती प्रमाणपत्र", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department or form farmer groups",
    applicationProcess_hi: "राज्य कृषि विभाग के माध्यम से आवेदन करें या किसान समूह बनाएं",
    applicationProcess_mr: "राज्य कृषी विभागाद्वारे अर्ज करा किंवा शेतकरी गट तयार करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 17,
    name: "National Food Security Mission (NFSM)",
    name_hi: "राष्ट्रीय खाद्य सुरक्षा मिशन",
    name_mr: "राष्ट्रीय खाद्य सुरक्षा मिशन",
    category: "farmer",
    description: "Mission to increase production of rice, wheat, pulses, and coarse cereals.",
    description_hi: "चावल, गेहूं, दालों और मोटे अनाज के उत्पादन में वृद्धि करने का मिशन।",
    description_mr: "तांदूळ, गहू, डाळी आणि खडकाळ धान्यांचे उत्पादन वाढवण्याचे मिशन।",
    benefits: "Subsidy on seeds, fertilizers, machinery, training programs, improved productivity",
    benefits_hi: "बीज, उर्वरक, मशीनरी पर सब्सिडी, प्रशिक्षण कार्यक्रम, बेहतर उत्पादकता",
    benefits_mr: "बियाणे, खते, यंत्रसामग्रीवर सब्सिडी, प्रशिक्षण कार्यक्रम, सुधारित उत्पादकता",
    eligibility: ["Farmers growing rice, wheat, pulses, or coarse cereals"],
    eligibility_hi: ["चावल, गेहूं, दाल या मोटे अनाज उगाने वाले किसान"],
    eligibility_mr: ["तांदूळ, गहू, डाळी किंवा खडकाळ धान्ये घेणारे शेतकरी"],
    documents: ["Aadhaar card", "Land records", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department",
    applicationProcess_hi: "राज्य कृषि विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 18,
    name: "Rashtriya Gokul Mission (RGM)",
    name_hi: "राष्ट्रीय गोकुल मिशन",
    name_mr: "राष्ट्रीय गोकुल मिशन",
    category: "farmer",
    description: "Mission for development and conservation of indigenous bovine breeds.",
    description_hi: "देशी बोवाइन नस्लों के विकास और संरक्षण के लिए मिशन।",
    description_mr: "देशी गोवंश नस्लींच्या विकास आणि संरक्षणासाठी मिशन।",
    benefits: "Breeding support, genetic improvement, financial assistance for cattle rearing",
    benefits_hi: "प्रजनन सहायता, आनुवंशिक सुधार, पशुपालन के लिए वित्तीय सहायता",
    benefits_mr: "प्रजनन आधार, आनुवंशिक सुधार, गुरांपालनासाठी आर्थिक सहायता",
    eligibility: ["Cattle farmers", "Dairy farmers", "Breeders"],
    eligibility_hi: ["पशुपालक", "डेयरी किसान", "प्रजनक"],
    eligibility_mr: ["पशुपालक", "दुग्ध व्यवसायी", "प्रजनक"],
    documents: ["Aadhaar card", "Cattle registration", "Bank account details"],
    documents_hi: ["आधार कार्ड", "पशु पंजीकरण", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "पशु नोंदणी", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state animal husbandry department",
    applicationProcess_hi: "राज्य पशुपालन विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य पशुपालन विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 19,
    name: "National Beekeeping and Honey Mission (NBHM)",
    name_hi: "राष्ट्रीय मधुमक्खी पालन और शहद मिशन",
    name_mr: "राष्ट्रीय मधमाशी पालन आणि मध मिशन",
    category: "farmer",
    description: "Promotes beekeeping for income generation and crop pollination.",
    description_hi: "आय सृजन और फसल परागण के लिए मधुमक्खी पालन को बढ़ावा देता है।",
    description_mr: "उत्पन्न निर्मिती आणि पीक परागणासाठी मधमाशी पालनास प्रोत्साहन देते।",
    benefits: "Financial assistance for beekeeping, training, equipment support, market linkages",
    benefits_hi: "मधुमक्खी पालन के लिए वित्तीय सहायता, प्रशिक्षण, उपकरण सहायता, बाजार संबंध",
    benefits_mr: "मधमाशी पालनासाठी आर्थिक सहायता, प्रशिक्षण, उपकरणे आधार, बाजार दुवे",
    eligibility: ["Farmers interested in beekeeping", "Age: 18 years and above"],
    eligibility_hi: ["मधुमक्खी पालन में रुचि रखने वाले किसान", "आयु: 18 वर्ष और उससे अधिक"],
    eligibility_mr: ["मधमाशी पालनात रस असलेले शेतकरी", "वय: 18 वर्ष आणि त्याहून अधिक"],
    documents: ["Aadhaar card", "Bank account details", "Training certificate (if available)"],
    documents_hi: ["आधार कार्ड", "बैंक खाता विवरण", "प्रशिक्षण प्रमाणपत्र (यदि उपलब्ध हो)"],
    documents_mr: ["आधार कार्ड", "बँक खात्याची माहिती", "प्रशिक्षण प्रमाणपत्र (उपलब्ध असल्यास)"],
    applicationProcess: "Apply through state agriculture department or KVKs",
    applicationProcess_hi: "राज्य कृषि विभाग या KVKs के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभाग किंवा KVKs द्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 20,
    name: "National Mission on Edible Oils (NMEO-OP)",
    name_hi: "खाद्य तेल पर राष्ट्रीय मिशन",
    name_mr: "खाद्य तेलावर राष्ट्रीय मिशन",
    category: "farmer",
    description: "Mission to increase production of edible oils and reduce import dependency.",
    description_hi: "खाद्य तेलों के उत्पादन में वृद्धि करने और आयात निर्भरता कम करने का मिशन।",
    description_mr: "खाद्य तेलांचे उत्पादन वाढवणे आणि आयात अवलंबन कमी करण्याचे मिशन।",
    benefits: "Subsidy on oilseed cultivation, improved seeds, technology support",
    benefits_hi: "तिलहन की खेती पर सब्सिडी, बेहतर बीज, प्रौद्योगिकी सहायता",
    benefits_mr: "तिलहन लागवडीवर सब्सिडी, सुधारित बियाणे, तंत्रज्ञान आधार",
    eligibility: ["Farmers growing oilseeds"],
    eligibility_hi: ["तिलहन उगाने वाले किसान"],
    eligibility_mr: ["तिलहन घेणारे शेतकरी"],
    documents: ["Aadhaar card", "Land records", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department",
    applicationProcess_hi: "राज्य कृषि विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 21,
    name: "National Mission on Natural Farming (NMNF)",
    name_hi: "प्राकृतिक खेती पर राष्ट्रीय मिशन",
    name_mr: "नैसर्गिक शेतीवर राष्ट्रीय मिशन",
    category: "farmer",
    description: "Promotes chemical-free natural farming practices.",
    description_hi: "रसायन-मुक्त प्राकृतिक खेती प्रथाओं को बढ़ावा देता है।",
    description_mr: "रासायनिक-मुक्त नैसर्गिक शेती पद्धतींना प्रोत्साहन देते।",
    benefits: "Training in natural farming, financial assistance, certification support",
    benefits_hi: "प्राकृतिक खेती में प्रशिक्षण, वित्तीय सहायता, प्रमाणन सहायता",
    benefits_mr: "नैसर्गिक शेतीत प्रशिक्षण, आर्थिक सहायता, प्रमाणन आधार",
    eligibility: ["Farmers interested in natural farming"],
    eligibility_hi: ["प्राकृतिक खेती में रुचि रखने वाले किसान"],
    eligibility_mr: ["नैसर्गिक शेतीत रस असलेले शेतकरी"],
    documents: ["Aadhaar card", "Land records", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state agriculture department",
    applicationProcess_hi: "राज्य कृषि विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य कृषी विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 22,
    name: "National Scheme of Welfare of Fishermen (NSWF)",
    name_hi: "मछुआरों के कल्याण की राष्ट्रीय योजना",
    name_mr: "मासेमारांच्या कल्याणाची राष्ट्रीय योजना",
    category: "farmer",
    description: "Provides financial assistance and welfare measures for fishermen.",
    description_hi: "मछुआरों के लिए वित्तीय सहायता और कल्याण उपाय प्रदान करता है।",
    description_mr: "मासेमारांसाठी आर्थिक सहायता आणि कल्याण उपाय प्रदान करते।",
    benefits: "Financial assistance, housing support, insurance coverage, safety equipment",
    benefits_hi: "वित्तीय सहायता, आवास सहायता, बीमा कवरेज, सुरक्षा उपकरण",
    benefits_mr: "आर्थिक सहायता, गृहनिर्माण आधार, विमा कव्हरेज, सुरक्षा उपकरणे",
    eligibility: ["Active fishermen", "Registered with fisheries department"],
    eligibility_hi: ["सक्रिय मछुआरे", "मत्स्य विभाग के साथ पंजीकृत"],
    eligibility_mr: ["सक्रिय मासेमार", "मत्स्य विभागासोबत नोंदणीकृत"],
    documents: ["Aadhaar card", "Fisherman ID card", "Bank account details"],
    documents_hi: ["आधार कार्ड", "मछुआरा आईडी कार्ड", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "मासेमार आयडी कार्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state fisheries department",
    applicationProcess_hi: "राज्य मत्स्य विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य मत्स्य विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  // Women-Centric Schemes
  {
    id: 23,
    name: "Mahila Kisan Sashaktikaran Pariyojana (MKSP)",
    name_hi: "महिला किसान सशक्तिकरण परियोजना",
    name_mr: "महिला किसान सशक्तीकरण परियोजना",
    category: "woman",
    description: "Aimed at improving the productivity and income of women farmers by promoting agriculture-based livelihood options.",
    description_hi: "कृषि-आधारित आजीविका विकल्पों को बढ़ावा देकर महिला किसानों की उत्पादकता और आय में सुधार करना।",
    description_mr: "कृषी-आधारित जीविका पर्यायांना प्रोत्साहन देऊन महिला शेतकरींच्या उत्पादकता आणि उत्पन्नात सुधारणा करणे।",
    benefits: "Technical training, financial support, sustainable agriculture practices, improved productivity",
    benefits_hi: "तकनीकी प्रशिक्षण, वित्तीय सहायता, स्थायी कृषि प्रथाएं, बेहतर उत्पादकता",
    benefits_mr: "तांत्रिक प्रशिक्षण, आर्थिक सहायता, शाश्वत कृषी पद्धती, सुधारित उत्पादकता",
    eligibility: ["Women farmers", "Age: 18 years and above", "Rural women"],
    eligibility_hi: ["महिला किसान", "आयु: 18 वर्ष और उससे अधिक", "ग्रामीण महिलाएं"],
    eligibility_mr: ["महिला शेतकरी", "वय: 18 वर्ष आणि त्याहून अधिक", "ग्रामीण महिला"],
    documents: ["Aadhaar card", "Land records (if applicable)", "Bank account details"],
    documents_hi: ["आधार कार्ड", "भूमि अभिलेख (यदि लागू हो)", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "जमीन रेकॉर्ड (लागू असल्यास)", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through state rural development department or NRLM",
    applicationProcess_hi: "राज्य ग्रामीण विकास विभाग या NRLM के माध्यम से आवेदन करें",
    applicationProcess_mr: "राज्य ग्रामीण विकास विभाग किंवा NRLM द्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 24,
    name: "Janani Suraksha Yojana (JSY)",
    name_hi: "जननी सुरक्षा योजना",
    name_mr: "जननी सुरक्षा योजना",
    category: "woman",
    description: "Safe motherhood intervention providing financial assistance to pregnant women for institutional delivery.",
    description_hi: "संस्थागत प्रसव के लिए गर्भवती महिलाओं को वित्तीय सहायता प्रदान करने वाला सुरक्षित मातृत्व हस्तक्षेप।",
    description_mr: "संस्थागत प्रसूतीसाठी गर्भवती महिलांना आर्थिक सहायता प्रदान करणारे सुरक्षित मातृत्व हस्तक्षेप।",
    benefits: "Cash assistance for institutional delivery, reduced maternal and infant mortality",
    benefits_hi: "संस्थागत प्रसव के लिए नकद सहायता, मातृ और शिशु मृत्यु दर में कमी",
    benefits_mr: "संस्थागत प्रसूतीसाठी रोख सहायता, मातृ आणि बाल मृत्यू दर कमी",
    eligibility: ["Pregnant women", "BPL families", "Age: 19 years and above"],
    eligibility_hi: ["गर्भवती महिलाएं", "BPL परिवार", "आयु: 19 वर्ष और उससे अधिक"],
    eligibility_mr: ["गर्भवती महिला", "BPL कुटुंब", "वय: 19 वर्ष आणि त्याहून अधिक"],
    documents: ["Aadhaar card", "BPL card", "Pregnancy certificate", "Bank account details"],
    documents_hi: ["आधार कार्ड", "BPL कार्ड", "गर्भावस्था प्रमाणपत्र", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "BPL कार्ड", "गर्भधारणेचे प्रमाणपत्र", "बँक खात्याची माहिती"],
    applicationProcess: "Register at nearest health center or Anganwadi",
    applicationProcess_hi: "निकटतम स्वास्थ्य केंद्र या आंगनवाड़ी में पंजीकरण करें",
    applicationProcess_mr: "जवळच्या आरोग्य केंद्र किंवा आंगणवाडीत नोंदणी करा",
    link: "#",
    minAge: 19,
    maxAge: null,
    incomeRange: ["below_1lakh", "1lakh_3lakh"],
    landHolding: null
  },
  {
    id: 25,
    name: "Beti Bachao Beti Padhao (BBBP)",
    name_hi: "बेटी बचाओ बेटी पढ़ाओ",
    name_mr: "बेटी बचाओ बेटी पढाओ",
    category: "woman",
    description: "Aimed at addressing the declining Child Sex Ratio and promoting the education of the girl child.",
    description_hi: "गिरते बाल लिंग अनुपात को संबोधित करने और बालिका शिक्षा को बढ़ावा देने के लिए।",
    description_mr: "घटत्या बाल लिंग गुणोत्तराला संबोधित करणे आणि बालिका शिक्षणास प्रोत्साहन देणे।",
    benefits: "Awareness programs, educational support, financial incentives for girl child education",
    benefits_hi: "जागरूकता कार्यक्रम, शैक्षणिक सहायता, बालिका शिक्षा के लिए वित्तीय प्रोत्साहन",
    benefits_mr: "जागरूकता कार्यक्रम, शैक्षणिक आधार, बालिका शिक्षणासाठी आर्थिक प्रोत्साहन",
    eligibility: ["Families with girl children", "All income levels"],
    eligibility_hi: ["बालिका वाले परिवार", "सभी आय स्तर"],
    eligibility_mr: ["बालिका असलेली कुटुंबे", "सर्व उत्पन्न स्तर"],
    documents: ["Birth certificate", "Aadhaar card", "School enrollment proof"],
    documents_hi: ["जन्म प्रमाणपत्र", "आधार कार्ड", "स्कूल नामांकन प्रमाणपत्र"],
    documents_mr: ["जन्म प्रमाणपत्र", "आधार कार्ड", "शाळा नोंदणी पुरावा"],
    applicationProcess: "Contact district administration or education department",
    applicationProcess_hi: "जिला प्रशासन या शिक्षा विभाग से संपर्क करें",
    applicationProcess_mr: "जिल्हा प्रशासन किंवा शिक्षा विभागाशी संपर्क साधा",
    link: "#",
    minAge: null,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 26,
    name: "One-Stop Centres (OSCs)",
    name_hi: "वन-स्टॉप सेंटर",
    name_mr: "वन-स्टॉप सेंटर",
    category: "woman",
    description: "Provides support services for women affected by violence, offering shelter, legal aid, and psychological counselling.",
    description_hi: "हिंसा से प्रभावित महिलाओं के लिए सहायता सेवाएं प्रदान करता है, आश्रय, कानूनी सहायता और मनोवैज्ञानिक परामर्श प्रदान करता है।",
    description_mr: "हिंसेपासून प्रभावित महिलांसाठी आधार सेवा प्रदान करते, आश्रय, कायदेशीर मदत आणि मानसिक सल्लागारी प्रदान करते।",
    benefits: "Shelter, legal aid, medical assistance, psychological counselling, police assistance",
    benefits_hi: "आश्रय, कानूनी सहायता, चिकित्सा सहायता, मनोवैज्ञानिक परामर्श, पुलिस सहायता",
    benefits_mr: "आश्रय, कायदेशीर मदत, वैद्यकीय मदत, मानसिक सल्लागारी, पोलीस मदत",
    eligibility: ["Women affected by violence", "All ages"],
    eligibility_hi: ["हिंसा से प्रभावित महिलाएं", "सभी आयु"],
    eligibility_mr: ["हिंसेपासून प्रभावित महिला", "सर्व वय"],
    documents: ["Aadhaar card", "Incident report (if available)"],
    documents_hi: ["आधार कार्ड", "घटना रिपोर्ट (यदि उपलब्ध हो)"],
    documents_mr: ["आधार कार्ड", "घटना अहवाल (उपलब्ध असल्यास)"],
    applicationProcess: "Contact nearest One-Stop Centre or call helpline",
    applicationProcess_hi: "निकटतम वन-स्टॉप सेंटर से संपर्क करें या हेल्पलाइन पर कॉल करें",
    applicationProcess_mr: "जवळच्या वन-स्टॉप सेंटरशी संपर्क साधा किंवा हेल्पलाइनवर कॉल करा",
    link: "#",
    minAge: null,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 27,
    name: "Prime Minister's Employment Generation Programme (PMEGP)",
    name_hi: "प्रधानमंत्री रोजगार सृजन कार्यक्रम",
    name_mr: "प्रधानमंत्री रोजगार निर्मिती कार्यक्रम",
    category: "woman",
    description: "Credit-linked subsidy program promoting self-employment and entrepreneurship, with special emphasis on women entrepreneurs.",
    description_hi: "स्वरोजगार और उद्यमिता को बढ़ावा देने वाला क्रेडिट-लिंक्ड सब्सिडी कार्यक्रम, महिला उद्यमियों पर विशेष जोर।",
    description_mr: "स्वरोजगार आणि उद्योजकतेला प्रोत्साहन देणारा क्रेडिट-लिंक्ड सब्सिडी कार्यक्रम, महिला उद्योजकांवर विशेष भर।",
    benefits: "Higher subsidy (25%) for women, loans up to ₹25 lakh, training support",
    benefits_hi: "महिलाओं के लिए अधिक सब्सिडी (25%), ₹25 लाख तक का ऋण, प्रशिक्षण सहायता",
    benefits_mr: "महिलांसाठी जास्त सब्सिडी (25%), ₹25 लाख पर्यंत कर्ज, प्रशिक्षण आधार",
    eligibility: ["Women entrepreneurs", "Age: 18 years and above", "For new micro-enterprises"],
    eligibility_hi: ["महिला उद्यमी", "आयु: 18 वर्ष और उससे अधिक", "नए सूक्ष्म उद्यमों के लिए"],
    eligibility_mr: ["महिला उद्योजक", "वय: 18 वर्ष आणि त्याहून अधिक", "नवीन सूक्ष्म उद्योगांसाठी"],
    documents: ["Aadhaar card", "Business plan", "Bank account details", "Educational certificates"],
    documents_hi: ["आधार कार्ड", "व्यवसाय योजना", "बैंक खाता विवरण", "शैक्षणिक प्रमाणपत्र"],
    documents_mr: ["आधार कार्ड", "व्यवसाय योजना", "बँक खात्याची माहिती", "शैक्षणिक प्रमाणपत्रे"],
    applicationProcess: "Apply through KVIC or state KVIB offices",
    applicationProcess_hi: "KVIC या राज्य KVIB कार्यालयों के माध्यम से आवेदन करें",
    applicationProcess_mr: "KVIC किंवा राज्य KVIB कार्यालयांद्वारे अर्ज करा",
    link: "https://www.kviconline.gov.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 28,
    name: "Pradhan Mantri Ujjwala Yojana (PMUY)",
    name_hi: "प्रधानमंत्री उज्ज्वला योजना",
    name_mr: "प्रधानमंत्री उज्ज्वला योजना",
    category: "woman",
    description: "Provides free LPG connections to women from Below Poverty Line (BPL) households to improve their health and safety.",
    description_hi: "गरीबी रेखा से नीचे (BPL) परिवारों की महिलाओं को उनके स्वास्थ्य और सुरक्षा में सुधार के लिए मुफ्त LPG कनेक्शन प्रदान करता है।",
    description_mr: "गरीबी रेषेखालील (BPL) कुटुंबांतील महिलांना त्यांचे आरोग्य आणि सुरक्षा सुधारण्यासाठी मोफत LPG कनेक्शन प्रदान करते।",
    benefits: "Free LPG connection, first refill subsidy, improved health and safety",
    benefits_hi: "मुफ्त LPG कनेक्शन, पहली रिफिल सब्सिडी, बेहतर स्वास्थ्य और सुरक्षा",
    benefits_mr: "मोफत LPG कनेक्शन, पहिली रिफिल सब्सिडी, सुधारित आरोग्य आणि सुरक्षा",
    eligibility: ["Women from BPL households", "Age: 18 years and above"],
    eligibility_hi: ["BPL परिवारों की महिलाएं", "आयु: 18 वर्ष और उससे अधिक"],
    eligibility_mr: ["BPL कुटुंबांतील महिला", "वय: 18 वर्ष आणि त्याहून अधिक"],
    documents: ["Aadhaar card", "BPL card", "Bank account details", "Proof of address"],
    documents_hi: ["आधार कार्ड", "BPL कार्ड", "बैंक खाता विवरण", "पता प्रमाण"],
    documents_mr: ["आधार कार्ड", "BPL कार्ड", "बँक खात्याची माहिती", "पत्ता पुरावा"],
    applicationProcess: "Apply at nearest LPG distributor or online through pmuy.gov.in",
    applicationProcess_hi: "निकटतम LPG वितरक पर या pmuy.gov.in के माध्यम से ऑनलाइन आवेदन करें",
    applicationProcess_mr: "जवळच्या LPG वितरकाकडे किंवा pmuy.gov.in द्वारे ऑनलाइन अर्ज करा",
    link: "https://www.pmuy.gov.in",
    minAge: 18,
    maxAge: null,
    incomeRange: ["below_1lakh"],
    landHolding: null
  },
  {
    id: 29,
    name: "Pradhan Mantri Awas Yojana - Gramin (PMAY-G)",
    name_hi: "प्रधानमंत्री आवास योजना - ग्रामीण",
    name_mr: "प्रधानमंत्री आवास योजना - ग्रामीण",
    category: "woman",
    description: "Provides affordable housing to rural poor, with mandatory allocation of houses to women beneficiaries.",
    description_hi: "ग्रामीण गरीबों को सस्ती आवास प्रदान करता है, महिला लाभार्थियों को घरों का अनिवार्य आवंटन।",
    description_mr: "ग्रामीण गरीबांना किफायती गृहनिर्माण प्रदान करते, महिला लाभार्थ्यांना घरांचे अनिवार्य वाटप।",
    benefits: "Financial assistance for pucca house construction, basic amenities, house in woman's name",
    benefits_hi: "पक्के घर निर्माण के लिए वित्तीय सहायता, बुनियादी सुविधाएं, महिला के नाम पर घर",
    benefits_mr: "पक्के घर बांधकामासाठी आर्थिक सहायता, मूलभूत सुविधा, महिलेच्या नावावर घर",
    eligibility: ["Rural poor families", "Women-headed households prioritized", "BPL families"],
    eligibility_hi: ["ग्रामीण गरीब परिवार", "महिला-प्रमुख परिवारों को प्राथमिकता", "BPL परिवार"],
    eligibility_mr: ["ग्रामीण गरीब कुटुंबे", "महिला-प्रमुख कुटुंबांना प्राधान्य", "BPL कुटुंबे"],
    documents: ["Aadhaar card", "BPL card", "Land ownership documents", "Bank account details"],
    documents_hi: ["आधार कार्ड", "BPL कार्ड", "भूमि स्वामित्व दस्तावेज", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "BPL कार्ड", "जमीन मालकीचे कागदपत्रे", "बँक खात्याची माहिती"],
    applicationProcess: "Apply through Gram Panchayat or state rural development department",
    applicationProcess_hi: "ग्राम पंचायत या राज्य ग्रामीण विकास विभाग के माध्यम से आवेदन करें",
    applicationProcess_mr: "ग्राम पंचायत किंवा राज्य ग्रामीण विकास विभागाद्वारे अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: ["below_1lakh", "1lakh_3lakh"],
    landHolding: null
  },
  {
    id: 30,
    name: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
    name_hi: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम",
    name_mr: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी कायदा",
    category: "woman",
    description: "Provides employment opportunities in rural areas, with at least one-third beneficiaries being women.",
    description_hi: "ग्रामीण क्षेत्रों में रोजगार के अवसर प्रदान करता है, कम से कम एक-तिहाई लाभार्थी महिलाएं होती हैं।",
    description_mr: "ग्रामीण भागात रोजगार संधी प्रदान करते, किमान एक-तृतीयांश लाभार्थी महिला असतात।",
    benefits: "Guaranteed 100 days of employment, equal wages for men and women, work near home",
    benefits_hi: "100 दिनों की गारंटीशुदा रोजगार, पुरुषों और महिलाओं के लिए समान मजदूरी, घर के पास काम",
    benefits_mr: "100 दिवसांची हमी रोजगार, पुरुष आणि महिलांसाठी समान मजुरी, घराजवळ काम",
    eligibility: ["Rural households", "Age: 18 years and above", "Willing to do unskilled manual work"],
    eligibility_hi: ["ग्रामीण परिवार", "आयु: 18 वर्ष और उससे अधिक", "अकुशल शारीरिक काम करने को तैयार"],
    eligibility_mr: ["ग्रामीण कुटुंबे", "वय: 18 वर्ष आणि त्याहून अधिक", "अकुशल हाताने काम करण्यास तयार"],
    documents: ["Aadhaar card", "Job card", "Bank account details"],
    documents_hi: ["आधार कार्ड", "नौकरी कार्ड", "बैंक खाता विवरण"],
    documents_mr: ["आधार कार्ड", "नोकरी कार्ड", "बँक खात्याची माहिती"],
    applicationProcess: "Apply at Gram Panchayat for job card",
    applicationProcess_hi: "नौकरी कार्ड के लिए ग्राम पंचायत में आवेदन करें",
    applicationProcess_mr: "नोकरी कार्डसाठी ग्राम पंचायतीत अर्ज करा",
    link: "#",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 31,
    name: "Women Entrepreneurship Platform (WEP)",
    name_hi: "महिला उद्यमिता प्लेटफॉर्म",
    name_mr: "महिला उद्योजकता प्लॅटफॉर्म",
    category: "woman",
    description: "NITI Aayog's platform building ecosystem for women entrepreneurs with access to financial support, mentoring, and networking.",
    description_hi: "वित्तीय सहायता, मेंटरिंग और नेटवर्किंग तक पहुंच के साथ महिला उद्यमियों के लिए NITI Aayog का प्लेटफॉर्म इकोसिस्टम।",
    description_mr: "आर्थिक आधार, मार्गदर्शन आणि नेटवर्किंग प्रवेशासह महिला उद्योजकांसाठी NITI Aayog चे प्लॅटफॉर्म इकोसिस्टम।",
    benefits: "Mentorship, funding opportunities, networking, business support services",
    benefits_hi: "मेंटरशिप, फंडिंग अवसर, नेटवर्किंग, व्यवसाय सहायता सेवाएं",
    benefits_mr: "मार्गदर्शन, निधी संधी, नेटवर्किंग, व्यवसाय आधार सेवा",
    eligibility: ["Women entrepreneurs", "Startups and existing businesses", "Age: 18 years and above"],
    eligibility_hi: ["महिला उद्यमी", "स्टार्टअप और मौजूदा व्यवसाय", "आयु: 18 वर्ष और उससे अधिक"],
    eligibility_mr: ["महिला उद्योजक", "स्टार्टअप आणि विद्यमान व्यवसाय", "वय: 18 वर्ष आणि त्याहून अधिक"],
    documents: ["Aadhaar card", "Business registration", "Business plan"],
    documents_hi: ["आधार कार्ड", "व्यवसाय पंजीकरण", "व्यवसाय योजना"],
    documents_mr: ["आधार कार्ड", "व्यवसाय नोंदणी", "व्यवसाय योजना"],
    applicationProcess: "Register online at wep.gov.in",
    applicationProcess_hi: "wep.gov.in पर ऑनलाइन पंजीकरण करें",
    applicationProcess_mr: "wep.gov.in वर ऑनलाइन नोंदणी करा",
    link: "https://wep.gov.in",
    minAge: 18,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  },
  {
    id: 32,
    name: "Integrated Child Development Services (ICDS)",
    name_hi: "समेकित बाल विकास सेवाएं",
    name_mr: "समेकित बाल विकास सेवा",
    category: "woman",
    description: "Provides health and nutrition support to children and mothers, improving maternal health and offering nutritional support.",
    description_hi: "बच्चों और माताओं को स्वास्थ्य और पोषण सहायता प्रदान करता है, मातृ स्वास्थ्य में सुधार करता है और पोषण सहायता प्रदान करता है।",
    description_mr: "मुले आणि आईंना आरोग्य आणि पोषण आधार प्रदान करते, मातृ आरोग्य सुधारते आणि पोषण आधार प्रदान करते।",
    benefits: "Nutritional support, health check-ups, early childhood education, maternal health services",
    benefits_hi: "पोषण सहायता, स्वास्थ्य जांच, प्रारंभिक बचपन शिक्षा, मातृ स्वास्थ्य सेवाएं",
    benefits_mr: "पोषण आधार, आरोग्य तपासणी, लहान मुलांचे शिक्षण, मातृ आरोग्य सेवा",
    eligibility: ["Pregnant women", "Lactating mothers", "Children below 6 years"],
    eligibility_hi: ["गर्भवती महिलाएं", "स्तनपान कराने वाली माताएं", "6 वर्ष से कम उम्र के बच्चे"],
    eligibility_mr: ["गर्भवती महिला", "स्तनपान करणाऱ्या आई", "6 वर्षांखालील मुले"],
    documents: ["Aadhaar card", "Birth certificate (for children)", "Pregnancy certificate"],
    documents_hi: ["आधार कार्ड", "जन्म प्रमाणपत्र (बच्चों के लिए)", "गर्भावस्था प्रमाणपत्र"],
    documents_mr: ["आधार कार्ड", "जन्म प्रमाणपत्र (मुलांसाठी)", "गर्भधारणेचे प्रमाणपत्र"],
    applicationProcess: "Register at nearest Anganwadi Centre",
    applicationProcess_hi: "निकटतम आंगनवाड़ी केंद्र में पंजीकरण करें",
    applicationProcess_mr: "जवळच्या आंगणवाडी केंद्रात नोंदणी करा",
    link: "#",
    minAge: null,
    maxAge: null,
    incomeRange: null,
    landHolding: null
  }
];

// Current language
let currentLang = localStorage.getItem("language") || "en";

// Scroll to form function
function scrollToForm() {
  showSection('find');
  setTimeout(() => {
    const formSection = document.getElementById("form-section");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  }, 100);
}

// Show/hide land holding field based on category
document.addEventListener("DOMContentLoaded", function() {
  const categorySelect = document.getElementById("category");
  const landHoldingGroup = document.getElementById("land-holding-group");
  
  if (categorySelect && landHoldingGroup) {
    categorySelect.addEventListener("change", function() {
      if (this.value === "farmer") {
        landHoldingGroup.style.display = "block";
        document.getElementById("landHolding").required = true;
      } else {
        landHoldingGroup.style.display = "none";
        document.getElementById("landHolding").required = false;
      }
    });

    // Form submission handler
    const form = document.getElementById("eligibility-form");
    if (form) {
      form.addEventListener("submit", function(e) {
        e.preventDefault();
        findEligibleSchemes();
      });
    }
  }
});

// Find eligible schemes based on user input
function findEligibleSchemes() {
  const category = document.getElementById("category").value;
  const state = document.getElementById("state").value;
  const age = parseInt(document.getElementById("age").value);
  const income = document.getElementById("income").value;
  const landHolding = document.getElementById("landHolding").value || null;

  // Filter schemes based on eligibility
  const eligibleSchemes = schemesData.filter(scheme => {
    // Category match
    if (scheme.category !== category) return false;

    // Age check
    if (scheme.minAge && age < scheme.minAge) return false;
    if (scheme.maxAge && age > scheme.maxAge) return false;

    // Income check
    if (scheme.incomeRange && scheme.incomeRange.length > 0) {
      if (!scheme.incomeRange.includes(income)) return false;
    }

    // Land holding check (only for farmers)
    if (category === "farmer" && scheme.landHolding) {
      if (!scheme.landHolding.includes(landHolding)) return false;
    }

    return true;
  });

  // Display results
  displayResults(eligibleSchemes);
}

// Display eligible schemes
function displayResults(schemes) {
  const resultsSection = document.getElementById("results-section");
  const resultsContainer = document.getElementById("results-container");
  
  // Update language
  currentLang = localStorage.getItem("language") || "en";
  
  // Load translations for results section
  fetch(`languages/${currentLang}.json`)
    .then(res => res.json())
    .then(translations => {
      resultsContainer.innerHTML = "";
      
      if (schemes.length === 0) {
        resultsContainer.innerHTML = `<p class="no-results">${translations.no_results || "No eligible schemes found. Please try different criteria."}</p>`;
      } else {
        schemes.forEach(scheme => {
          const schemeCard = document.createElement("div");
          schemeCard.className = "scheme-card";
          
          const nameKey = currentLang === "hi" ? "name_hi" : (currentLang === "mr" ? "name_mr" : "name");
          const descKey = currentLang === "hi" ? "description_hi" : (currentLang === "mr" ? "description_mr" : "description");
          const benefitsKey = currentLang === "hi" ? "benefits_hi" : (currentLang === "mr" ? "benefits_mr" : "benefits");
          
          schemeCard.innerHTML = `
            <h3>${scheme[nameKey]}</h3>
            <p class="scheme-description">${scheme[descKey]}</p>
            <div class="scheme-benefits">
              <strong>${translations.benefits || "Benefits"}:</strong> ${scheme[benefitsKey]}
            </div>
            <button class="view-details-btn" onclick="showSchemeDetails(${scheme.id})">
              ${translations.view_details || "View Details"}
            </button>
          `;
          
          resultsContainer.appendChild(schemeCard);
        });
      }
      
      resultsSection.style.display = "block";
      resultsSection.scrollIntoView({ behavior: "smooth" });
    });
}

// Show detailed scheme information
function showSchemeDetails(schemeId) {
  const scheme = schemesData.find(s => s.id === schemeId);
  if (!scheme) return;

  currentLang = localStorage.getItem("language") || "en";
  
  // Load translations
  fetch(`languages/${currentLang}.json`)
    .then(res => res.json())
    .then(translations => {
      const nameKey = currentLang === "hi" ? "name_hi" : (currentLang === "mr" ? "name_mr" : "name");
      const descKey = currentLang === "hi" ? "description_hi" : (currentLang === "mr" ? "description_mr" : "description");
      const benefitsKey = currentLang === "hi" ? "benefits_hi" : (currentLang === "mr" ? "benefits_mr" : "benefits");
      const eligKey = currentLang === "hi" ? "eligibility_hi" : (currentLang === "mr" ? "eligibility_mr" : "eligibility");
      const docKey = currentLang === "hi" ? "documents_hi" : (currentLang === "mr" ? "documents_mr" : "documents");
      const appKey = currentLang === "hi" ? "applicationProcess_hi" : (currentLang === "mr" ? "applicationProcess_mr" : "applicationProcess");
      
      // Create modal
      const modal = document.createElement("div");
      modal.className = "scheme-modal";
      modal.innerHTML = `
        <div class="modal-content">
          <span class="close-modal" onclick="closeSchemeModal()">&times;</span>
          <h2>${scheme[nameKey]}</h2>
          <div class="modal-section">
            <h3>${translations.description || "Description"}</h3>
            <p>${scheme[descKey]}</p>
          </div>
          <div class="modal-section">
            <h3>${translations.benefits || "Benefits"}</h3>
            <p>${scheme[benefitsKey]}</p>
          </div>
          <div class="modal-section">
            <h3>${translations.eligibility || "Eligibility Criteria"}</h3>
            <ul>
              ${scheme[eligKey].map(item => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="modal-section">
            <h3>${translations.required_documents || "Required Documents"}</h3>
            <ul>
              ${scheme[docKey].map(item => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="modal-section">
            <h3>${translations.application_process || "Application Process"}</h3>
            <p>${scheme[appKey]}</p>
          </div>
          <div class="modal-actions">
            <a href="${scheme.link && scheme.link !== "#" ? scheme.link : "https://www.india.gov.in/"}" 
               target="_blank" 
               class="apply-now-btn"
               onclick="closeSchemeModal();">
              ${translations.apply_now || "Apply Now"} →
            </a>
          </div>
        </div>
      `;
      
      document.body.appendChild(modal);
      modal.style.display = "flex";
    });
}

// Close modal
function closeSchemeModal() {
  const modal = document.querySelector(".scheme-modal");
  if (modal) {
    modal.remove();
  }
}

// Close modal on outside click
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("scheme-modal")) {
    closeSchemeModal();
  }
});

// Navigation functionality
function showSection(sectionId) {
  // Hide all sections
  const allSections = document.querySelectorAll('.section-content');
  allSections.forEach(section => {
    section.style.display = 'none';
  });

  // Show selected section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.style.display = 'block';
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === sectionId) {
        link.classList.add('active');
      }
    });

    // If schemes section, load all schemes
    if (sectionId === 'schemes') {
      displayAllSchemes();
    }
    
    // If stats section, load statistics
    if (sectionId === 'stats') {
      displayStats();
    }
  }
}

// Display scheme statistics
function displayStats() {
  // Count schemes for women (age 1-90)
  const womenSchemes = schemesData.filter(scheme => {
    if (scheme.category !== 'woman') return false;
    const minAge = scheme.minAge || 1;
    const maxAge = scheme.maxAge || 90;
    // Check if scheme covers ages 1-90
    return minAge <= 90 && (maxAge === null || maxAge >= 1);
  });
  
  // Count schemes for farmers (all ages)
  const farmerSchemes = schemesData.filter(scheme => scheme.category === 'farmer');
  
  // Total schemes
  const totalSchemes = schemesData.length;
  
  // Update counts with animation
  animateCount('women-schemes-count', womenSchemes.length);
  animateCount('farmer-schemes-count', farmerSchemes.length);
  animateCount('total-schemes-count', totalSchemes);
}

// Animate number counting
function animateCount(elementId, targetCount) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  let currentCount = 0;
  const increment = targetCount / 30;
  const timer = setInterval(() => {
    currentCount += increment;
    if (currentCount >= targetCount) {
      element.textContent = targetCount;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(currentCount);
    }
  }, 30);
}

// Filter schemes based on sidebar filters
function filterSchemes() {
  const category = document.getElementById('filter-category')?.value || '';
  const state = document.getElementById('filter-state')?.value || '';
  const ageRange = document.getElementById('filter-age')?.value || '';
  const income = document.getElementById('filter-income')?.value || '';
  const landHolding = document.getElementById('filter-land')?.value || '';
  
  // Show/hide land holding filter based on category
  const landGroup = document.getElementById('filter-land-group');
  if (landGroup) {
    if (category === 'farmer') {
      landGroup.style.display = 'block';
    } else {
      landGroup.style.display = 'none';
    }
  }
  
  // Filter schemes
  let filteredSchemes = schemesData.filter(scheme => {
    // Category filter
    if (category && scheme.category !== category) return false;
    
    // State filter (if scheme has state property)
    if (state && scheme.states && scheme.states.length > 0) {
      if (!scheme.states.includes(state) && !scheme.states.includes('all')) return false;
    }
    
    // Age range filter
    if (ageRange) {
      let minAge = scheme.minAge || 0;
      let maxAge = scheme.maxAge || 100;
      
      if (ageRange === '18-30') {
        if (minAge > 30 || maxAge < 18) return false;
      } else if (ageRange === '31-45') {
        if (minAge > 45 || maxAge < 31) return false;
      } else if (ageRange === '46-60') {
        if (minAge > 60 || maxAge < 46) return false;
      } else if (ageRange === '60+') {
        if (minAge > 100 || maxAge < 60) return false;
      }
    }
    
    // Income filter
    if (income && scheme.incomeRange && scheme.incomeRange.length > 0) {
      if (!scheme.incomeRange.includes(income)) return false;
    }
    
    // Land holding filter
    if (landHolding && scheme.landHolding && scheme.landHolding.length > 0) {
      if (!scheme.landHolding.includes(landHolding)) return false;
    }
    
    return true;
  });
  
  // Display filtered schemes
  displayFilteredSchemes(filteredSchemes);
  
  // Update count
  const countElement = document.getElementById('filtered-count');
  if (countElement) {
    countElement.textContent = filteredSchemes.length;
  }
}

// Display filtered schemes
function displayFilteredSchemes(schemes) {
  const schemesContainer = document.getElementById('all-schemes-container');
  if (!schemesContainer) return;

  currentLang = localStorage.getItem("language") || "en";
  
  fetch(`languages/${currentLang}.json`)
    .then(res => res.json())
    .then(translations => {
      schemesContainer.innerHTML = "";
      
      if (schemes.length === 0) {
        schemesContainer.innerHTML = `<p style="text-align: center; padding: 40px; color: var(--text-muted); font-size: 18px;">${translations.no_results || "No schemes found matching your filters."}</p>`;
        return;
      }
      
      schemes.forEach(scheme => {
        const schemeCard = document.createElement("div");
        schemeCard.className = "scheme-card";
        
        const nameKey = currentLang === "hi" ? "name_hi" : (currentLang === "mr" ? "name_mr" : "name");
        const descKey = currentLang === "hi" ? "description_hi" : (currentLang === "mr" ? "description_mr" : "description");
        const benefitsKey = currentLang === "hi" ? "benefits_hi" : (currentLang === "mr" ? "benefits_mr" : "benefits");
        
        schemeCard.innerHTML = `
          <h3>${scheme[nameKey]}</h3>
          <p class="scheme-description">${scheme[descKey]}</p>
          <div class="scheme-benefits">
            <strong>${translations.benefits || "Benefits"}:</strong> ${scheme[benefitsKey]}
          </div>
          <button class="view-details-btn" onclick="showSchemeDetails(${scheme.id})">
            ${translations.view_details || "View Details"}
          </button>
        `;
        
        schemesContainer.appendChild(schemeCard);
      });
    });
}

// Clear all filters
function clearFilters() {
  document.getElementById('filter-category').value = '';
  document.getElementById('filter-state').value = '';
  document.getElementById('filter-age').value = '';
  document.getElementById('filter-income').value = '';
  document.getElementById('filter-land').value = '';
  document.getElementById('filter-land-group').style.display = 'none';
  filterSchemes();
}

// Display all schemes in Schemes section
function displayAllSchemes() {
  // Reset filters and display all schemes
  if (document.getElementById('filter-category')) {
    clearFilters();
  } else {
    // If filters don't exist yet, just display all
    displayFilteredSchemes(schemesData);
    const countElement = document.getElementById('filtered-count');
    if (countElement) {
      countElement.textContent = schemesData.length;
    }
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function() {
  // Show home section by default
  const homeSection = document.getElementById('home');
  if (homeSection) {
    showSection('home');
  }
});
/* =====================
   DARK / LIGHT MODE
===================== */
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}

(function () {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
})();