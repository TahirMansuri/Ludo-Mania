/* ===== भाषा और मज़ेदार बोल =====
   SAY में हर मौक़े की लाइनें हैं; {n} की जगह सामने वाले का नाम आता है। नई लाइन जोड़नी हो तो बस यहीं जोड़ो। */
const TX = {
  en: { name: 'English', apk: 'Get the app', ludo: 'Ludo', sidi: 'Snakes', chaupat: 'Chaupat', yard: 'Courtyard', yards: { auto: "By date", plain: "Everyday", kite: "Sankranti", holi: "Holi", eid: "Eid", ganpati: "Ganpati", diwali: "Diwali" }, cam: 'Camera view', eyes: ['Front view', 'Top view', 'Board only'], vs: 'Computer', fr: 'Friends', players: 'Players', colour: 'Your colour', play: 'Play', cont: 'Continue game', you: 'You', pal: 'Boss', p: n => `Player ${n}`, bots: ['Bandu', 'Ganpat Kaka', 'Raju'], roll: 'Tap to roll', pick: 'Choose a token', turn: n => `${n}'s turn`, yturn: 'Your turn', none: 'No move', three: 'Three sixes! Turn lost', again: 'Roll again', cut: 'Cut!', home: 'Home!', place: ['', '1st', '2nd', '3rd', '4th'], won: n => `${n} won!`, ywon: 'You won!', over: 'Result', redo: 'Play again', menu: 'Menu', resume: 'Resume', paused: 'Paused', how: 'How to play', close: 'Close', names: 'Player names', start: 'Start', speed: 'Speed', sound: 'Sound', music: 'Music', by: 'Developed by', about: 'About the game', devby: 'Concept, architecture and development', dev: 'Tahir Husen Najir Mansuri', roles: ['Lead System Engineer', 'Head of Department', 'Assistant Professor'], thanks: 'Made with', ver: 'Version', cr: ['People models', 'Fonts'], loading: ['Sweeping the courtyard…', 'Setting up the cot…', 'Calling everyone over…'], red: 'Red', green: 'Green', yellow: 'Yellow', blue: 'Blue',
    rules: ['A <b>six</b> brings a token out.', 'You roll <b>again</b> after a six, after cutting a token, and after getting one home.', '<b>Three sixes in a row</b> and the turn is lost.', 'Tokens on a <b>star</b> are safe. So are <b>two of the same colour</b> together.', 'You need the <b>exact number</b> to reach home.', 'All tokens stuck inside? A six comes <b>more often</b>, within 8 rolls at most. The dice is the same for you and the computer.'] },
  hi: { name: 'हिंदी', apk: 'ऐप डाउनलोड', ludo: 'लूडो', sidi: 'साँप-सीढ़ी', chaupat: 'चौपाट', yard: 'आँगन', yards: { auto: "तारीख़ से", plain: "आम दिन", kite: "संक्रांति", holi: "होली", eid: "ईद", ganpati: "गणपति", diwali: "दिवाली" }, cam: 'कैमरा', eyes: ['सामने से', 'ऊपर से', 'सिर्फ़ बोर्ड'], vs: 'कंप्यूटर', fr: 'दोस्त', players: 'खिलाड़ी', colour: 'आपका रंग', play: 'खेलो', cont: 'अधूरा खेल', you: 'आप', pal: 'दोस्त', p: n => `खिलाड़ी ${n}`, bots: ['बंडू', 'गणपत काका', 'राजू'], roll: 'पासा फेंको', pick: 'गोटी चुनो', turn: n => `${n} की बारी`, yturn: 'आपकी बारी', none: 'कोई चाल नहीं', three: 'तीन छक्के! बारी गई', again: 'फिर से फेंको', cut: 'कट गई!', home: 'पहुँच गई!', place: ['', 'पहला', 'दूसरा', 'तीसरा', 'चौथा'], won: n => `${n} की जीत!`, ywon: 'आप जीत गए!', over: 'नतीजा', redo: 'फिर खेलो', menu: 'मेनू', resume: 'आगे खेलो', paused: 'खेल रुका है', how: 'कैसे खेलें', close: 'बंद करो', names: 'खिलाड़ियों के नाम', start: 'शुरू करो', speed: 'रफ़्तार', sound: 'आवाज़', music: 'संगीत', by: 'निर्माता', about: 'गेम के बारे में', devby: 'सोच, आर्किटेक्चर और निर्माण', dev: 'ताहिर हुसैन नज़ीर मंसूरी', roles: ['लीड सिस्टम इंजीनियर', 'विभागाध्यक्ष', 'असिस्टेंट प्रोफ़ेसर'], thanks: 'इनकी मदद से', ver: 'संस्करण', cr: ['लोगों के मॉडल', 'फ़ॉन्ट'], loading: ['आँगन बुहार रहे हैं…', 'चारपाई बिछा रहे हैं…', 'सबको बुला रहे हैं…'], red: 'लाल', green: 'हरा', yellow: 'पीला', blue: 'नीला',
    rules: ['<b>छक्का</b> आने पर गोटी बाहर निकलती है।', 'छक्का आए, गोटी काटो या मंज़िल पर पहुँचाओ, तो <b>फिर से</b> पासा मिलता है।', '<b>लगातार तीन छक्के</b> आए तो बारी गई।', '<b>तारे</b> वाले ख़ाने पर गोटी नहीं कटती। <b>एक ही रंग की दो गोटियाँ</b> साथ हों तो भी नहीं।', 'मंज़िल के लिए <b>पूरा-पूरा अंक</b> चाहिए।', 'सारी गोटियाँ अंदर हों तो छक्का <b>जल्दी</b> आता है, ज़्यादा से ज़्यादा 8 बार में। पासा आपके और कंप्यूटर के लिए एक जैसा है।'] },
  mr: { name: 'मराठी', apk: 'ॲप डाउनलोड', ludo: 'लुडो', sidi: 'सापशिडी', chaupat: 'चौपाट', yard: 'अंगण', yards: { auto: "तारखेनुसार", plain: "रोजचं", kite: "संक्रांत", holi: "होळी", eid: "ईद", ganpati: "गणपती", diwali: "दिवाळी" }, cam: 'कॅमेरा', eyes: ['समोरून', 'वरून', 'फक्त बोर्ड'], vs: 'कॉम्प्युटर', fr: 'मित्र', players: 'खेळाडू', colour: 'तुमचा रंग', play: 'खेळा', cont: 'अर्धा खेळ', you: 'तुम्ही', pal: 'पाहुणे', p: n => `खेळाडू ${n}`, bots: ['बंडू', 'गणपत काका', 'राजू'], roll: 'फासा टाका', pick: 'सोंगटी निवडा', turn: n => `${n}ची पाळी`, yturn: 'तुमची पाळी', none: 'चाल नाही', three: 'तीन सहा! पाळी गेली', again: 'पुन्हा टाका', cut: 'मारली!', home: 'पोहोचली!', place: ['', 'पहिला', 'दुसरा', 'तिसरा', 'चौथा'], won: n => `${n} जिंकले!`, ywon: 'तुम्ही जिंकलात!', over: 'निकाल', redo: 'पुन्हा खेळा', menu: 'मेनू', resume: 'पुढे खेळा', paused: 'खेळ थांबला आहे', how: 'कसं खेळायचं', close: 'बंद करा', names: 'खेळाडूंची नावं', start: 'सुरू करा', speed: 'वेग', sound: 'आवाज', music: 'संगीत', by: 'निर्मिती', about: 'गेमबद्दल', devby: 'संकल्पना, आर्किटेक्चर आणि निर्मिती', dev: 'ताहिर हुसेन नजीर मन्सूरी', roles: ['लीड सिस्टम इंजिनिअर', 'विभागप्रमुख', 'सहाय्यक प्राध्यापक'], thanks: 'यांच्या मदतीने', ver: 'आवृत्ती', cr: ['माणसांचे मॉडेल', 'अक्षरं'], loading: ['अंगण झाडतोय…', 'खाट टाकतोय…', 'सगळ्यांना बोलावतोय…'], red: 'लाल', green: 'हिरवा', yellow: 'पिवळा', blue: 'निळा',
    rules: ['<b>सहा</b> पडल्यावर सोंगटी बाहेर येते.', 'सहा पडला, सोंगटी मारली किंवा घरी पोहोचवली, की <b>पुन्हा</b> फासा मिळतो.', '<b>सलग तीन वेळा सहा</b> पडला की पाळी जाते.', '<b>चांदणीच्या</b> घरात सोंगटी मरत नाही. <b>एकाच रंगाच्या दोन सोंगट्या</b> एकत्र असतील तरी नाही.', 'घरी पोहोचायला <b>अचूक आकडा</b> लागतो.', 'सगळ्या सोंगट्या आत असतील तर सहा <b>लवकर</b> पडतो, जास्तीत जास्त 8 वेळात. फासा तुम्हाला आणि कॉम्प्युटरला सारखाच आहे.'] },
};
const SAY = {
  en: {
    lamp: ["Bandu, light the lantern! I cannot see the dice!", "It is getting dark. Nobody go home yet!"],
    kite: ["Eat some til laddu and speak sweetly!", "Hold my kite, I will cut your token!"],
    holi: ["Do not mind, it is Holi!", "Wash your hands before you touch the dice!"],
    eid: ["Eid Mubarak! Sheer khurma first, ludo later!", "Eid Mubarak! Today I will even lose with a smile!"],
    ganpati: ["Ganpati Bappa Morya! Leave me one modak!", "After the aarti, one game of ludo!"],
    diwali: ["Happy Diwali! Laddu for the winner!", "Mind the diyas, sit carefully!"],
    start: ['Come, sit! Loser makes the tea.', 'I learned this game before I learned to walk!', 'Nobody shakes the cot, understood?'],
    six: ['Six! The dice knows my name!', 'Look at that! Six!', 'I had curd and sugar this morning, you see.'],
    sixo: ['Did you put a spell on that dice?', 'Six again? Show me your hands!', 'Even my wedding luck was not this good!'],
    three: ['Three sixes! Greed never pays!', 'So much luck that it overflowed!'],
    out: ['Out you go, little one. Mind the road!', 'The bus has left the village!'],
    cut: ['Go home {n}, your mother is calling!', 'Sorry {n}! Actually, not sorry.', '{n}, back to the start. Bring me water on the way!', 'That was not a cut, that was a harvest!'],
    ouch: ['Hey! I walked all that way on foot!', 'I am remembering this, {n}!', 'My poor token. It had plans!', 'No tea for you today, {n}!'],
    cuto: ['Ooh, {n} did not even say sorry!', 'Somebody hold my turban!'],
    home: ['Home, sweet home!', 'One more home. Put the kettle on!'],
    homeo: ['{n} is running like the last bus!', 'Slow down {n}, we are still here!'],
    none: ['This dice needs a doctor.', 'I will just sit here, then.', 'Is there a six in this dice at all?'],
    win: ['I won! Sweets on me!', 'Write my name on the wall!'],
    wino: ['Well played {n}! One more game?', '{n} wins! Next time I bring my lucky dice.'],
    slow: ['Roll it, the tea is getting cold!', 'Thinking so long? It is Ludo, not marriage!'] },
  hi: {
    lamp: ["बंडू, लालटेन जला! पासा दिख नहीं रहा!", "अँधेरा हो गया, पर घर कोई नहीं जाएगा!"],
    kite: ["तिल का लड्डू खाओ, मीठा-मीठा बोलो!", "पतंग सँभालो, मैं गोटी काटता हूँ!"],
    holi: ["बुरा न मानो, होली है!", "पहले हाथ धो लो, पासा रंग जाएगा!"],
    eid: ["ईद मुबारक! पहले शीर ख़ुरमा, फिर लूडो!", "ईद मुबारक! आज हारूँगा भी तो हँसकर!"],
    ganpati: ["गणपति बप्पा मोरया! एक मोदक मेरे लिए छोड़ना!", "आरती हो गई, अब एक बाज़ी लूडो!"],
    diwali: ["दिवाली मुबारक! जीतने वाले को लड्डू!", "दीये सँभालकर, आराम से बैठो!"],
    start: ['आओ बैठो! जो हारेगा, वो चाय बनाएगा!', 'मैंने चलना बाद में सीखा, लूडो पहले!', 'चारपाई कोई नहीं हिलाएगा, समझे?'],
    six: ['छक्का! पासा मेरा नाम जानता है!', 'ये लो! छक्का!', 'सुबह दही-शक्कर खाकर निकला था!'],
    sixo: ['पासे पर जादू-टोना किया है क्या?', 'फिर छक्का? ज़रा हाथ दिखाओ!', 'इतनी क़िस्मत तो मेरी शादी में भी नहीं थी!'],
    three: ['तीन छक्के! लालच बुरी बला है!', 'इतनी क़िस्मत, कि छलक ही गई!'],
    out: ['निकलो बेटा, सड़क देखकर चलना!', 'गाँव से बस निकल चुकी है!'],
    cut: ['घर जाओ {n}, माँ बुला रही है!', 'माफ़ करना {n}! वैसे, दिल से नहीं!', '{n}, वापस जाओ, और आते वक़्त पानी लेते आना!', 'गोटी नहीं काटी, फ़सल काटी है!'],
    ouch: ['अरे! इतनी दूर पैदल चलकर आया था!', 'याद रखूँगा {n}, याद रखूँगा!', 'बेचारी गोटी, उसके भी कुछ सपने थे!', '{n}, आज तुम्हारी चाय बंद!'],
    cuto: ['अरे, {n} ने तो सॉरी भी नहीं बोला!', 'कोई मेरी पगड़ी सँभालो!'],
    home: ['घर पहुँच गई! चूल्हा जलाओ!', 'एक और पार! चाय चढ़ाओ!'],
    homeo: ['{n} तो आख़िरी बस की तरह भाग रहा है!', 'धीरे {n}, हम भी यहीं बैठे हैं!'],
    none: ['इस पासे को डॉक्टर को दिखाओ!', 'चलो, मैं यहीं बैठा हूँ!', 'इस पासे में छक्का है भी या नहीं?'],
    win: ['जीत गया! मिठाई मेरी तरफ़ से!', 'दीवार पर मेरा नाम लिख दो!'],
    wino: ['वाह {n}! एक बाज़ी और हो जाए?', '{n} की जीत! अगली बार अपना पासा लाऊँगा!'],
    slow: ['जल्दी फेंको, चाय ठंडी हो रही है!', 'इतना क्या सोचना? लूडो है, शादी नहीं!'] },
  mr: {
    lamp: ["बंडू, कंदील लाव! फासा दिसत नाहीये!", "अंधार पडला, पण घरी कोणी जायचं नाही!"],
    kite: ["तिळगूळ घ्या, गोड गोड बोला!", "पतंग सांभाळ, मी सोंगटी कापतो!"],
    holi: ["बुरा न मानो, होली है!", "आधी हात धुवा, फासा रंगेल!"],
    eid: ["ईद मुबारक! आधी शीर खुर्मा, मग लुडो!", "ईद मुबारक! आज हरलो तरी हसतच!"],
    ganpati: ["गणपती बाप्पा मोरया! एक मोदक मला ठेवा!", "आरती झाली, आता एक डाव लुडोचा!"],
    diwali: ["शुभ दीपावली! जिंकणाऱ्याला लाडू!", "पणत्या सांभाळून, नीट बसा!"],
    start: ['या बसा! जो हरेल, तो चहा करेल!', 'मी चालायला नंतर शिकलो, लूडो आधी!', 'खाट कोणी हलवायची नाही, कळलं?'],
    six: ['सहा! फाशाला माझं नाव माहीत आहे!', 'हे घ्या! सहा!', 'सकाळी दही-साखर खाऊन निघालो होतो!'],
    sixo: ['फाशावर जादू केली का काय?', 'पुन्हा सहा? जरा हात दाखवा!', 'एवढं नशीब तर माझ्या लग्नातही नव्हतं!'],
    three: ['तीन सहा! अति तिथे माती!', 'नशीब एवढं, की सांडूनच गेलं!'],
    out: ['निघ बाळा, रस्ता बघून चाल!', 'गावातून एसटी सुटली!'],
    cut: ['घरी जा {n}, आई बोलावतेय!', 'माफ करा {n}! म्हणजे, मनापासून नाही!', '{n}, परत जा, आणि येताना पाणी घेऊन या!', 'सोंगटी नाही मारली, पीक कापलं!'],
    ouch: ['अरे! एवढ्या लांबून चालत आलो होतो!', 'लक्षात ठेवीन {n}, लक्षात ठेवीन!', 'बिचारी सोंगटी, तिचीही काही स्वप्नं होती!', '{n}, आज तुमचा चहा बंद!'],
    cuto: ['अरे, {n} तर सॉरीसुद्धा म्हणाले नाहीत!', 'कोणीतरी माझा फेटा धरा!'],
    home: ['घरी पोहोचली! चूल पेटवा!', 'आणखी एक पार! चहा टाका!'],
    homeo: ['{n} तर शेवटच्या एसटीसारखे पळतायत!', 'हळू {n}, आम्हीपण इथेच आहोत!'],
    none: ['या फाशाला डॉक्टरकडे न्या!', 'चला, मी इथेच बसतो!', 'या फाशात सहा आहे तरी का?'],
    win: ['जिंकलो! पेढे माझ्याकडून!', 'भिंतीवर माझं नाव लिहा!'],
    wino: ['वा {n}! अजून एक डाव होऊन जाऊ दे?', '{n} जिंकले! पुढच्या वेळी माझा फासा आणतो!'],
    slow: ['लवकर टाका, चहा थंड होतोय!', 'एवढा काय विचार? लूडो आहे, लग्न नाही!'] },
};

