import { Language } from './types';

export const translations = {
  en: {
    appTitle: "KrishiBuddy",
    appSubtitle: "AI Crop Doctor",
    navHome: "Home",
    navDetector: "Detector",
    navHistory: "History",
    navSupport: "Support",
    heroTitle: "Identify Crop Diseases in",
    heroTitleHighlight: "Seconds",
    heroDescription: "Upload a photo of your crop or leaf. Our advanced AI diagnosis tool detects diseases, pests, and nutrient deficiencies instantly.",
    featureCapture: "Easy Capture",
    featureInstant: "Instant Results",
    featureExpert: "Expert Solutions",
    uploadClick: "Click to upload or drag & drop",
    uploadSupport: "Supports JPEG, PNG, WEBP. Best results with clear, close-up shots of leaves.",
    analyzing: "Analyzing Crop Health...",
    errorTitle: "Analysis Error",
    resultHealthy: "Healthy Crop",
    resultConfidence: "Confidence",
    resultOverview: "Overview",
    resultSymptoms: "Symptoms Detected",
    resultTreatments: "Recommended Treatments",
    resultUnknownTitle: "Could Not Identify Plant",
    footerCopyright: "© 2024 KrishiBuddy. AI-Powered Agriculture Assistant.",
    footerDisclaimer: "Disclaimer: This tool uses AI for diagnosis. Always consult with a local agricultural expert for critical decisions.",
    
    // Home Section
    howItWorksTitle: "How It Works",
    step1Title: "Take a Photo",
    step1Desc: "Capture a clear close-up photo of the affected leaf or plant.",
    step2Title: "Upload Image",
    step2Desc: "Upload the image to KrishiBuddy for instant analysis.",
    step3Title: "Get Diagnosis",
    step3Desc: "Receive detailed diagnosis and treatment recommendations.",
    startDetection: "Start Detection Now",
    
    // History Section
    historyTitle: "Diagnosis History",
    historyEmpty: "No history found. Start by scanning a crop!",
    viewDetails: "View Details",
    delete: "Delete",
    date: "Date"
  },
  hi: {
    appTitle: "कृषि बडी",
    appSubtitle: "एआई फसल डॉक्टर",
    navHome: "होम",
    navDetector: "फसल जांच",
    navHistory: "इतिहास",
    navSupport: "सहायता",
    heroTitle: "फसल रोगों की पहचान करें",
    heroTitleHighlight: "सेकंड में",
    heroDescription: "अपनी फसल या पत्ती की फोटो अपलोड करें। हमारा उन्नत एआई टूल तुरंत रोगों, कीटों और पोषक तत्वों की कमी का पता लगाता है।",
    featureCapture: "आसान फोटो",
    featureInstant: "तुरंत परिणाम",
    featureExpert: "विशेषज्ञ उपाय",
    uploadClick: "अपलोड करने के लिए क्लिक करें",
    uploadSupport: "JPEG, PNG, WEBP का समर्थन करता है। पत्तियों की साफ, करीबी तस्वीरों के साथ सर्वोत्तम परिणाम।",
    analyzing: "फसल स्वास्थ्य की जांच हो रही है...",
    errorTitle: "विश्लेषण त्रुटि",
    resultHealthy: "स्वस्थ फसल",
    resultConfidence: "सटीकता",
    resultOverview: "विवरण",
    resultSymptoms: "लक्षण",
    resultTreatments: "सुझाए गए उपचार",
    resultUnknownTitle: "पौधे की पहचान नहीं हो सकी",
    footerCopyright: "© 2024 कृषि बडी। एआई-संचालित कृषि सहायक।",
    footerDisclaimer: "अस्वीकरण: यह उपकरण निदान के लिए एआई का उपयोग करता है। महत्वपूर्ण निर्णयों के लिए हमेशा स्थानीय कृषि विशेषज्ञ से सलाह लें।",

    // Home Section
    howItWorksTitle: "यह कैसे काम करता है",
    step1Title: "फोटो लें",
    step1Desc: "प्रभावित पत्ती या पौधे की स्पष्ट फोटो लें।",
    step2Title: "फोटो अपलोड करें",
    step2Desc: "त्वरित विश्लेषण के लिए छवि को कृषि बडी पर अपलोड करें।",
    step3Title: "निदान प्राप्त करें",
    step3Desc: "विस्तृत निदान और उपचार के सुझाव प्राप्त करें।",
    startDetection: "जांच अभी शुरू करें",

    // History Section
    historyTitle: "निदान इतिहास",
    historyEmpty: "कोई इतिहास नहीं मिला। फसल की जांच करके शुरुआत करें!",
    viewDetails: "विवरण देखें",
    delete: "हटाएं",
    date: "दिनांक"
  }
};

export const getTranslation = (lang: Language) => translations[lang];