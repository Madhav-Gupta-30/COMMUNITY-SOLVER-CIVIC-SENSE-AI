export type Language = 'en' | 'hi' | 'mr';

export interface TranslationDictionary {
  [key: string]: {
    en: string;
    hi: string;
    mr: string;
  };
}

export const TRANSLATIONS: TranslationDictionary = {
  // Navigation & General
  'appName': {
    en: 'Community Hero',
    hi: 'कम्युनिटी हीरो',
    mr: 'कम्युनिटी हिरो'
  },
  'tagline': {
    en: 'Report. Verify. Track. Resolve.',
    hi: 'रिपोर्ट। सत्यापित करें। ट्रैक करें। समाधान करें।',
    mr: 'रिपोर्ट करा. सत्यापित करा. मागोवा घ्या. सोडवा.'
  },
  'dashboard': {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    mr: 'डॅशबोर्ड'
  },
  'addComplaint': {
    en: 'Add Complaint',
    hi: 'शिकायत जोड़ें',
    mr: 'तक्रार जोडा'
  },
  'myComplaints': {
    en: 'My Complaints',
    hi: 'मेरी शिकायतें',
    mr: 'माझ्या तक्रारी'
  },
  'communityVerification': {
    en: 'Community Verification',
    hi: 'सामुदायिक सत्यापन',
    mr: 'सामुदायिक पडताळणी'
  },
  'mapView': {
    en: 'Map View',
    hi: 'नक्शा दृश्य',
    mr: 'नकाशा दृश्य'
  },
  'credits': {
    en: 'Credits',
    hi: 'क्रेडिट्स',
    mr: 'क्रेडिट्स'
  },
  'rewards': {
    en: 'Rewards',
    hi: 'पुरस्कार',
    mr: 'बक्षिसे'
  },
  'profile': {
    en: 'Profile',
    hi: 'प्रोफ़ाइल',
    mr: 'प्रोफाईल'
  },
  'login': {
    en: 'Login',
    hi: 'लॉगिन',
    mr: 'लॉगिन'
  },
  'logout': {
    en: 'Logout',
    hi: 'लॉगआउट',
    mr: 'लॉगआउट'
  },
  'submit': {
    en: 'Submit',
    hi: 'जमा करें',
    mr: 'सादर करा'
  },
  'status': {
    en: 'Status',
    hi: 'स्थिति',
    mr: 'स्थिती'
  },
  'pending': {
    en: 'Pending',
    hi: 'लंबित',
    mr: 'प्रलंबित'
  },
  'resolved': {
    en: 'Resolved',
    hi: 'समाधान हो गया',
    mr: 'निवारण झाले'
  },
  'trustScore': {
    en: 'Trust Score',
    hi: 'विश्वास स्कोर',
    mr: 'विश्वासार्हता गुण'
  },
  'creditPoints': {
    en: 'Credit Points',
    hi: 'क्रेडिट अंक',
    mr: 'क्रेडिट पॉईंट्स'
  },
  'adminDashboard': {
    en: 'Admin Dashboard',
    hi: 'एडमिन डैशबोर्ड',
    mr: 'ॲडमिन डॅशबोर्ड'
  },
  'departmentDashboard': {
    en: 'Department Dashboard',
    hi: 'विभाग डैशबोर्ड',
    mr: 'विभाग डॅशबोर्ड'
  },
  'categorizeComplaint': {
    en: 'Categorize Complaint',
    hi: 'शिकायत वर्गीकृत करें',
    mr: 'तक्रारीचे वर्गीकरण'
  },
  'assignDepartment': {
    en: 'Assign Department',
    hi: 'विभाग सौंपें',
    mr: 'विभाग नियुक्त करा'
  },
  'uploadImage': {
    en: 'Upload Image',
    hi: 'छवि अपलोड करें',
    mr: 'प्रतिमा अपलोड करा'
  },
  'uploadVideo': {
    en: 'Upload Video',
    hi: 'वीडियो अपलोड करें',
    mr: 'व्हिडिओ अपलोड करा'
  },
  'useCurrentLocation': {
    en: 'Use Current Location',
    hi: 'वर्तमान स्थान का उपयोग करें',
    mr: 'सध्याचे स्थान वापरा'
  },
  'complaintDescription': {
    en: 'Complaint Description',
    hi: 'शिकायत का विवरण',
    mr: 'तक्रारीचे वर्णन'
  },
  'landingHeroTitle': {
    en: 'Empower Your Community, Solve Local Issues',
    hi: 'अपने समुदाय को सशक्त बनाएं, स्थानीय समस्याओं का समाधान करें',
    mr: 'तुमच्या समुदायाला सक्षम करा, स्थानिक समस्या सोडवा'
  },
  'landingHeroSub': {
    en: 'A hyperlocal civic-tech platform for transparent, accountable, and rewarding issue reporting and verification.',
    hi: 'पारदर्शी, जवाबदेह और पुरस्कृत शिकायत रिपोर्टिंग और सत्यापन के लिए एक स्थानीय नागरिक-तकनीकी मंच।',
    mr: 'पारदर्शक, उत्तरदायी आणि फायदेशीर तक्रार नोंदणी आणि पडताळणीसाठी एक हायपरलोकल नागरी-तंत्रज्ञान प्लॅटफॉर्म.'
  },

  // Sentence-level and Direct English Phrase Mapping (lowercase keys for case-insensitive lookup)
  'my registered complaints': {
    en: 'My Registered Complaints',
    hi: 'मेरी पंजीकृत शिकायतें',
    mr: 'माझ्या नोंदणीकृत तक्रारी'
  },
  'track real-time workflow statuses, administrative comments, and resolution timelines for your tickets.': {
    en: 'Track real-time workflow statuses, administrative comments, and resolution timelines for your tickets.',
    hi: 'अपने टिकटों के लिए वास्तविक समय वर्कफ़्लो स्थिति, प्रशासनिक टिप्पणियों और समाधान समयसीमा को ट्रैक करें।',
    mr: 'तुमच्या तिकिटांसाठी रिअल-टाइम वर्कफ्लो स्थिती, प्रशासकीय टिप्पण्या आणि निवारण कालमर्यादा मागोवा घ्या.'
  },
  'file new issue': {
    en: 'File New Issue',
    hi: 'नई समस्या दर्ज करें',
    mr: 'नवीन समस्या नोंदवा'
  },
  'no registered complaints': {
    en: 'No Registered complaints',
    hi: 'कोई पंजीकृत शिकायत नहीं',
    mr: 'कोणतीही नोंदणीकृत तक्रार नाही'
  },
  'you have not submitted any hyperlocal civic issues yet. report deep potholes, leaking valves, dark spots, or illegal garbage piles to make your street safer and earn reward points!': {
    en: 'You have not submitted any hyperlocal civic issues yet. Report deep potholes, leaking valves, dark spots, or illegal garbage piles to make your street safer and earn reward points!',
    hi: 'आपने अभी तक कोई स्थानीय नागरिक समस्या नहीं भेजी है। अपनी सड़क को सुरक्षित बनाने और इनाम अंक अर्जित करने के लिए गहरे गड्ढों, लीक होने वाले वाल्वों, अंधेरे स्थानों या अवैध कचरे के ढेरों की रिपोर्ट करें!',
    mr: 'तुम्ही अद्याप कोणतीही स्थानिक नागरी समस्या सादर केलेली नाही. तुमचा रस्ता सुरक्षित करण्यासाठी आणि बक्षीस गुण मिळवण्यासाठी खोल खड्डे, गळणारे व्हॉल्व्ह, अंधारे स्पॉट्स किंवा बेकायदेशीर कचऱ्याच्या ढिगाऱ्यांची तक्रार करा!'
  },
  'report your first problem': {
    en: 'Report Your First Problem',
    hi: 'अपनी पहली समस्या की रिपोर्ट करें',
    mr: 'तुमच्या पहिल्या समस्येची नोंद करा'
  },
  'community verification portal': {
    en: 'Community Verification Portal',
    hi: 'सामुदायिक सत्यापन पोर्टल',
    mr: 'सामुदायिक पडताळणी पोर्टल'
  },
  'audit reported issues in your neighborhood. help the municipality triage duplicate, outdated, or malicious submissions.': {
    en: 'Audit reported issues in your neighborhood. Help the municipality triage duplicate, outdated, or malicious submissions.',
    hi: 'अपने पड़ोस में रिपोर्ट की गई समस्याओं का ऑडिट करें। डुप्लिकेट, पुरानी या दुर्भावनापूर्ण सबमिशन को छांटने में नगरपालिका की मदद करें।',
    mr: 'तुमच्या शेजारच्या नोंदवलेल्या समस्यांचे ऑडिट करा. डुप्लिकेट, जुने किंवा दुर्भावनायुक्त सबमिशन वर्गीकरण करण्यात नगरपालिकेला मदत करा.'
  },
  'verification guidelines & rewards': {
    en: 'Verification Guidelines & Rewards',
    hi: 'सत्यापन दिशानिर्देश और पुरस्कार',
    mr: 'पडताळणी मार्गदर्शक तत्त्वे आणि बक्षिसे'
  },
  'review the attached image proof, coordinates, and description carefully.': {
    en: 'Review the attached image proof, coordinates, and description carefully.',
    hi: 'संलग्न छवि प्रमाण, निर्देशांक और विवरण की सावधानीपूर्वक समीक्षा करें।',
    mr: 'सोबत जोडलेला फोटो पुरावा, समन्वय आणि वर्णन काळजीपूर्वक तपासा.'
  },
  'vote "genuine" if you are familiar with the area and know the issue exists.': {
    en: 'Vote "Genuine" if you are familiar with the area and know the issue exists.',
    hi: 'यदि आप क्षेत्र से परिचित हैं और जानते हैं कि समस्या मौजूद है तो "असली" वोट करें।',
    mr: 'जर तुम्ही परिसराशी परिचित असाल आणि समस्या अस्तित्वात आहे हे माहीत असल्यास "खरे" मत द्या.'
  },
  'vote "fake / duplicate" if the report is spam, already resolved, or false.': {
    en: 'Vote "Fake / Duplicate" if the report is spam, already resolved, or false.',
    hi: 'यदि रिपोर्ट स्पैम है, पहले से हल हो चुकी है, या गलत है तो "फर्जी / डुप्लिकेट" वोट करें।',
    mr: 'तक्रार स्पॅम, आधीच निवारण झालेली किंवा खोटी असल्यास "बनावट / डुप्लिकेट" मत द्या.'
  },
  'rewards: earn +5 credits and +2 trust score points for every helpful peer verification!': {
    en: 'Rewards: Earn +5 credits and +2 trust score points for every helpful peer verification!',
    hi: 'पुरस्कार: प्रत्येक सहायक सहकर्मी सत्यापन के लिए +5 क्रेडिट और +2 विश्वास स्कोर अंक अर्जित करें!',
    mr: 'बक्षिसे: प्रत्येक उपयुक्त पडताळणीसाठी +५ क्रेडिट आणि +२ विश्वासार्हता गुण मिळवा!'
  },
  'all caught up!': {
    en: 'All Caught Up!',
    hi: 'सब ठीक है!',
    mr: 'सर्व काही अद्ययावत आहे!'
  },
  'there are currently no community complaints awaiting verification. check back later when neighbors submit new civic issues!': {
    en: 'There are currently no community complaints awaiting verification. Check back later when neighbors submit new civic issues!',
    hi: 'वर्तमान में सत्यापन की प्रतीक्षा में कोई सामुदायिक शिकायत नहीं है। जब पड़ोसी नई नागरिक समस्याएं जमा करें तो बाद में फिर से जांचें!',
    mr: 'सध्या पडताळणी प्रलंबित असलेली कोणतीही सामुदायिक तक्रार नाही. शेजाऱ्यांनी नवीन नागरी समस्या सादर केल्यावर नंतर पुन्हा तपासा!'
  },
  'active contributor': {
    en: 'Active Contributor',
    hi: 'सक्रिय योगदानकर्ता',
    mr: 'सक्रिय योगदानकर्ता'
  },
  'welcome back,': {
    en: 'Welcome back,',
    hi: 'आपका स्वागत है,',
    mr: 'तुमचे स्वागत आहे,'
  },
  'welcome back, admin!': {
    en: 'Welcome back, Admin!',
    hi: 'आपका स्वागत है, एडमिन!',
    mr: 'तुमचे स्वागत आहे, ॲडमिन!'
  },
  'you are helping make our city safer, cleaner, and more efficient. thank you for reporting!': {
    en: 'You are helping make our city safer, cleaner, and more efficient. Thank you for reporting!',
    hi: 'आप हमारे शहर को सुरक्षित, स्वच्छ और अधिक कुशल बनाने में मदद कर रहे हैं। रिपोर्ट करने के लिए धन्यवाद!',
    mr: 'तुम्ही आमचे शहर अधिक सुरक्षित, स्वच्छ आणि कार्यक्षम बनवण्यास मदत करत आहात. नोंदणी केल्याबद्दल धन्यवाद!'
  },
  'total submitted': {
    en: 'Total Submitted',
    hi: 'कुल जमा',
    mr: 'एकूण सादर'
  },
  'all your reports': {
    en: 'All your reports',
    hi: 'आपकी सभी रिपोर्टें',
    mr: 'तुमच्या सर्व तक्रारी'
  },
  'fixed by city crews': {
    en: 'Fixed by city crews',
    hi: 'नगर निगम द्वारा ठीक किया गया',
    mr: 'महानगरपालिकेकडून दुरुस्त करण्यात आले'
  },
  'active pending': {
    en: 'Active Pending',
    hi: 'सक्रिय लंबित',
    mr: 'सक्रिय प्रलंबित'
  },
  'in review or repair': {
    en: 'In review or repair',
    hi: 'समीक्षा या मरम्मत में',
    mr: 'पुनरावलोकन किंवा दुरुस्तीमध्ये'
  },
  'fake / rejected': {
    en: 'Fake / Rejected',
    hi: 'फर्जी / खारिज',
    mr: 'बनावट / नाकारलेले'
  },
  'spam penalties': {
    en: 'Spam penalties',
    hi: 'स्पैम दंड',
    mr: 'स्पॅम दंड'
  },
  'your reputation rating': {
    en: 'Your Reputation Rating',
    hi: 'आपकी प्रतिष्ठा रेटिंग',
    mr: 'तुमची प्रतिष्ठा रेटिंग'
  },
  'leaderboard': {
    en: 'Leaderboard',
    hi: 'लीडरबोर्ड',
    mr: 'लीडरबोर्ड'
  },
  'community leaderboard': {
    en: 'Community Leaderboard',
    hi: 'सामुदायिक लीडरबोर्ड',
    mr: 'सामुदायिक लीडरबोर्ड'
  },
  'recent complaints near you': {
    en: 'Recent Complaints Near You',
    hi: 'आपके आस-पास की हालिया शिकायतें',
    mr: 'तुमच्या जवळील अलीकडील तक्रारी'
  },
  'track nearby neighborhood issues or vote to authenticate their reports.': {
    en: 'Track nearby neighborhood issues or vote to authenticate their reports.',
    hi: 'आस-पास की समस्याओं को ट्रैक करें या उनकी रिपोर्ट को सत्यापित करने के लिए वोट करें।',
    mr: 'जवळील समस्यांचा मागोवा घ्या किंवा त्यांच्या तक्रारी सत्यापित करण्यासाठी मतदान करा.'
  },
  'see detailed maps': {
    en: 'See Detailed Maps',
    hi: 'विस्तृत नक्शा देखें',
    mr: 'सविस्तर नकाशा पहा'
  },
  'analytics': {
    en: 'Analytics',
    hi: 'एनालिटिक्स',
    mr: 'एनालिटिक्स'
  },
  'complaint management': {
    en: 'Complaint Management',
    hi: 'शिकायत प्रबंधन',
    mr: 'तक्रार व्यवस्थापन'
  },
  'categorize & assign': {
    en: 'Categorize & Assign',
    hi: 'वर्गीकृत करें और सौंपें',
    mr: 'वर्गीकृत करा आणि नियुक्त करा'
  },
  'user directory': {
    en: 'User Directory',
    hi: 'उपयोगकर्ता निर्देशिका',
    mr: 'वापरकर्ता निर्देशिका'
  },
  'system analytics': {
    en: 'System Analytics',
    hi: 'सिस्टम एनालिटिक्स',
    mr: 'सिस्टम एनालिटिक्स'
  },
  'municipal admin': {
    en: 'Municipal Admin',
    hi: 'नगरपालिका एडमिन',
    mr: 'नगरपालिका ॲडमिन'
  },
  'action department officer': {
    en: 'Action Department Officer',
    hi: 'कार्यवाही विभाग अधिकारी',
    mr: 'कारवाई विभाग अधिकारी'
  },
  'citizen / user': {
    en: 'Citizen / User',
    hi: 'नागरिक / उपयोगकर्ता',
    mr: 'नागरिक / वापरकर्ता'
  },
  'demo credentials': {
    en: 'Demo Credentials',
    hi: 'डेमो क्रेडेंशियल',
    mr: 'डेमो क्रेडेंशियल्स'
  },
  'logging in...': {
    en: 'Logging In...',
    hi: 'लॉगिन किया जा रहा है...',
    mr: 'लॉगिन करत आहे...'
  },
  'sign in to workspace': {
    en: 'Sign In to Workspace',
    hi: 'कार्यक्षेत्र में साइन इन करें',
    mr: 'कार्यक्षेत्रात साइन इन करा'
  },
  'select role to demo': {
    en: 'Select Role to Demo',
    hi: 'डेमो के लिए भूमिका चुनें',
    mr: 'डेमोसाठी भूमिका निवडा'
  },
  'enter your credentials to access your civic workspace.': {
    en: 'Enter your credentials to access your civic workspace.',
    hi: 'अपने नागरिक कार्यक्षेत्र तक पहुँचने के लिए अपने क्रेडेंशियल दर्ज करें।',
    mr: 'तुमच्या नागरी कार्यक्षेत्रात प्रवेश करण्यासाठी तुमचे क्रेडेंशियल प्रविष्ट करा.'
  },
  'email address': {
    en: 'Email Address',
    hi: 'ईमेल पता',
    mr: 'ईमेल पत्ता'
  },
  'password': {
    en: 'Password',
    hi: 'पासवर्ड',
    mr: 'पासवर्ड'
  },
  'role': {
    en: 'Role',
    hi: 'भूमिका',
    mr: 'भूमिका'
  },
  'sign in': {
    en: 'Sign In',
    hi: 'साइन इन करें',
    mr: 'साइन इन करा'
  },
  'select category': {
    en: 'Select Category',
    hi: 'श्रेणी चुनें',
    mr: 'वर्ग निवडा'
  },
  'select priority': {
    en: 'Select Priority',
    hi: 'प्राथमिकता चुनें',
    mr: 'प्राधान्य निवडा'
  },
  'critical': {
    en: 'Critical',
    hi: 'गंभीर',
    mr: 'गंभीर'
  },
  'high': {
    en: 'High',
    hi: 'उच्च',
    mr: 'उच्च'
  },
  'medium': {
    en: 'Medium',
    hi: 'मध्यम',
    mr: 'मध्यम'
  },
  'low': {
    en: 'Low',
    hi: 'निम्न',
    mr: 'कमी'
  },
  'location address': {
    en: 'Location Address',
    hi: 'स्थान का पता',
    mr: 'पत्ता'
  },
  'enter specific landmark': {
    en: 'Enter specific landmark',
    hi: 'विशिष्ट लैंडमार्क दर्ज करें',
    mr: 'विशिष्ट लँडमार्क प्रविष्ट करा'
  },
  'upload proof': {
    en: 'Upload Proof',
    hi: 'प्रमाण अपलोड करें',
    mr: 'पुरावा अपलोड करा'
  },
  'upload image/video proof (required)': {
    en: 'Upload Image/Video proof (Required)',
    hi: 'छवि/वीडियो प्रमाण अपलोड करें (आवश्यक)',
    mr: 'फोटो/व्हिडिओ पुरावा अपलोड करा (आवश्यक)'
  },
  'submit complaint ticket': {
    en: 'Submit Complaint Ticket',
    hi: 'शिकायत टिकट जमा करें',
    mr: 'तक्रार तिकीट सादर करा'
  },
  'pothole': {
    en: 'Pothole',
    hi: 'गड्ढा',
    mr: 'खड्डा'
  },
  'street light': {
    en: 'Street Light',
    hi: 'स्ट्रीट लाइट',
    mr: 'स्ट्रीट लाईट'
  },
  'garbage pile': {
    en: 'Garbage Pile',
    hi: 'कचरे का ढेर',
    mr: 'कचऱ्याचा ढीग'
  },
  'water leakage': {
    en: 'Water Leakage',
    hi: 'पानी का रिसाव',
    mr: 'पाणी गळती'
  },
  'sewage overflow': {
    en: 'Sewage Overflow',
    hi: 'सीवेज ओवरफ्लो',
    mr: 'सांडपाणी ओव्हरफ्लो'
  },
  'road damage': {
    en: 'Road Damage',
    hi: 'सड़क की क्षति',
    mr: 'रस्त्याचे नुकसान'
  },
  'electricity issue': {
    en: 'Electricity Issue',
    hi: 'बिजली की समस्या',
    mr: 'वीज समस्या'
  },
  'potholes patched': {
    en: 'Potholes Patched',
    hi: 'गड्ढे ठीक किए गए',
    mr: 'खड्डे दुरुस्त केले'
  },
  'garbage cleared': {
    en: 'Garbage Cleared',
    hi: 'कचरा साफ किया गया',
    mr: 'कचरा साफ केला'
  },
  'citizen trust score avg': {
    en: 'Citizen trust score avg',
    hi: 'नागरिक औसत विश्वास स्कोर',
    mr: 'नागरिक सरासरी विश्वासार्हता'
  },
  'avg resolution speed': {
    en: 'Avg resolution speed',
    hi: 'औसत समाधान गति',
    mr: 'सरासरी निवारण वेळ'
  },
  'empower your community, solve local issues': {
    en: 'Empower Your Community, Solve Local Issues',
    hi: 'अपने समुदाय को सशक्त बनाएं, स्थानीय समस्याओं का समाधान करें',
    mr: 'तुमच्या समुदायाला सक्षम करा, स्थानिक समस्या सोडवा'
  },
  'a hyperlocal civic-tech platform for transparent, accountable, and rewarding issue reporting and verification.': {
    en: 'A hyperlocal civic-tech platform for transparent, accountable, and rewarding issue reporting and verification.',
    hi: 'पारदर्शी, जवाबदेह और पुरस्कृत शिकायत रिपोर्टिंग और सत्यापन के लिए एक स्थानीय नागरिक-तकनीकी मंच।',
    mr: 'पारदर्शक, उत्तरदायी आणि फायदेशीर तक्रार नोंदणी आणि पडताळणीसाठी एक हायपरलोकल नागरी-तंत्रज्ञान प्लॅटफॉर्म.'
  },
  'access portal': {
    en: 'Access Portal',
    hi: 'पोर्टल खोलें',
    mr: 'पोर्टलमध्ये प्रवेश करा'
  },
  'view civic dashboard': {
    en: 'View Civic Dashboard',
    hi: 'नागरिक डैशबोर्ड देखें',
    mr: 'नागरिक डॅशबोर्ड पहा'
  },
  'the problem': {
    en: 'The Problem',
    hi: 'समस्या',
    mr: 'समस्या'
  },
  'traditional grievance systems are broken.': {
    en: 'Traditional grievance systems are broken.',
    hi: 'पारंपरिक शिकायत प्रणालियां टूटी हुई हैं।',
    mr: 'पारंपारिक तक्रार निवारण यंत्रणा कुचकामी आहे.'
  },
  'the solution': {
    en: 'The Solution',
    hi: 'समाधान',
    mr: 'निवारण'
  },
  'community hero platform': {
    en: 'Community Hero Platform',
    hi: 'कम्युनिटी हीरो प्लेटफॉर्म',
    mr: 'कम्युनिटी हिरो प्लॅटफॉर्म'
  },
  'by combining geotagging, community voting verification, and gamified rewards, we create a self-sustaining civic loop:': {
    en: 'By combining geotagging, community voting verification, and gamified rewards, we create a self-sustaining civic loop:',
    hi: 'जियोटैगिंग, सामुदायिक मतदान सत्यापन और गेमीफाइड पुरस्कारों को मिलाकर, हम एक आत्मनिर्भर नागरिक लूप बनाते हैं:',
    mr: 'जिओटॅगिंग, सामुदायिक मतदान पडताळणी आणि गेमिफाइड बक्षिसे एकत्र करून, आम्ही एक स्वयंचलित नागरी चक्र तयार करतो:'
  },
  'geotagged issues': {
    en: 'Geotagged Issues',
    hi: 'जियोटैग की गई समस्याएं',
    mr: 'जिओटॅग केलेल्या समस्या'
  },
  'submit complaints with precise geolocation and snapchat-style live map pins.': {
    en: 'Submit complaints with precise geolocation and Snapchat-style live map pins.',
    hi: 'सटीक जियोलोकेशन और स्नैपचैट-शैली के लाइव मानचित्र पिन के साथ शिकायतें जमा करें।',
    mr: 'अचूक जिओलोकेशन आणि स्नॅपचॅट-शैलीतील थेट नकाशा पिनसह तक्रारी सादर करा.'
  },
  'community verification': {
    en: 'Community Verification',
    hi: 'सामुदायिक सत्यापन',
    mr: 'सामुदायिक पडताळणी'
  },
  'upvote genuine problems or flag fake entries to increase community reliability.': {
    en: 'Upvote genuine problems or flag fake entries to increase community reliability.',
    hi: 'सामुदायिक विश्वसनीयता बढ़ाने के लिए वास्तविक समस्याओं को अपवोट करें या नकली प्रविष्टियों को चिह्नित करें।',
    mr: 'सामुदायिक विश्वासार्हता वाढवण्यासाठी खऱ्या समस्यांना अपवोट करा किंवा बनावट नोंदी चिन्हांकित करा.'
  },
  'smart categorization': {
    en: 'Smart Categorization',
    hi: 'स्मार्ट वर्गीकरण',
    mr: 'स्मार्ट वर्गीकरण'
  },
  'type naturally in hindi, english, hinglish, or marathi. admin routes it instantly.': {
    en: 'Type naturally in Hindi, English, Hinglish, or Marathi. Admin routes it instantly.',
    hi: 'हिंदी, अंग्रेजी, हिंग्लिश या मराठी में स्वाभाविक रूप से टाइप करें। एडमिन इसे तुरंत भेजता है।',
    mr: 'हिंदी, इंग्रजी, हिंग्लिश किंवा मराठीत नैसर्गिकरित्या टाईप करा. ॲडमिन ते त्वरित पाठवतो.'
  },
  'full name': {
    en: 'Full Name',
    hi: 'पूरा नाम',
    mr: 'पूर्ण नाव'
  },
  'phone number': {
    en: 'Phone Number',
    hi: 'फ़ोन नंबर',
    mr: 'फोन नंबर'
  },
  'ward number': {
    en: 'Ward Number',
    hi: 'वार्ड नंबर',
    mr: 'वॉर्ड क्रमांक'
  },
  'home address': {
    en: 'Home Address',
    hi: 'घर का पता',
    mr: 'घरचा पत्ता'
  },
  'save profile changes': {
    en: 'Save Profile Changes',
    hi: 'प्रोफ़ाइल परिवर्तन सहेजें',
    mr: 'प्रोफाईल बदल जतन करा'
  },
  'user reputation profile': {
    en: 'User Reputation Profile',
    hi: 'उपयोगकर्ता प्रतिष्ठा प्रोफ़ाइल',
    mr: 'वापरकर्ता प्रतिष्ठा प्रोफाईल'
  },
  'verified true reports': {
    en: 'Verified True Reports',
    hi: 'सत्यापित सही रिपोर्ट',
    mr: 'सत्यापित खऱ्या तक्रारी'
  },
  'earned points': {
    en: 'Earned Points',
    hi: 'अर्जित अंक',
    mr: 'मिळवलेले गुण'
  },
  'verified false/spam': {
    en: 'Verified False/Spam',
    hi: 'सत्यापित नकली/स्पैम',
    mr: 'सत्यापित बनावट/स्पॅम'
  },
  'verification activity history': {
    en: 'Verification Activity History',
    hi: 'सत्यापन गतिविधि इतिहास',
    mr: 'पडताळणी क्रियाकलाप इतिहास'
  },
  'rewards & credit central': {
    en: 'Rewards & Credit Central',
    hi: 'पुरस्कार और क्रेडिट केंद्र',
    mr: 'बक्षिसे आणि क्रेडिट केंद्र'
  },
  'redeem your credits for public good vouchers': {
    en: 'Redeem Your Credits for Public Good Vouchers',
    hi: 'सार्वजनिक हित के वाउचर के लिए अपने क्रेडिट भुनाएं',
    mr: 'सार्वजनिक कल्याणाच्या व्हाउचरसाठी तुमचे क्रेडिट रिडीम करा'
  },
  'available balance': {
    en: 'Available Balance',
    hi: 'उपलब्ध शेष',
    mr: 'शिल्लक क्रेडिट'
  },
  'voucher': {
    en: 'Voucher',
    hi: 'वाउचर',
    mr: 'व्हाउचर'
  },
  'redeem': {
    en: 'Redeem',
    hi: 'भुनाएं',
    mr: 'रिडीम करा'
  },
  'points': {
    en: 'Points',
    hi: 'अंक',
    mr: 'गुण'
  },
  'redeemed successfully': {
    en: 'Redeemed Successfully',
    hi: 'सफलतापूर्वक भुनाया गया',
    mr: 'यशस्वीरीत्या रिडीम केले'
  },
  'transaction history': {
    en: 'Transaction History',
    hi: 'लेनदेन का इतिहास',
    mr: 'व्यवहार इतिहास'
  },
  'no transactions yet': {
    en: 'No transactions yet',
    hi: 'अभी तक कोई लेनदेन नहीं',
    mr: 'अद्याप कोणतेही व्यवहार नाहीत'
  },
  'amount': {
    en: 'Amount',
    hi: 'राशि',
    mr: 'रक्कम'
  },
  'date': {
    en: 'Date',
    hi: 'दिनांक',
    mr: 'तारीख'
  },
  'description': {
    en: 'Description',
    hi: 'विवरण',
    mr: 'वर्णन'
  },
  'map view of local issues': {
    en: 'Map View of Local Issues',
    hi: 'स्थानीय समस्याओं का नक्शा दृश्य',
    mr: 'स्थानिक समस्यांचे नकाशा दृश्य'
  },
  'track reported complaints geographically.': {
    en: 'Track reported complaints geographically.',
    hi: 'भौगोलिक रूप से रिपोर्ट की गई शिकायतों को ट्रैक करें।',
    mr: 'नोंदवलेल्या तक्रारींचा भौगोलिकदृष्ट्या मागोवा घ्या.'
  },
  'interactive map': {
    en: 'Interactive Map',
    hi: 'इंटरैक्टिव मानचित्र',
    mr: 'परस्परसंवादी नकाशा'
  },
  'register now': {
    en: 'Register Now',
    hi: 'अभी पंजीकरण करें',
    mr: 'आता नोंदणी करा'
  },
  'under admin review': {
    en: 'Under Admin Review',
    hi: 'प्रशासक समीक्षा के अधीन',
    mr: 'प्रशासक पुनरावलोकनाखाली'
  },
  'categorized': {
    en: 'Categorized',
    hi: 'वर्गीकृत',
    mr: 'वर्गीकृत'
  },
  'assigned to department': {
    en: 'Assigned to Department',
    hi: 'विभाग को सौंपा गया',
    mr: 'विभागाकडे सोपवले'
  },
  'in progress': {
    en: 'In Progress',
    hi: 'प्रगति पर है',
    mr: 'काम सुरू आहे'
  },
  'rejected / fake': {
    en: 'Rejected / Fake',
    hi: 'अस्वीकृत / नकली',
    mr: 'नाकारलेले / बनावट'
  },
  'assigned department': {
    en: 'Assigned Department',
    hi: 'सौंपा गया विभाग',
    mr: 'सोपवलेला विभाग'
  },
  'date submitted': {
    en: 'Date Submitted',
    hi: 'जमा करने की तिथि',
    mr: 'सादर केल्याची तारीख'
  },
  'view details': {
    en: 'View Details',
    hi: 'विवरण देखें',
    mr: 'तपशील पहा'
  },
  'details': {
    en: 'Details',
    hi: 'विवरण',
    mr: 'तपशील'
  },
  'department list': {
    en: 'Department List',
    hi: 'विभाग सूची',
    mr: 'विभाग सूची'
  },
  'water supply': {
    en: 'Water Supply',
    hi: 'जलापूर्ति',
    mr: 'पाणी पुरवठा'
  },
  'sanitation & waste': {
    en: 'Sanitation & Waste',
    hi: 'स्वच्छता और कचरा',
    mr: 'स्वच्छता आणि कचरा'
  },
  'roads & traffic': {
    en: 'Roads & Traffic',
    hi: 'सड़कें और यातायात',
    mr: 'रस्ते आणि वाहतूक'
  },
  'electricity & lighting': {
    en: 'Electricity & Lighting',
    hi: 'बिजली और लाइटिंग',
    mr: 'वीज आणि प्रकाश व्यवस्था'
  },
  'public health': {
    en: 'Public Health',
    hi: 'सार्वजनिक स्वास्थ्य',
    mr: 'सार्वजनिक आरोग्य'
  },
  'gardens & parks': {
    en: 'Gardens & Parks',
    hi: 'उद्यान और पार्क',
    mr: 'उद्याने आणि पार्क'
  },
  'others': {
    en: 'Others',
    hi: 'अन्य',
    mr: 'इतर'
  },
  'assign department & priority': {
    en: 'Assign Department & Priority',
    hi: 'विभाग और प्राथमिकता सौंपें',
    mr: 'विभाग आणि प्राधान्य नियुक्त करा'
  },
  'select department': {
    en: 'Select Department',
    hi: 'विभाग चुनें',
    mr: 'विभाग निवडा'
  },
  'assign ticket': {
    en: 'Assign Ticket',
    hi: 'टिकट सौंपें',
    mr: 'तिकीट सोपवा'
  },
  'assigned successfully': {
    en: 'Assigned Successfully',
    hi: 'सफलतापूर्वक सौंपा गया',
    mr: 'यशस्वीरीत्या नियुक्त केले'
  },
  'department staff': {
    en: 'Department Staff',
    hi: 'विभाग के कर्मचारी',
    mr: 'विभाग कर्मचारी'
  },
  'view and resolve issues assigned to your department.': {
    en: 'View and resolve issues assigned to your department.',
    hi: 'अपने विभाग को सौंपी गई समस्याओं को देखें और हल करें।',
    mr: 'तुमच्या विभागाकडे सोपवलेल्या समस्या पहा आणि सोडवा.'
  },
  'resolve issue': {
    en: 'Resolve Issue',
    hi: 'समस्या का समाधान करें',
    mr: 'समस्या सोडवा'
  },
  'resolution proof': {
    en: 'Resolution Proof',
    hi: 'समाधान का प्रमाण',
    mr: 'निवारणाचा पुरावा'
  },
  'enter resolution comments': {
    en: 'Enter resolution comments',
    hi: 'समाधान टिप्पणियां दर्ज करें',
    mr: 'निवारण टिप्पणी प्रविष्ट करा'
  },
  'mark as resolved': {
    en: 'Mark as Resolved',
    hi: 'हल किया गया चिह्नित करें',
    mr: 'निवारण झाले असे चिन्हांकित करा'
  },
  'upload completion photo': {
    en: 'Upload completion photo',
    hi: 'पूरा होने का फोटो अपलोड करें',
    mr: 'पूर्ण झाल्याचा फोटो अपलोड करा'
  },
  'timeline': {
    en: 'Timeline',
    hi: 'समयरेखा',
    mr: 'कालमर्यादा'
  },
  'activity log': {
    en: 'Activity Log',
    hi: 'गतिविधि लॉग',
    mr: 'कृती नोंद'
  },
  'no complaints found': {
    en: 'No complaints found',
    hi: 'कोई शिकायत नहीं मिली',
    mr: 'कोणतीही तक्रार आढळली नाही'
  },
  'super admin': {
    en: 'Super Admin',
    hi: 'सुपर एडमिन',
    mr: 'सुपर ॲडमिन'
  },
  'municipal dept.': {
    en: 'Municipal Dept.',
    hi: 'नगरपालिका विभाग',
    mr: 'नगरपालिका विभाग'
  },
  'citizen portal': {
    en: 'Citizen Portal',
    hi: 'नागरिक पोर्टल',
    mr: 'नागरिक पोर्टल'
  },
  'active workspace': {
    en: 'Active Workspace',
    hi: 'सक्रिय कार्यक्षेत्र',
    mr: 'सक्रिय कार्यक्षेत्र'
  },
  'all registered issues': {
    en: 'All Registered Issues',
    hi: 'सभी पंजीकृत शिकायतें',
    mr: 'सर्व नोंदणीकृत तक्रारी'
  },
  'potholes': {
    en: 'Potholes',
    hi: 'गड्ढे',
    mr: 'खड्डे'
  },
  'garbage': {
    en: 'Garbage',
    hi: 'कचरा',
    mr: 'कचरा'
  },
  'water leak': {
    en: 'Water Leak',
    hi: 'पानी का रिसाव',
    mr: 'पाणी गळती'
  },
  'streetlight': {
    en: 'Streetlight',
    hi: 'स्ट्रीटलाइट',
    mr: 'स्ट्रीटलाइट'
  },
  'sewage': {
    en: 'Sewage',
    hi: 'सीवेज',
    mr: 'सांडपाणी'
  },
  'electricity': {
    en: 'Electricity',
    hi: 'बिजली',
    mr: 'वीज'
  },
  'roads': {
    en: 'Roads',
    hi: 'सड़कें',
    mr: 'रस्ते'
  }
};

export const getTranslation = (key: string, lang: Language): string => {
  // First try direct key match
  let item = TRANSLATIONS[key];
  
  // If not found, try normalized lowercase phrase lookup
  if (!item) {
    const normalizedKey = key.trim().toLowerCase().replace(/\s+/g, ' ');
    item = TRANSLATIONS[normalizedKey];
  }
  
  if (!item) return key;
  return item[lang] || item['en'] || key;
};