/* चौपाट में जो शब्द और बोल अलग हैं, बस वही; बाक़ी सब ऊपर वाले */
const TXC = {
  en: { colour: 'Your token', gotis: ['Pebble', 'Tamarind seed', 'Button', 'Bangle piece'], roll: 'Tap to throw', again: 'Throw again',
    rules: ['Four cowries are thrown. You move as many squares as there are <b>open</b> shells: 1, 2, 3 or 4.', 'All four face down? That is <b>8</b>!', 'You throw <b>again</b> after a 4 or an 8, after cutting a token, and after getting one home.', 'Tokens start on their own <b>×</b>, go round the outside, then turn in at your <b>arrow</b>, go round the <b>inside</b>, and finish on the <b>× in the middle</b>.', 'Tokens on an <b>×</b> are safe. So are <b>two of the same player</b> together.', 'A cut token starts again. You need the <b>exact number</b> to finish.'] },
  hi: { colour: 'आपकी गोटी', gotis: ['कंकड़', 'इमली का बीज', 'बटन', 'चूड़ी का टुकड़ा'], roll: 'कौड़ियाँ फेंको', again: 'फिर से फेंको',
    rules: ['चार कौड़ियाँ फेंकते हैं। जितनी <b>खुली</b> गिरें, उतने ख़ाने चलो: 1, 2, 3 या 4।', 'चारों उलटी गिरीं? तो सीधे <b>8</b>!', '4 या 8 आए, गोटी काटो या बीच में पहुँचाओ, तो <b>फिर से</b> फेंकने को मिलता है।', 'गोटी अपने <b>×</b> से चलती है, पहले बाहर का चक्कर, फिर अपने <b>तीर</b> से मुड़कर <b>अंदर का चक्कर</b>, और आख़िर में <b>बीच वाला ×</b>।', '<b>×</b> वाले ख़ाने पर गोटी नहीं कटती। <b>एक ही खिलाड़ी की दो गोटियाँ</b> साथ हों तो भी नहीं।', 'कटी हुई गोटी फिर शुरू से चलती है। बीच में पहुँचने के लिए <b>पूरा-पूरा अंक</b> चाहिए।'] },
  mr: { colour: 'तुमची सोंगटी', gotis: ['खडा', 'चिंचोका', 'बटण', 'बांगडीचा तुकडा'], roll: 'कवड्या टाका', again: 'पुन्हा टाका',
    rules: ['चार कवड्या टाकतात. जितक्या <b>उघड्या</b> पडतील, तितकी घरं चाला: 1, 2, 3 किंवा 4.', 'चारही पालथ्या पडल्या? मग थेट <b>8</b>!', '4 किंवा 8 पडले, सोंगटी मारली किंवा मधे पोहोचवली, की <b>पुन्हा</b> टाकायला मिळतं.', 'सोंगटी आपल्या <b>×</b> पासून निघते, आधी बाहेरची फेरी, मग आपल्या <b>बाणा</b>वरून वळून <b>आतली फेरी</b>, आणि शेवटी <b>मधला ×</b>.', '<b>×</b> च्या घरात सोंगटी मरत नाही. <b>एकाच खेळाडूच्या दोन सोंगट्या</b> एकत्र असतील तरी नाही.', 'मेलेली सोंगटी पुन्हा सुरुवातीपासून चालते. मधे पोहोचायला <b>अचूक आकडा</b> लागतो.'] },
};
const SAYC = {
  en: { start: ['Sit down properly, legs crossed! Loser makes the tea.', 'My grandfather won a whole mango tree at this game!', 'Nobody rubs out the chalk, understood?'], six: ['The cowries know my name!', 'Look at that! Throwing again!', 'See? It is all in the wrist!'], sixo: ['Did you put a spell on those cowries?', 'Again? Open your fist, show me!', 'He must sleep with those cowries under his pillow!'], none: ['These cowries need a doctor.', 'I will just sit here, then.'], win: ['I won! Sweets on me!', 'Do not rub out this chalk for a year!'], wino: ['Well played {n}! One more game?', '{n} wins! Next time I bring my own cowries.'], lamp: ['Bandu, light the lantern! I cannot see the chalk!', 'It is getting dark. Nobody go home yet!'], holi: ['Do not mind, it is Holi!', 'Careful, the chalk will turn pink!'], slow: ['Throw them, the tea is getting cold!', 'Thinking so long? Even the hens are asleep!'] },
  hi: { start: ['पालथी मारकर बैठो! जो हारेगा, वो चाय बनाएगा!', 'मेरे दादा ने इसी खेल में आम का पूरा पेड़ जीता था!', 'चॉक कोई नहीं मिटाएगा, समझे?'], six: ['कौड़ियाँ मेरा नाम जानती हैं!', 'ये लो! फिर मेरी बारी!', 'देखा? सब कलाई का कमाल है!'], sixo: ['कौड़ियों पर जादू-टोना किया है क्या?', 'फिर से? ज़रा मुट्ठी खोलकर दिखाओ!', 'ये तो कौड़ियाँ तकिए के नीचे रखकर सोता होगा!'], none: ['इन कौड़ियों को डॉक्टर को दिखाओ!', 'चलो, मैं यहीं बैठा हूँ!'], win: ['जीत गया! मिठाई मेरी तरफ़ से!', 'ये चॉक साल भर कोई नहीं मिटाएगा!'], wino: ['वाह {n}! एक बाज़ी और हो जाए?', '{n} की जीत! अगली बार अपनी कौड़ियाँ लाऊँगा!'], lamp: ['बंडू, लालटेन जला! चॉक दिख नहीं रहा!', 'अँधेरा हो गया, पर घर कोई नहीं जाएगा!'], holi: ['बुरा न मानो, होली है!', 'सँभालकर, चॉक भी गुलाबी हो जाएगा!'], slow: ['जल्दी फेंको, चाय ठंडी हो रही है!', 'इतना मत सोचो, मुर्ग़ियाँ भी सो गईं!'] },
  mr: { start: ['मांडी घालून बसा! जो हरेल, तो चहा करेल!', 'माझ्या आजोबांनी याच खेळात आंब्याचं झाड जिंकलं होतं!', 'खडू कोणी पुसायचा नाही, कळलं का?'], six: ['कवड्यांना माझं नाव माहीत आहे!', 'हे घ्या! परत माझी पाळी!', 'बघितलं? सगळी मनगटाची कमाल!'], sixo: ['कवड्यांवर जादूटोणा केलाय का?', 'परत? जरा मूठ उघडून दाखवा!', 'हा तर कवड्या उशीखाली घेऊन झोपत असेल!'], none: ['या कवड्यांना डॉक्टरकडे न्या!', 'चला, मी बसतो इथेच!'], win: ['जिंकलो! पेढे माझ्याकडून!', 'हा खडू वर्षभर कोणी पुसायचा नाही!'], wino: ['वा {n}! अजून एक डाव होऊन जाऊ दे?', '{n} जिंकले! पुढच्या वेळी माझ्या कवड्या आणतो!'], lamp: ['बंडू, कंदील लाव! खडू दिसत नाहीये!', 'अंधार पडला, पण घरी कोणी जायचं नाही!'], holi: ['बुरा न मानो, होली है!', 'सांभाळून, खडू पण गुलाबी होईल!'], slow: ['टाका लवकर, चहा गार होतोय!', 'एवढा विचार? कोंबड्या पण झोपल्या!'] },
};

