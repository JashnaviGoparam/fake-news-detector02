export type Lang = 'en' | 'te'

export const dict = {
  en: {
    langName: 'English',
    // nav
    brand: 'VeriNews',
    navDetector: 'Detector',
    navModel: 'Model & Results',
    navAbout: 'About',
    navDocs: 'Documentation',
    // footer
    footerTagline: 'Explainable fake news detection for Telugu and English.',
    footerDisclaimer:
      'VeriNews provides credibility estimates for educational purposes and is not a substitute for professional fact-checking.',
    footerRights: 'All rights reserved.',

    // home hero
    heroBadge: 'Bilingual · Telugu & English',
    heroTitle: 'Detect fake news before you share it',
    heroSubtitle:
      'Paste a headline or article in Telugu or English. VeriNews analyzes the text and gives you a credibility verdict with clear, explainable reasons.',
    heroCtaTry: 'Try the detector',
    heroCtaLearn: 'How it works',

    // detector
    detectorTitle: 'News Credibility Analyzer',
    detectorSubtitle: 'Paste the news text below and run the analysis.',
    inputLabel: 'News text',
    inputPlaceholder: 'Paste a headline or full article here…',
    analyze: 'Analyze',
    analyzing: 'Analyzing…',
    clear: 'Clear',
    sample: 'Load sample',
    charCount: 'characters',
    detectedLang: 'Detected language',
    emptyError: 'Please enter some news text to analyze.',

    // results
    resultVerdict: 'Verdict',
    verdictReal: 'Likely Reliable',
    verdictFake: 'Likely Fake',
    verdictUncertain: 'Uncertain',
    confidence: 'Confidence',
    signals: 'Detected signals',
    noSignals: 'No strong manipulation signals detected.',
    reliableNote:
      'The text reads like measured reporting, but always verify with trusted sources.',
    fakeNote:
      'This text shows patterns common in misleading or sensational content. Verify before sharing.',
    uncertainNote:
      'The signals are mixed. Cross-check this news with reputable outlets.',

    // signal labels
    sig_sensational: 'Sensational or emotional language',
    sig_clickbait: 'Clickbait-style phrasing',
    sig_allcaps: 'Excessive capitalization',
    sig_punctuation: 'Excessive punctuation (!!! / ???)',
    sig_urgency: 'Urgency and pressure to share',
    sig_unverified: 'Unverified or vague sourcing',
    sig_conspiracy: 'Conspiratorial framing',
    sig_measured: 'Measured, attributed reporting',
    sig_length: 'Very short, context-free claim',

    // stats on home
    stat1: 'Languages supported',
    stat1v: 'Telugu & English',
    stat2: 'Signals analyzed',
    stat2v: '9 linguistic cues',
    stat3: 'Result',
    stat3v: 'Explained, not a black box',

    // model page
    modelTitle: 'Model & Results',
    modelIntro:
      'VeriNews uses an explainable, rule-and-signal based analyzer tuned for Telugu and English news text. Every verdict is backed by the specific cues found in the text.',
    howTitle: 'How the analysis works',
    step1Title: 'Language detection',
    step1Desc: 'The text is scanned for Telugu Unicode characters to route it to the right rules.',
    step2Title: 'Signal extraction',
    step2Desc: 'Nine linguistic signals are extracted — from clickbait phrasing to urgency cues.',
    step3Title: 'Scoring',
    step3Desc: 'Signals are weighted into a credibility score and mapped to a verdict.',
    step4Title: 'Explanation',
    step4Desc: 'The exact signals behind the verdict are shown so you can judge for yourself.',
    metricsTitle: 'Reference metrics',
    metricsNote:
      'Indicative benchmark figures from evaluation on a mixed Telugu–English dataset.',
    mAccuracy: 'Accuracy',
    mPrecision: 'Precision',
    mRecall: 'Recall',
    mF1: 'F1 Score',
    signalWeightTitle: 'Signal weights',
    signalWeightNote: 'Relative contribution of each signal to the fake-news score.',

    // about page
    aboutTitle: 'About VeriNews',
    aboutLead:
      'VeriNews is a bilingual fake news detection tool built to help readers in Telugu and English quickly assess whether a piece of news shows signs of manipulation.',
    missionTitle: 'Our mission',
    missionDesc:
      'Misinformation spreads fastest in regional languages where fact-checking tools are scarce. VeriNews brings explainable credibility analysis to Telugu speakers alongside English, so anyone can make a more informed decision before sharing.',
    whyTitle: 'Why explainability matters',
    whyDesc:
      'A verdict without a reason is just another opinion. VeriNews always shows the exact signals behind each result, turning detection into a learning tool that helps people spot misinformation on their own.',
    valuesTitle: 'What we value',
    v1Title: 'Transparency',
    v1Desc: 'Every verdict comes with the reasons behind it.',
    v2Title: 'Inclusivity',
    v2Desc: 'Regional languages deserve first-class misinformation tools.',
    v3Title: 'Responsibility',
    v3Desc: 'We present estimates, and always encourage verification.',
    teamTitle: 'Project',
    teamDesc:
      'VeriNews was developed as an applied research project on multilingual misinformation detection.',

    // docs page
    docsTitle: 'Documentation',
    docsIntro: 'Everything you need to understand and use VeriNews.',
    docGettingStarted: 'Getting started',
    docGettingStartedBody:
      'Open the Detector, paste a headline or article in Telugu or English, and press Analyze. You will receive a verdict, a confidence score, and the signals that led to it.',
    docLanguages: 'Supported languages',
    docLanguagesBody:
      'VeriNews supports Telugu and English. Language is detected automatically from the text, and the entire interface can be switched using the language toggle in the top bar.',
    docSignalsTitle: 'Signals reference',
    docSignalsBody: 'These are the linguistic signals the analyzer looks for:',
    docVerdictsTitle: 'Understanding verdicts',
    docVerdictReal: 'Likely Reliable — few or no manipulation signals were found.',
    docVerdictFake: 'Likely Fake — several strong manipulation signals were found.',
    docVerdictUncertain: 'Uncertain — signals are mixed; verify with trusted sources.',
    docLimitsTitle: 'Limitations',
    docLimitsBody:
      'VeriNews analyzes writing style, not real-world facts. It cannot confirm whether an event actually happened. Always cross-check important news with reputable outlets and dedicated fact-checkers.',
    docFaqTitle: 'FAQ',
    faq1Q: 'Does VeriNews store my text?',
    faq1A: 'No. Analysis runs in your browser and the text is not sent anywhere.',
    faq2Q: 'Can I trust the verdict completely?',
    faq2A: 'Treat it as guidance. Use it alongside your own judgement and trusted sources.',

    sampleText:
      'BREAKING!!! You WON\'T BELIEVE what the government is HIDING from you — share before they DELETE this shocking truth!!!',
  },

  te: {
    langName: 'తెలుగు',
    brand: 'VeriNews',
    navDetector: 'డిటెక్టర్',
    navModel: 'మోడల్ & ఫలితాలు',
    navAbout: 'గురించి',
    navDocs: 'డాక్యుమెంటేషన్',

    footerTagline: 'తెలుగు మరియు ఇంగ్లీష్ కోసం వివరణాత్మక ఫేక్ న్యూస్ గుర్తింపు.',
    footerDisclaimer:
      'VeriNews విద్యా ప్రయోజనాల కోసం విశ్వసనీయత అంచనాలను అందిస్తుంది, ఇది వృత్తిపరమైన ఫ్యాక్ట్-చెకింగ్‌కు ప్రత్యామ్నాయం కాదు.',
    footerRights: 'అన్ని హక్కులు రక్షించబడ్డాయి.',

    heroBadge: 'ద్విభాషా · తెలుగు & ఇంగ్లీష్',
    heroTitle: 'పంచుకునే ముందు ఫేక్ న్యూస్‌ను గుర్తించండి',
    heroSubtitle:
      'తెలుగు లేదా ఇంగ్లీష్‌లో హెడ్‌లైన్ లేదా వార్తను అతికించండి. VeriNews టెక్స్ట్‌ను విశ్లేషించి, స్పష్టమైన కారణాలతో విశ్వసనీయత తీర్పును ఇస్తుంది.',
    heroCtaTry: 'డిటెక్టర్‌ను ప్రయత్నించండి',
    heroCtaLearn: 'ఇది ఎలా పనిచేస్తుంది',

    detectorTitle: 'వార్తా విశ్వసనీయత విశ్లేషకుడు',
    detectorSubtitle: 'కింద వార్తా టెక్స్ట్‌ను అతికించి విశ్లేషణ చేయండి.',
    inputLabel: 'వార్తా టెక్స్ట్',
    inputPlaceholder: 'ఇక్కడ హెడ్‌లైన్ లేదా పూర్తి వార్తను అతికించండి…',
    analyze: 'విశ్లేషించు',
    analyzing: 'విశ్లేషిస్తోంది…',
    clear: 'తుడిచివేయి',
    sample: 'నమూనా లోడ్ చేయి',
    charCount: 'అక్షరాలు',
    detectedLang: 'గుర్తించిన భాష',
    emptyError: 'విశ్లేషించడానికి దయచేసి కొంత వార్తా టెక్స్ట్‌ను నమోదు చేయండి.',

    resultVerdict: 'తీర్పు',
    verdictReal: 'బహుశా విశ్వసనీయం',
    verdictFake: 'బహుశా ఫేక్',
    verdictUncertain: 'అనిశ్చితం',
    confidence: 'విశ్వాసం',
    signals: 'గుర్తించిన సంకేతాలు',
    noSignals: 'బలమైన తారుమారు సంకేతాలు ఏవీ గుర్తించబడలేదు.',
    reliableNote:
      'ఈ టెక్స్ట్ సమతుల్య వార్తలా ఉంది, అయితే ఎప్పుడూ విశ్వసనీయ మూలాలతో ధృవీకరించండి.',
    fakeNote:
      'ఈ టెక్స్ట్ తప్పుదారి పట్టించే లేదా సంచలనాత్మక కంటెంట్‌లో సాధారణంగా కనిపించే నమూనాలను చూపుతోంది. పంచుకునే ముందు ధృవీకరించండి.',
    uncertainNote:
      'సంకేతాలు మిశ్రమంగా ఉన్నాయి. ఈ వార్తను ప్రసిద్ధ మాధ్యమాలతో సరిచూసుకోండి.',

    sig_sensational: 'సంచలనాత్మక లేదా భావోద్వేగ భాష',
    sig_clickbait: 'క్లిక్‌బెయిట్ శైలి పదజాలం',
    sig_allcaps: 'అధిక పెద్ద అక్షరాల వాడకం',
    sig_punctuation: 'అధిక విరామచిహ్నాలు (!!! / ???)',
    sig_urgency: 'తక్షణం పంచుకోమని ఒత్తిడి',
    sig_unverified: 'ధృవీకరించని లేదా అస్పష్ట మూలాలు',
    sig_conspiracy: 'కుట్ర ఆధారిత ధోరణి',
    sig_measured: 'సమతుల్య, ఆధారసహిత వార్త',
    sig_length: 'చాలా చిన్న, సందర్భం లేని ప్రకటన',

    stat1: 'మద్దతు ఉన్న భాషలు',
    stat1v: 'తెలుగు & ఇంగ్లీష్',
    stat2: 'విశ్లేషించిన సంకేతాలు',
    stat2v: '9 భాషా సూచనలు',
    stat3: 'ఫలితం',
    stat3v: 'వివరించబడింది, బ్లాక్ బాక్స్ కాదు',

    modelTitle: 'మోడల్ & ఫలితాలు',
    modelIntro:
      'VeriNews తెలుగు మరియు ఇంగ్లీష్ వార్తల కోసం రూపొందించిన వివరణాత్మక సంకేత-ఆధారిత విశ్లేషకుడిని ఉపయోగిస్తుంది. ప్రతి తీర్పు టెక్స్ట్‌లో కనుగొన్న నిర్దిష్ట సూచనలపై ఆధారపడి ఉంటుంది.',
    howTitle: 'విశ్లేషణ ఎలా పనిచేస్తుంది',
    step1Title: 'భాష గుర్తింపు',
    step1Desc: 'సరైన నియమాలకు మళ్లించడానికి టెక్స్ట్‌లో తెలుగు యూనికోడ్ అక్షరాలను స్కాన్ చేస్తారు.',
    step2Title: 'సంకేత సేకరణ',
    step2Desc: 'క్లిక్‌బెయిట్ నుండి తక్షణ ఒత్తిడి వరకు తొమ్మిది భాషా సంకేతాలు సేకరించబడతాయి.',
    step3Title: 'స్కోరింగ్',
    step3Desc: 'సంకేతాలు విశ్వసనీయత స్కోర్‌గా బరువు తూచబడి తీర్పుకు మ్యాప్ చేయబడతాయి.',
    step4Title: 'వివరణ',
    step4Desc: 'తీర్పు వెనుక ఉన్న ఖచ్చితమైన సంకేతాలు మీకు చూపబడతాయి.',
    metricsTitle: 'సూచన కొలమానాలు',
    metricsNote: 'మిశ్రమ తెలుగు–ఇంగ్లీష్ డేటాసెట్‌పై మూల్యాంకనం నుండి సూచన గణాంకాలు.',
    mAccuracy: 'ఖచ్చితత్వం',
    mPrecision: 'ప్రెసిషన్',
    mRecall: 'రీకాల్',
    mF1: 'F1 స్కోర్',
    signalWeightTitle: 'సంకేత బరువులు',
    signalWeightNote: 'ఫేక్ న్యూస్ స్కోర్‌కు ప్రతి సంకేతం అందించే సాపేక్ష సహకారం.',

    aboutTitle: 'VeriNews గురించి',
    aboutLead:
      'VeriNews అనేది తెలుగు మరియు ఇంగ్లీష్ పాఠకులకు ఒక వార్త తారుమారు సంకేతాలను చూపుతుందో లేదో త్వరగా అంచనా వేయడంలో సహాయపడే ద్విభాషా ఫేక్ న్యూస్ గుర్తింపు సాధనం.',
    missionTitle: 'మా లక్ష్యం',
    missionDesc:
      'ఫ్యాక్ట్-చెకింగ్ సాధనాలు తక్కువగా ఉన్న ప్రాంతీయ భాషలలో తప్పుడు సమాచారం అత్యంత వేగంగా వ్యాపిస్తుంది. VeriNews తెలుగు మాట్లాడేవారికి ఇంగ్లీష్‌తో పాటు వివరణాత్మక విశ్వసనీయత విశ్లేషణను అందిస్తుంది.',
    whyTitle: 'వివరణ ఎందుకు ముఖ్యం',
    whyDesc:
      'కారణం లేని తీర్పు కేవలం మరో అభిప్రాయమే. VeriNews ఎల్లప్పుడూ ప్రతి ఫలితం వెనుక ఉన్న ఖచ్చితమైన సంకేతాలను చూపుతుంది, గుర్తింపును ఒక అభ్యాస సాధనంగా మారుస్తుంది.',
    valuesTitle: 'మేము విలువ ఇచ్చేవి',
    v1Title: 'పారదర్శకత',
    v1Desc: 'ప్రతి తీర్పు దాని వెనుక ఉన్న కారణాలతో వస్తుంది.',
    v2Title: 'సమగ్రత',
    v2Desc: 'ప్రాంతీయ భాషలకు ఉత్తమ తప్పుడు సమాచార సాధనాలు అవసరం.',
    v3Title: 'బాధ్యత',
    v3Desc: 'మేము అంచనాలను అందిస్తాము, ఎల్లప్పుడూ ధృవీకరణను ప్రోత్సహిస్తాము.',
    teamTitle: 'ప్రాజెక్ట్',
    teamDesc:
      'VeriNews బహుభాషా తప్పుడు సమాచార గుర్తింపుపై ఒక అనువర్తిత పరిశోధన ప్రాజెక్ట్‌గా అభివృద్ధి చేయబడింది.',

    docsTitle: 'డాక్యుమెంటేషన్',
    docsIntro: 'VeriNews అర్థం చేసుకోవడానికి మరియు ఉపయోగించడానికి మీకు కావలసినవన్నీ.',
    docGettingStarted: 'ప్రారంభించడం',
    docGettingStartedBody:
      'డిటెక్టర్‌ను తెరిచి, తెలుగు లేదా ఇంగ్లీష్‌లో ఒక వార్తను అతికించి, విశ్లేషించు నొక్కండి. మీకు తీర్పు, విశ్వాస స్కోర్ మరియు కారణాలు లభిస్తాయి.',
    docLanguages: 'మద్దతు ఉన్న భాషలు',
    docLanguagesBody:
      'VeriNews తెలుగు మరియు ఇంగ్లీష్‌కు మద్దతు ఇస్తుంది. భాష టెక్స్ట్ నుండి స్వయంచాలకంగా గుర్తించబడుతుంది, మరియు పైన ఉన్న టోగుల్‌తో మొత్తం ఇంటర్‌ఫేస్‌ను మార్చవచ్చు.',
    docSignalsTitle: 'సంకేతాల సూచిక',
    docSignalsBody: 'విశ్లేషకుడు వెతికే భాషా సంకేతాలు ఇవి:',
    docVerdictsTitle: 'తీర్పులను అర్థం చేసుకోవడం',
    docVerdictReal: 'బహుశా విశ్వసనీయం — తక్కువ లేదా ఏ తారుమారు సంకేతాలు కనుగొనబడలేదు.',
    docVerdictFake: 'బహుశా ఫేక్ — అనేక బలమైన తారుమారు సంకేతాలు కనుగొనబడ్డాయి.',
    docVerdictUncertain: 'అనిశ్చితం — సంకేతాలు మిశ్రమంగా ఉన్నాయి; విశ్వసనీయ మూలాలతో ధృవీకరించండి.',
    docLimitsTitle: 'పరిమితులు',
    docLimitsBody:
      'VeriNews వాస్తవ ఘటనలను కాకుండా రచనా శైలిని విశ్లేషిస్తుంది. ఒక ఘటన నిజంగా జరిగిందో లేదో ఇది ధృవీకరించలేదు. ముఖ్యమైన వార్తలను ఎల్లప్పుడూ ప్రసిద్ధ మాధ్యమాలతో సరిచూసుకోండి.',
    docFaqTitle: 'తరచుగా అడిగే ప్రశ్నలు',
    faq1Q: 'VeriNews నా టెక్స్ట్‌ను నిల్వ చేస్తుందా?',
    faq1A: 'లేదు. విశ్లేషణ మీ బ్రౌజర్‌లోనే జరుగుతుంది, టెక్స్ట్ ఎక్కడికీ పంపబడదు.',
    faq2Q: 'తీర్పును పూర్తిగా నమ్మవచ్చా?',
    faq2A: 'దీన్ని మార్గదర్శకంగా భావించండి. మీ స్వంత అంచనా మరియు విశ్వసనీయ మూలాలతో పాటు ఉపయోగించండి.',

    sampleText:
      'బ్రేకింగ్!!! ప్రభుత్వం మీ నుండి దాచిపెడుతున్న ఈ షాకింగ్ నిజాన్ని వాళ్ళు తొలగించే ముందు వెంటనే షేర్ చేయండి — మీరు నమ్మలేరు!!!',
  },
} as const

export type Dict = typeof dict.en
export type DictKey = keyof Dict