/* साँप-सीढ़ी में जो शब्द और बोल अलग हैं। deeds: सीढ़ी या साँप वाले ख़ाने का काम; ख़ाने sidi.js में, इमोजी mokshapat.js में */
const TXS = {
  en: { ends: ['BIRTH', 'MOKSHA'], deeds: { 24: 'Planted a tree', 29: 'Kept water for birds', 35: 'Studied hard', 61: 'Swept the courtyard', 65: 'Shared your food', 78: 'Forgave a friend', 23: 'Slept till noon', 28: 'Threw litter', 30: 'Wasted water', 36: 'Lost your temper', 41: 'Gossiped about others', 64: 'Got greedy', 74: 'Cheated in the game', 91: 'Told a lie', 93: 'On the phone all night', 99: 'Showed off' },
    rules: ['Everyone starts at <b>Birth</b>, square 1. The dice says how many squares you move.', 'A <b>good deed</b> takes you up the ladder.', 'A <b>bad deed</b>, and the snake takes you down.', 'A six gives you <b>another roll</b>. Three sixes in a row and the turn is lost.', 'You need the <b>exact number</b> to reach 100.', 'First to reach <b>Moksha</b>, square 100, wins. This is India\'s own old game, <b>Mokshapat</b>.'] },
  hi: { ends: ['जन्म', 'मोक्ष'], deeds: { 24: 'पेड़ लगाया', 29: 'चिड़ियों को पानी दिया', 35: 'मन लगाकर पढ़ाई की', 61: 'आँगन बुहारा', 65: 'खाना बाँटकर खाया', 78: 'दोस्त को माफ़ किया', 23: 'दोपहर तक सोते रहे', 28: 'रास्ते में कचरा फेंका', 30: 'पानी बर्बाद किया', 36: 'ग़ुस्सा किया', 41: 'पीठ पीछे बुराई की', 64: 'लालच किया', 74: 'खेल में बेईमानी की', 91: 'झूठ बोला', 93: 'रात भर मोबाइल देखा', 99: 'घमंड किया' },
    rules: ['सब <b>जन्म</b> यानी ख़ाना 1 से चलते हैं। पासे पर जितना आए, उतने ख़ाने आगे।', '<b>अच्छा काम</b> किया, तो सीढ़ी से ऊपर।', '<b>बुरा काम</b> किया, तो साँप नीचे ले आएगा।', 'छक्का आए तो <b>फिर से</b> पासा। लगातार तीन छक्के आए तो बारी गई।', '100 पर पहुँचने के लिए <b>पूरा-पूरा अंक</b> चाहिए।', 'जो सबसे पहले <b>मोक्ष</b> यानी ख़ाना 100 पर पहुँचा, वही जीता। यह भारत का अपना पुराना खेल <b>मोक्षपट</b> है।'] },
  mr: { ends: ['जन्म', 'मोक्ष'], deeds: { 24: 'झाड लावलं', 29: 'पक्ष्यांना पाणी ठेवलं', 35: 'मन लावून अभ्यास केला', 61: 'अंगण झाडलं', 65: 'जेवण वाटून खाल्लं', 78: 'मित्राला माफ केलं', 23: 'दुपारपर्यंत झोपून राहिले', 28: 'रस्त्यात कचरा टाकला', 30: 'पाणी वाया घालवलं', 36: 'राग केला', 41: 'पाठीमागे वाईट बोलले', 64: 'हाव केली', 74: 'खेळात लबाडी केली', 91: 'खोटं बोलले', 93: 'रात्रभर मोबाइल बघितला', 99: 'गर्व केला' },
    rules: ['सगळे <b>जन्म</b> म्हणजे घर 1 पासून निघतात. फाशावर जितके पडतील, तितकी घरं पुढे.', '<b>चांगलं काम</b> केलं, की शिडीने वर.', '<b>वाईट काम</b> केलं, की साप खाली आणतो.', 'सहा पडला की <b>पुन्हा</b> फासा. सलग तीन वेळा सहा पडला की पाळी जाते.', '100 वर पोहोचायला <b>अचूक आकडा</b> लागतो.', 'जो सर्वात आधी <b>मोक्ष</b> म्हणजे घर 100 वर पोहोचेल, तो जिंकला. हा भारताचाच जुना खेळ, <b>मोक्षपट</b>.'] },
};
const SAYS = {
  en: { start: ['Come, sit! Loser makes the tea.', 'My grandmother taught me this game, and never let me win!', 'Do good deeds, or meet my snakes!'], eid: ['Eid Mubarak! Sheer khurma first, snakes later!', 'Eid Mubarak! Today I will even lose with a smile!'], ganpati: ['Ganpati Bappa Morya! Leave me one modak!', 'After the aarti, one round of snakes and ladders!'], slow: ['Roll it, the tea is getting cold!', 'Do not be afraid, the snakes are asleep!'],
    ladder: ['See? Good deeds always pay!', 'Up I go! Send my tea upstairs!', 'My mother will be so proud!'], laddero: ['{n} takes the ladder, and we take the stairs!', 'Wah {n}! Say hello to the clouds!', 'Good deeds, {n}? Since when?'], snake: ['Who left this snake here?', 'I was only joking, snake ji!', 'All that climbing for nothing!'], snakeo: ['{n}, the snake was waiting only for you!', 'Slide down {n}, it is free of charge!', '{n}, now you know why mother scolds!'] },
  hi: { start: ['आओ बैठो! जो हारेगा, वो चाय बनाएगा!', 'ये खेल दादी ने सिखाया था, और कभी जीतने नहीं दिया!', 'अच्छे काम करना, वरना साँप तैयार बैठे हैं!'], eid: ['ईद मुबारक! पहले शीर ख़ुरमा, फिर साँप-सीढ़ी!', 'ईद मुबारक! आज हारूँगा भी तो हँसकर!'], ganpati: ['गणपति बप्पा मोरया! एक मोदक मेरे लिए छोड़ना!', 'आरती हो गई, अब एक बाज़ी साँप-सीढ़ी!'], slow: ['जल्दी फेंको, चाय ठंडी हो रही है!', 'डरो मत, साँप अभी सो रहे हैं!'],
    ladder: ['देखा? अच्छे काम का फल मीठा!', 'मैं चला ऊपर! चाय वहीं भेज देना!', 'आज माँ बहुत ख़ुश होगी!'], laddero: ['{n} सीढ़ी से, और हम पैदल!', 'वाह {n}! बादलों को मेरा नमस्ते कहना!', '{n} और अच्छे काम? कब से?'], snake: ['ये साँप यहाँ किसने छोड़ा?', 'साँप जी, मैं तो मज़ाक़ कर रहा था!', 'सारी चढ़ाई पानी में गई!'], snakeo: ['{n}, साँप बस तुम्हारी ही राह देख रहा था!', 'फिसलो {n}, इसका कोई टिकट नहीं!', '{n}, अब समझे, माँ क्यों डाँटती है?'] },
  mr: { start: ['या बसा! जो हरेल, तो चहा करेल!', 'हा खेळ आजीने शिकवला, पण कधी जिंकू दिलं नाही!', 'चांगली कामं करा, नाहीतर साप तयार बसलेत!'], eid: ['ईद मुबारक! आधी शीर खुर्मा, मग सापशिडी!', 'ईद मुबारक! आज हरलो तरी हसतच!'], ganpati: ['गणपती बाप्पा मोरया! एक मोदक मला ठेवा!', 'आरती झाली, आता एक डाव सापशिडीचा!'], slow: ['लवकर टाका, चहा थंड होतोय!', 'घाबरू नका, साप अजून झोपलेत!'],
    ladder: ['बघितलं? चांगल्या कामाचं फळ गोड!', 'मी चाललो वर! चहा तिकडेच पाठवा!', 'आज आई खूश होणार!'], laddero: ['{n} शिडीने, आणि आम्ही पायी!', 'वा {n}! ढगांना माझा नमस्कार सांगा!', '{n} आणि चांगली कामं? कधीपासून?'], snake: ['हा साप इथे कोणी सोडला?', 'सापराव, मी तर गंमत करत होतो!', 'सगळी चढण पाण्यात गेली!'], snakeo: ['{n}, साप फक्त तुमचीच वाट बघत होता!', 'घसरा {n}, याला तिकीट नाही!', '{n}, आता कळलं, आई का रागावते?'] },
};
