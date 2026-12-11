/* SocialPost – interface words (Ελληνικά / English) and the AI caption instructions. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SPText = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const L = {
    el: {
      done: 'Έτοιμο', revert: 'Επαναφορά', revertHint: 'Όπως ήταν όταν την άνοιξες', zoomIn: 'Μεγέθυνση', zoomOut: 'Σμίκρυνση', actual: '100%',
      pinchHint: 'Τσίμπημα στο trackpad = zoom · δύο δάχτυλα = μετακίνηση · διπλό κλικ = Προσαρμογή ↔ 100%',
      straighten: 'Ίσιωμα', sameCropGroup: 'Ίδια κοπή σε όλη την ομάδα', cropGroupHint: 'Ίδιο μέγεθος για όλη την ομάδα (carousel).',
      tileSize: 'Μέγεθος', photosWord: 'Φωτογραφίες', preview: 'Προεπισκόπηση', mobile: 'Κινητό', desktop: 'Υπολογιστής',
      igPost: 'Instagram', igProfile: 'Instagram προφίλ', fbPost: 'Facebook', ggPost: 'Google', all: 'Όλα', more: 'περισσότερα', seeMore: 'Δες περισσότερα',
      like: 'Μου αρέσει', comment: 'Σχόλιο', share: 'Κοινοποίηση', newBadge: 'ΝΕΟ', previewNote: 'Κοντινή απομίμηση, όχι το ίδιο το Instagram/Facebook.',
      greekLine: 'Ελληνική γραμμή', altText: 'Alt text (κρυφή περιγραφή για SEO)', keywords: 'Υπηρεσίες / λέξεις-κλειδιά', city: 'Πόλη (αγγλικά / ελληνικά)',
      greekDefault: 'Ελληνική γραμμή από προεπιλογή',
      renameTip: 'Διπλό κλικ για να αλλάξεις τον τίτλο (Enter = OK, Esc = άκυρο)', clientTip: 'Ο πελάτης από το λογότυπο · μπαίνει στο post («for …» και #…) · άδειο = χωρίς πελάτη · διπλό κλικ για αλλαγή', clientPh: 'Πελάτης',
      // videos (Reels) and music
      reelN: d => `Reel · ${d}`, reelSub: d => `1 βίντεο · Reel 9:16 · ${d}`, reelBadge: '▶ Reel', reelOnly: 'Instagram / Facebook Reels',
      vTrim: '✂ Κόψε · εξώφυλλο', vSoundOn: '🔊 Με ήχο', vSoundOff: '🔇 Χωρίς ήχο', vSoundTip: 'Ο ήχος του ίδιου του βίντεο', vMusicBtn: '🎵 Μουσική',
      vHint: 'Διπλό κλικ για μεγάλη προβολή (κόψιμο αρχής/τέλους, εξώφυλλο, χρώματα, μουσική). Space = παίζει.',
      vPrep: 'Ετοιμάζω το βίντεο', vNeedTitle: 'Για τα βίντεο', vNeedText: 'Το app χρειάζεται ένα δωρεάν εργαλείο για βίντεο (ffmpeg, περίπου 25 MB). Κατεβαίνει μία φορά και μένει στον υπολογιστή.',
      vGet: 'Κατέβασε', vGetting: 'Κατεβάζει το εργαλείο για βίντεο…', vGetErr: 'Δεν κατέβηκε το εργαλείο για βίντεο: ',
      vOwnGroup: 'Τα βίντεο μπαίνουν σε δική τους ομάδα (Reel).', vOneVideo: 'Ένα Reel έχει ένα βίντεο, χωρίς φωτογραφίες.',
      vTooShort: 'Το βίντεο είναι πολύ μικρό: χρειάζονται τουλάχιστον 3 δευτερόλεπτα.', vTooLong: 'Μέχρι 3 λεπτά: κράτησα τα πρώτα 3 (αλλάζει στη μεγάλη προβολή).',
      vBadFile: 'Δεν διαβάζεται το βίντεο: ', vNotReady: 'Το βίντεο ετοιμάζεται ακόμα…', vRendering: 'Φτιάχνω το Reel', vRenderErr: 'Δεν έγινε το Reel: ',
      vTooBig: 'Το Reel βγήκε πολύ μεγάλο για το cloud: κόψε το λίγο πιο μικρό.',
      vFrom: (a, b, n) => `✂ Από ${a} έως ${b} · ${n} δευτ.`, vBeforeAfter: 'Πριν / Μετά', vSetCover: '📷 Αυτό το καρέ = εξώφυλλο', vCoverMark: '📷 εξώφυλλο',
      vCoverLbl: 'Εξώφυλλο', vCoverInfo: t => `Καρέ ${t} · στο προφίλ κόβεται 3:4`, vHdr: 'iPhone HDR → κανονικά χρώματα (SDR) · 1080×1920', vSdr: f => `1080×1920 · ${f} fps`,
      vSoundLbl: '🔊 Ήχος βίντεο', vMixPill: (m, v) => `Μουσική ${m}% · ήχος ${v}%`, vFade: '↘ Σβήνει στο τέλος', vFadeTip: 'Η μουσική χαμηλώνει ομαλά στο τέλος του βίντεο',
      vMusicPick: '🎵 Μουσική ▾', vAddMusic: '＋ Πρόσθεσε μουσική', vSoundYes: '🔊 Ήχος βίντεο: ναι', vSoundNo: '🔇 Ήχος βίντεο: όχι', vNoAudio: 'Το βίντεο δεν έχει ήχο',
      vLane: '🎵 Μουσική', vLaneFrom: (n, s) => `♫ ${n} · από ${s}`, vHandleTip: 'Σύρε τα κίτρινα: κόβεις αρχή και τέλος · κλικ στα καρέ = πας εκεί',
      vLaneTip: 'Σύρε την πράσινη μπάρα: διαλέγεις ποιο κομμάτι του τραγουδιού παίζει', vMixTip: 'Αριστερά = μόνο ο ήχος του βίντεο · δεξιά = μόνο μουσική',
      vPlayTip: 'Space = παίζει / σταματά · ← → = 1 δευτ.', vCoverTip: 'Βάζει το καρέ της λευκής γραμμής για εξώφυλλο (αλλιώς το διαλέγει το Instagram)',
      igReel: 'Instagram Reel', fbReel: 'Facebook Reel', vFeed: 'Και στο feed', vFeedTip: 'Το Reel φαίνεται και στο προφίλ/feed, όχι μόνο στην καρτέλα Reels',
      vPrivTip: 'Τα βίντεο δεν μπαίνουν στο website σου: το #private μπαίνει μόνο του', vNoAlt: 'Τα Reels δεν έχουν alt text · το AI διαβάζει 6 καρέ του βίντεο',
      inCloudTip: 'Στο cloud: το βλέπει και το κινητό, ανεβαίνει και με τον υπολογιστή κλειστό.', notCloudTip: 'Δεν ανέβηκε ακόμα στο cloud: είναι μόνο σε αυτόν τον υπολογιστή.',
      notUpYet: 'δεν ανέβηκε ακόμα', onlyHere: 'Μόνο σε αυτόν τον υπολογιστή – το κινητό δεν το βλέπει ακόμα',
      syncFailPill: w => `Δεν ανέβηκε στο cloud · ξαναδοκιμάζει ${w}`, syncFailShort: w => `Δεν ανέβηκε · ξανά ${w}`, syncFailTip: e => `${e}\nΠάτα για να δοκιμάσει τώρα.`,
      phoneChanged: n => `Αλλαγές από το κινητό: ${n}`, schedule: 'πρόγραμμα',
      phoneLost: (f, n) => `Δεν μπήκε από το κινητό: ${f} στο «${n}» – το άλλαξες εδώ αργότερα.`, fldNames: { text: 'κείμενο', textEl: 'ελληνική γραμμή', hashtags: 'hashtags', private: '🔒', platforms: 'Instagram / Facebook', time: 'ώρα' },
      closeUpTitle: 'Τελειώνω το ανέβασμα στο cloud…', closeUpHint: 'Το SocialPost κλείνει μόνο του μόλις τελειώσει.',
      closeUpFail: e => `Δεν ανέβηκε: ${e}`, retryNow: 'Δοκίμασε ξανά', closeNoUp: 'Κλείσε χωρίς ανέβασμα',
      mSetTitle: 'Μουσική για τα Reels', mOnPhone: 'στο κινητό', mGoingUp: 'ανεβαίνει…', mPhoneTip: 'Τα δικά σου MP3 πάνε στο ιδιωτικό σου repo, για το κινητό.',
      vFixLbl: 'Διόρθωση βίντεο:', vStab: 'Σταθεροποίηση', vSpeed: 'Ταχύτητα', vGrain: 'Λιγότερος κόκκος', vNoise: 'Λιγότερος θόρυβος μηχανών',
      vStabTip: 'Όταν το κινητό τρέμει στο χέρι: το βίντεο βγαίνει σταθερό (κόβει λίγο τις άκρες). Γίνεται στο τελικό Reel, όταν μπει στην ουρά.',
      vSpeedTip: 'Ένα μεγάλο βίντεο της μηχανής γίνεται πιο σύντομο (1.5×, 2×), ή αργή κίνηση (0.5×). Ο ήχος του βίντεο ακολουθεί, η μουσική όχι.',
      vGrainTip: 'Για σκοτεινά βίντεο: λιγότερος κόκκος / θόρυβος στην εικόνα. Γίνεται στο τελικό Reel.',
      vNoiseTip: 'Καθαρίζει τον σταθερό θόρυβο (μηχανές, κλιματιστικό) από τον ήχο του βίντεο. Γίνεται στο τελικό Reel.',
      vInFinal: 'στο τελικό Reel', vFinalTip: 'Αυτές οι διορθώσεις δεν φαίνονται εδώ· γίνονται στο τελικό Reel, όταν μπει στην ουρά.',
      vFill: 'Γέμισμα 9:16', vWhole: 'Όλο το βίντεο', vBg_blur: 'Θολό φόντο', vBg_white: 'Λευκό', vBg_black: 'Μαύρο',
      vFillTip: 'Γεμίζει την οθόνη και διαλέγεις ποιο κομμάτι κρατάς (σύρσιμο, ζουμ, ίσιωμα).',
      vWholeTip: 'Για οριζόντια βίντεο: φαίνεται ολόκληρο. Πάνω-κάτω γεμίζει με θολό φόντο του ίδιου βίντεο (ή λευκό / μαύρο).',
      vWholeHint: 'Όλο το βίντεο φαίνεται στη μέση· πάνω και κάτω το φόντο που διάλεξες.',
      vRotTip: 'Γυρίζει το βίντεο 90° δεξιά, αν βγήκε στο πλάι (το κινητό δεν γύρισε).', vRotating: 'Γυρίζω το βίντεο',
      vFbLong: 'Facebook: πάνω από 90 δευτ. ανεβαίνει ως κανονικό βίντεο', reelsWord: 'Reels', vOrigAudio: 'Πρωτότυπος ήχος', follow: 'Ακολούθησε', likeIg: 'Μ’ αρέσει',
      mTitle: '🎵 Μουσική για το Reel', mHappy: '😊 Χαρούμενες', mPro: '💼 Επαγγελματικές', mMine: '📁 Οι μουσικές μου', mNone: 'Χωρίς μουσική', mNoneSub: 'μόνο ο ήχος του βίντεο',
      mOwn: 'Οι μουσικές του app είναι δικές σου: ελεύθερες για εμπορική χρήση, χωρίς αναφορά.', mFoot: 'Ακούς το ▶ εδώ· μετά παίζει πάνω στο βίντεο', mChoose: 'Διάλεξε',
      mAddMp3: '＋ Πρόσθεσε MP3…', mAddTip: 'Ανοίγει κατευθείαν τον φάκελο Λήψεις', mNewDl: (n, w) => `Νέο στις Λήψεις: ${n} · ${w}`, mAdd: '＋ Πρόσθεσε',
      mGetFree: 'Κατέβασε δωρεάν μουσική', mMetaSub: '14.000+ κομμάτια · θέλει σύνδεση με το Facebook σου · μόνο για Facebook / Instagram',
      mPixSub: 'δωρεάν λογαριασμός · χωρίς αναφορά', mLinkTip: 'Ανοίγει τη σελίδα στον browser σου. Κατεβάζεις το MP3 από εκεί και γυρνάς εδώ.',
      mHappyLink: '😊 Χαρούμενες ↗', mProLink: '💼 Επαγγελματικές ↗', mRemove: 'Βγάλε τη από τη λίστα', mAlready: 'Αυτή η μουσική είναι ήδη στη λίστα (δεν μπήκε δεύτερη φορά).', mAddedSome: (n, d) => `Μπήκαν ${n} · ${d} ήταν ήδη στη λίστα.`, mGonePhone: n => n === 1 ? 'Μια μουσική διαγράφηκε από το κινητό και βγήκε και από εδώ (Αναίρεση για να μείνει).' : `${n} μουσικές διαγράφηκαν από το κινητό και βγήκαν και από εδώ (Αναίρεση για να μείνουν).`, mFrom: s => `από ${s} · MP3`, mMp3: 'MP3',
      mEmpty: 'Δεν έχεις δικές σου μουσικές ακόμα.', mSrcTip: 'Από πού είναι, για να ξέρεις την άδεια', agoNow: 'μόλις τώρα', agoMin: n => `πριν ${n} λεπτ${n === 1 ? 'ό' : 'ά'}`, agoHour: n => `πριν ${n} ώρ${n === 1 ? 'α' : 'ες'}`,
      mHappyN: n => `Χαρούμενο ${n}`, mProN: n => `Επαγγελματικό ${n}`, mAdded: 'Η μουσική μπήκε στη λίστα σου.',
      trh1: 'ζωηρό · ρυθμικό', trh2: 'ηλιόλουστο · μαρίμπα', trh3: 'γκρουβ · πιάνο', trh4: 'χορευτικό',
      trp1: 'ήρεμο · σταθερό', trp2: 'καθαρό · μοντέρνο', trp3: 'ζεστό · πιάνο με μελωδία', trp4: 'δυναμικό · μπροστά',
      privateLbl: '🔒 Όχι στο website', privateTip: 'Δεν μπαίνει στην ιστοσελίδα σου: προστίθεται το #private στο τέλος', privateBadge: 'Όχι στο website (#private)',
      fixText: '✏ Διόρθωσε κείμενο', takeDown: '⤓ Κατέβασε το post', fbNow: 'Αλλάζει αμέσως, όταν πατήσεις «Αποθήκευση».', fbNowPhone: 'Αλλάζει σε ~1 λεπτό, όταν πατήσεις «Αποθήκευση».',
      igNoEdit: 'Το Instagram δεν αφήνει εφαρμογές να αλλάζουν κείμενο. Πάτα «Αντιγραφή και άνοιγμα»: ανοίγει το post, εσύ πατάς ⋯ → Επεξεργασία → κρατάς το δάχτυλο → Επικόλληση.',
      copyOpenIg: '📋 Αντιγραφή και άνοιγμα Instagram', saveFb: 'Αποθήκευση στο Facebook', fbSaved: 'Το κείμενο άλλαξε στο Facebook.', copied: 'Αντιγράφηκε. Στο Instagram: ⋯ → Επεξεργασία → Επικόλληση.',
      editErr: 'Δεν άλλαξε: ', downFrom: n => `Από πού να κατέβει το «${n}»;`, downBtn: '⤓ Κατέβασε', downDone: 'Το post κατέβηκε.', downErr: 'Δεν κατέβηκε: ',
      downWarn: 'Αυτό δεν αναιρείται. Το post μένει στο «Ανέβηκαν» με την ένδειξη «κατέβηκε», και μπορείς να το ξαναβάλεις στην ουρά.',
      downMark: d => `⤓ κατέβηκε · ${d}`, downPending: '⤓ κατεβαίνει…', againQueue: '☁ Ξανά στην ουρά', againDone: 'Μπήκε στις Φωτογραφίες, έτοιμο για αλλαγές και ουρά.',
      againTip: 'Μπαίνει ξανά στις Φωτογραφίες ως νέα ομάδα, για αλλαγές και ουρά', downloading: 'Κατεβάζει τις φωτογραφίες…', fbPending: 'Το Facebook αλλάζει σε ~1 λεπτό.',
      fromPhone: 'από το κινητό', fromPhoneTip: 'Μπήκε στην ουρά από το κινητό', phoneCloudTip: 'Μπήκε στην ουρά από το κινητό και είναι στο cloud',
      tabPosted: 'Ανέβηκαν', postedCount: n => `${n} post${n === 1 ? '' : 's'} · το πιο πρόσφατο πρώτο`, searchPh: 'Αναζήτηση (π.χ. JET24, stickers)', noPosted: 'Δεν έχει ανέβει τίποτα ακόμα. Ό,τι ανεβαίνει έρχεται εδώ, με την ημερομηνία και την ώρα του.',
      noMatch: 'Δεν βρέθηκε τίποτα.', postedOn: d => `Ανέβηκε ${d}`, textWord: 'Κείμενο', openIg: 'Άνοιξε στο Instagram ↗', openFb: 'Άνοιξε στο Facebook ↗',
      linkErr: 'Δεν βρέθηκε ο σύνδεσμος του post· άνοιξε η σελίδα του λογαριασμού.', loadingN: 'Φορτώνει', uploading: 'Ανεβαίνει στο cloud',
      upPhoto: (a, b) => `Φωτογραφία ${a} από ${b} · μην κλείσεις τον υπολογιστή ακόμα`, upQueue: 'Ουρά και πρόγραμμα · σχεδόν τελείωσε', upMusic: (a, b) => `Μουσική για το κινητό · ${a} από ${b}`, preparing: 'Ετοιμάζει φωτογραφίες',
      dtTime: 'Ώρα', dtCancel: 'Άκυρο', dtPast: 'Η ώρα αυτή έχει περάσει', dtPrev: 'Προηγούμενος μήνας', dtNext: 'Επόμενος μήνας', pickTip: 'Πάτα για να αλλάξεις μέρα και ώρα',
      daysMin: ['Κυ', 'Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα'], slotDayTip: 'Μέρα του αυτόματου προγράμματος', glossTitle: 'Λεξικό όρων', glossHelp: 'Η λέξη που γράφεις εσύ στη σημείωση → η σωστή λέξη που θα γράφει το AI στα αγγλικά και στα ελληνικά.', glossMine: 'Η λέξη σου', glossMineTip: 'Μπορείς να βάλεις πολλές λέξεις χωρισμένες με κόμμα, π.χ. cut out, cutout', glossEn: 'Αγγλικά (σωστό)', glossEl: 'Ελληνικά (σωστό)', glossAdd: 'Νέος όρος', glossDel: 'Σβήσε τον όρο', glossLine: 'Λεξικό:', glossLineTip: 'Όροι από το Λεξικό (Ρυθμίσεις) που βρέθηκαν στη σημείωση',
      quickLook: 'Space = γρήγορη ματιά · Enter = επεξεργασία',
      tabStyle: 'Στυλ', nextPost: 'Επόμενο', openBig: 'Άνοιξε μεγάλη', backToGroup: 'Πίσω στην ομάδα', colorsTab: 'Χρώματα', cropTab: 'Κοπή',
      sharp: 'Ευκρίνεια', prev: 'Προηγ.', next: 'Επόμ.', styleLbl: 'Στυλ', noStyle: 'Χωρίς στυλ', autoOnOpen: 'Αυτόματα στο άνοιγμα',
      corrections: 'Διορθώσεις', sameColorsGroup: 'Ίδια χρώματα σε όλη την ομάδα', styleTitle: n => `Στυλ: «${n}»`,
      styleHelp: 'Διάλεξε 1–3 φωτογραφίες που σου αρέσουν. Κάθε νέα φωτογραφία διορθώνεται χωριστά ώστε να μοιάζει με αυτές, όποιο φως κι αν είχε.',
      favs: 'Οι αγαπημένες σου ★', addFavHint: 'Πρόσθεσε φωτογραφία που σου αρέσει', favFromPhoto: '★ Βάλε στις αγαπημένες του στυλ',
      autoNew: 'Βάλε αυτόματα χρώματα και στυλ σε νέες φωτογραφίες', learnLbl: 'Κράτα και τις αλλαγές μου από τα sliders (μαθαίνει)',
      strength: 'Ένταση στυλ', newStyle: '＋ Νέο στυλ', renameStyle: 'Μετονομασία', deleteStyle: 'Σβήσε στυλ', asTaken: 'Όπως βγήκαν', withStyle: 'Με το στυλ',
      styleApplied: n => `στυλ «${n}»`, theme: 'Θέμα', light: 'Ανοιχτό', dark: 'Σκούρο', learned: 'Έμαθε', noFavs: 'Πρόσθεσε τουλάχιστον μία αγαπημένη φωτογραφία. Μέχρι τότε μπαίνουν μόνο τα αυτόματα χρώματα.',
      defaultStyle: 'Το στυλ μου', newStyleName: n => `Στυλ ${n}`, recentHint: 'Οι τελευταίες φωτογραφίες σου, με και χωρίς το στυλ.', favAdded: 'Μπήκε στις αγαπημένες του στυλ.',
      applyStyle: 'Αυτόματα + στυλ', userOnTop: 'Τα sliders μπαίνουν πάνω από το στυλ.', reset: 'Μηδένισε', fit: 'Προσαρμογή',
      tabCal: 'Ημερολόγιο', qvWeek: 'Εβδομάδα', qvMonth: 'Μήνας', qvPosted: 'Ανεβασμένες', prevTip: 'Πίσω', nextTip: 'Μπροστά', todayBtn: 'Σήμερα', dayAll: '✕ Όλες', dayNone: 'Τίποτα αυτή τη μέρα.', waitingN: n => `Περιμένουν να ανέβουν · ${n}`, schedLinkPc: s => `Πρόγραμμα: ${s}`, noSlots: 'καμία μέρα', openPost: 'Άνοιξε', newPost: 'Νέα ανάρτηση', recentUp: 'Ανέβηκαν πρόσφατα', allGo: 'Όλες ›', tabPhotos: 'Φωτογραφίες', tabQueue: 'Ουρά αναρτήσεων', tabSettings: 'Ρυθμίσεις',
      cloudOn: 'Cloud ουρά ενεργή', cloudOff: 'Cloud δεν έχει ρυθμιστεί', cloudPending: 'Αλλαγές για ανέβασμα',
      undo: 'Αναίρεση (Cmd/Ctrl+Z)', redo: 'Επανάληψη (Shift+Cmd/Ctrl+Z)',
      addPhotos: 'Φωτογραφίες ή βίντεο', groupsHint: 'Ομάδες (1 ομάδα = 1 post)', ungrouped: 'Χωρίς ομάδα',
      photosN: n => `${n} φωτογραφ${n === 1 ? 'ία' : 'ίες'}`, dropHere: 'Ρίξε φωτογραφίες εδώ ή πάτα «Πρόσθεσε φωτογραφίες». Κάθε φορά που ρίχνεις φωτογραφίες μαζί, γίνονται μία ομάδα.',
      beforeAfter: 'Πριν | Μετά', before: 'Πριν', after: 'Μετά',
      reorderHint: 'Σύρε για αλλαγή σειράς στο carousel. Διπλό κλικ για μεγάλη προβολή (χρώματα και κοπή). Δεξί κλικ για επιλογές.',
      autoAll: 'Αυτόματα χρώματα σε όλη την ομάδα', sameCrop: 'Ίδια κοπή σε όλες', copyFirst: 'Αντιγραφή χρωμάτων από την 1η',
      bright: 'Φωτεινότητα', contrast: 'Αντίθεση', warmth: 'Ζεστασιά', sat: 'Κορεσμός', resetColors: 'Μηδένισε χρώματα',
      appliesTo: n => n > 1 ? `Αλλαγές σε ${n} επιλεγμένες` : 'Αλλαγές στην επιλεγμένη',
      selectPhoto: 'Διάλεξε φωτογραφία για χρώματα',
      yourNote: 'Η σημείωσή σου', notePh: 'π.χ. gold foil stickers, kiss-cut',
      writeCaption: 'Γράψε caption', writing: 'Γράφει…', bilingual: 'Ελληνική γραμμή', caption: 'Caption', hashtags: 'Hashtags',
      post: 'Ανάρτηση', when: 'Πότε', nextSlot: 'Επόμενη κενή θέση', manualTime: 'Δική μου ώρα',
      toQueue: 'Στην ουρά', updateQueue: 'Ενημέρωσε στην ουρά', inQueue: 'Στην ουρά',
      dupTitle: n => `Ίδια με ${n} παλιά φωτογραφία/ες`, newPhoto: 'Νέα φωτογραφία', seeThem: 'Δες τις',
      // menu
      mkGroup: n => `Κάνε ομάδα (${n})`, addToGroup: 'Βάλε σε ομάδα…', ungroup: 'Βγάλε από την ομάδα',
      autoColors: 'Αυτόματα χρώματα', remove: 'Βγάλε', rename: 'Μετονομασία ομάδας', splitGroup: 'Σπάσε την ομάδα',
      deleteGroup: 'Βγάλε την ομάδα', pickGroup: 'Διάλεξε ομάδα',
      // crop
      cropTitle: 'Κοπή', zoom: 'Μεγέθυνση', resetCrop: 'Κέντρο',
      cropHint: 'Σύρε πάνω στη φωτογραφία για να μετακινήσεις το πλαίσιο. Ό,τι είναι μέσα στο πλαίσιο ανεβαίνει.',
      // queue
      weekThis: 'Αυτή την εβδομάδα', weekNext: 'Την άλλη εβδομάδα', emptySlot: 'κενή θέση', emptyShort: 'κενή',
      waiting: 'Επόμενες σε αναμονή', posted: 'ανέβηκε', failed: 'απέτυχε', queuedLocal: 'τοπικά', queuedCloud: 'στο cloud',
      edit: 'Επεξεργασία', unqueue: 'Βγάλε από την ουρά', retry: 'Ξαναδοκίμασε', syncNow: 'Ανέβασε στο cloud', syncing: 'Ανεβαίνει…',
      refresh: 'Έλεγξε τι ανέβηκε', autoSchedule: 'Αυτόματο πρόγραμμα', perWeek: n => `${n} αναρτήσεις / εβδομάδα`,
      addSlot: 'Πρόσθεσε ώρα', dupCheck: 'Έλεγχος για διπλά', dupWarn: 'Προειδοποίηση για φωτογραφίες που ανέβηκαν ήδη',
      historyN: n => `Ιστορικό: ${n} φωτογραφίες`, fetchIg: 'Φέρε τις παλιές από Instagram', fetching: 'Φέρνει…',
      days: ['Κυρ', 'Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ'],
      noQueue: 'Η ουρά είναι άδεια. Φτιάξε μια ομάδα στις Φωτογραφίες και πάτα «Στην ουρά».',
      // settings
      setNavBasic: 'Βασικά', setNavConn: 'Συνδέσεις', setGeneral: 'Γενικά', setGeneralSub: 'Γλώσσα, εμφάνιση και έλεγχος για φωτογραφίες που ανέβηκαν ήδη.',
      setAi: 'AI και κείμενα', setAiSub: 'Το κλειδί του Gemini και ό,τι μπαίνει σε κάθε λεζάντα.', aiKeyTitle: 'Google Gemini – κλειδί και μοντέλο', aiTextsTitle: 'Για τα κείμενα',
      setGlossSub: 'Η λέξη που γράφεις εσύ → η σωστή λέξη που θα γράφει το AI.', setMusicSub: 'Τα τραγούδια της εφαρμογής και τα δικά σου MP3 (πάνε και στο κινητό).',
      setMeta: 'Instagram & Facebook', setMetaSub: 'Σύνδεση με τη σελίδα σου.',
      setGoogle: 'Google', setGoogleSub: 'Η ίδια ανάρτηση ανεβαίνει και στο προφίλ της επιχείρησης στο Google (Αναζήτηση και Χάρτες). Γίνεται μία φορά.',
      gTitle: 'Σύνδεση με το Google Business Profile', gS1: 'Το αρχείο της Google (JSON)', gS1h: 'Αυτό που κατέβασες από το Google Cloud → Clients (Desktop app). Μένει κρυπτογραφημένο μόνο σε αυτόν τον υπολογιστή.', gS1b: 'Διάλεξε αρχείο…', gS1ok: p => `✓ Αρχείο${p ? ' · ' + p : ''}`,
      gS2: 'Σύνδεση με Google', gS2h: 'Ανοίγει η σελίδα της Google στον browser. Αν δεις «Google hasn\'t verified this app», πάτα Advanced → Go to SocialPost.', gS2b: 'Σύνδεση με Google', gS2wait: 'Περιμένω τη Google στον browser…', gS2ok: e => `✓ ${e || 'Συνδεδεμένο'}`,
      gS3: 'Η επιχείρηση', gS3h: 'Σε ποιο προφίλ ανεβαίνουν οι αναρτήσεις.', gS3none: 'Δεν βρέθηκε προφίλ επιχείρησης σε αυτόν τον λογαριασμό Google.', gS3ok: x => `✓ ${x}`,
      gS4: 'Στο cloud', gS4h: 'Για να ανεβαίνει και όταν ο υπολογιστής είναι κλειστός (όπως με το Meta).', gS4b: 'Στείλε στο cloud', gS4ok: '✓ Έτοιμο: το αυτόματο ανέβασμα ανεβάζει και στο Google', gS4need: 'Πρώτα το Cloud (GitHub) στις Ρυθμίσεις → Cloud και κινητό.',
      gOff: 'Αποσύνδεση', gOffDone: 'Αποσυνδέθηκε από τη Google', gLock: '🔒 Κανένας κωδικός δεν γράφεται εδώ· η άδεια δίνεται στη σελίδα της Google.',
      gHow: 'Πώς ανεβαίνει στο Google', gNoTags: 'Χωρίς hashtags στο Google', gNoTagsH: '(εκεί δεν μετράνε)', gCta: 'Κουμπί κάτω από την ανάρτηση', gCall: '📞 Κάλεσε', gWeb: 'Μάθε περισσότερα', gNone: 'Κανένα',
      gCallH: 'Ο αριθμός από το προφίλ σου στο Google.', gWebH: u => `Ανοίγει το ${u || 'site σου'}.`, gNoneH: 'Μόνο φωτογραφία και κείμενο.',
      gDiff: 'Τι κάνει το Google διαφορετικά', gD1: 'Παίρνει μία φωτογραφία: την πρώτη της ανάρτησης.', gD2: 'Το κείμενο μέχρι 1.500 χαρακτήρες· αν είναι μεγαλύτερο, κόβεται στο τέλος μιας πρότασης.', gD3: 'Βίντεο (Reels) δεν ανεβαίνουν στο Google· μόνο φωτογραφίες.',
      gOne: n => `Στο Google ανεβαίνει μόνο η 1η φωτογραφία από τις ${n}.`, gLocked: 'Google κλειστό λόγω 🔒', gNoReel: 'Τα βίντεο δεν ανεβαίνουν στο Google', gErr: 'Google: ', gNow: 'Αλλάζει κι εκεί αμέσως', openGg: 'Άνοιξε στο Google', ggAdd: 'Ανέβασέ το και στο Google', ggTitle: x => `Και στο Google: ${x}`, ggOneOf: n => `Ανεβαίνει η 1η φωτογραφία από τις ${n}, χωρίς hashtags.`, ggNoTags: 'Χωρίς hashtags.', ggPriv: 'Έχει 🔒 Όχι στο website: θες σίγουρα και στο Google;', ggSlot: 'Αυτόματα', ggSlotH: 'μία τη μέρα στο Google · δεν πιάνει θέσεις Instagram/Facebook', ggNow: 'Τώρα', ggNowH: 'Σε λίγα λεπτά', ggToday: 'Σήμερα, σε λίγο', gPhotos: 'Και στις Φωτογραφίες του προφίλ', gPhotosH: 'όλες οι φωτογραφίες της δουλειάς, μία φορά η καθεμιά · όχι τα 🔒', ggReview: 'σε έλεγχο', ggReviewH: 'Το Google ελέγχει την ανάρτηση· συνήθως φαίνεται σε λίγες ώρες', ggRejected: 'απορρίφθηκε', ggRejectedH: 'Το Google δεν την δέχτηκε. Δες στο προφίλ σου → Ενημερώσεις', ggPhotosN: n => `📷 ${n} στις Φωτογραφίες`, ggPhotosH: 'Ανέβηκαν και στις Φωτογραφίες του προφίλ στο Google', ggPhotosErr: '📷 ✗', ggAsNew: 'Στο Google θα φαίνεται σαν καινούργια, με τη μέρα που ανεβαίνει.', ggAsNewMany: 'Στο Google θα φαίνονται σαν καινούργιες, με τη μέρα που ανεβαίνει η καθεμιά.', ggGo: 'Στο Google', ggCancel: 'Ακύρωση', ggCancelled: 'Ακυρώθηκε για το Google', ggOnly: 'Μόνο για το Google (ανάρτηση που ανέβηκε ήδη)', ggPick: 'Διάλεξε για Google', ggPickH: 'Πάτα όσες θες να πάνε στο Google', ggNsel: n => `${n} επιλεγμένες`, ggToG: 'Στο Google', ggManyTitle: n => `${n} αναρτήσεις στο Google`, ggManyH: 'Η 1η σήμερα σε λίγο (αν δεν πάει άλλη στο Google σήμερα), οι υπόλοιπες μία τη μέρα στις 12:00. Δεν πιάνουν θέσεις του Instagram και του Facebook. Ανεβαίνει η 1η φωτογραφία της καθεμιάς, χωρίς hashtags.', ggPlan: 'Βάλ\' τες στο πρόγραμμα', ggPlanned: n => `${n} μπήκαν στο πρόγραμμα για το Google`, ggAlready: 'Αυτή είναι ήδη στο Google ή περιμένει να πάει',
      gNoClient: 'Πρώτα διάλεξε το αρχείο JSON της Google', gBadFile: 'Αυτό δεν είναι το αρχείο OAuth της Google (Clients → Desktop app → Download JSON)', gDenied: 'Η Google δεν έδωσε άδεια', gTimeout: 'Η Google δεν απάντησε σε 5 λεπτά· δοκίμασε ξανά', gNoRefresh: 'Η Google δεν έδωσε μόνιμη σύνδεση· αφαίρεσε την πρόσβαση του SocialPost από myaccount.google.com/permissions και δοκίμασε ξανά', setCloud: 'Cloud και κινητό', setCloudSub: 'Το GitHub που ανεβάζει τις αναρτήσεις με τον υπολογιστή κλειστό, και το κινητό.',
      dupSetTitle: 'Έλεγχος για φωτογραφίες που ανέβηκαν ήδη', dupHint: 'Πόσο ίδια πρέπει να είναι μια φωτογραφία για να σε ειδοποιήσει.',
      phoneTitle: 'Κινητό', phoneHint: 'Η διεύθυνση του SocialPost για το κινητό (Safari → Κοινοποίηση → Προσθήκη στην οθόνη Αφετηρίας).', phoneCopy: 'Αντιγραφή', phoneOpen: 'Άνοιγμα ↗',
      lastCloud: w => `Τελευταίο ανέβασμα στο cloud: ${w} ✓`, lastCloudNone: 'Η ώρα του τελευταίου ανεβάσματος φαίνεται εδώ μετά το επόμενο ανέβασμα.',
      phoneEdited: n => `Αλλαγή στο «${n}» (από το κινητό) · πάει στο cloud με το επόμενο ανέβασμα`, pbTitle: 'Ανέβηκε από το κινητό',
      pbText: 'Κείμενο, hashtags, ώρα, Instagram / Facebook και 🔒 αλλάζουν κι από εδώ. Για χρώματα και κοπή πάρ’ την στον υπολογιστή.',
      takeBtn: 'Πάρ’ την στον υπολογιστή', takeTip: 'Οι φωτογραφίες όπως ανέβηκαν γίνονται ομάδα εδώ, με το ίδιο κείμενο και την ίδια ώρα στην ουρά', takeLoadingShort: 'Κατεβαίνει…',
      pbTileTip: 'Όπως ανέβηκε από το κινητό · σύρε για άλλη σειρά · για χρώματα και κοπή: «Πάρ’ την στον υπολογιστή»', pbOrderHint: 'Σύρε μια φωτογραφία σε άλλη θέση για να αλλάξεις τη σειρά στο carousel.', takeNoPhotos: 'Αυτή η ανάρτηση δεν έχει φωτογραφίες για να κατέβουν.',
      takeLoading: 'Κατεβαίνουν οι φωτογραφίες από το cloud…', takeFail: e => `Δεν κατέβηκαν οι φωτογραφίες: ${e}`,
      takeDone: w => `✓ Η ανάρτηση από το κινητό πέρασε στον υπολογιστή · μένει στην ουρά ${w} · Αναίρεση = ⌘Z`,
      cropFromPhone: 'Φωτογραφία από το κινητό: η κοπή γίνεται μέσα σε ό,τι ανέβηκε – μικρότερη, μετακίνηση, ίσιωμα, 4:5 / 1:1.',
      pastTime: 'Αυτή η ώρα πέρασε · διάλεξε μια μελλοντική.', nothingChanged: 'Δεν άλλαξε τίποτα ακόμα · άλλαξε κάτι πάνω και πάτα ξανά.',
      phoneUping: 'Ανεβαίνει στο cloud…', phoneUpDone: w => `✓ Ενημερώθηκε στο cloud · ${w} · το βλέπει και το κινητό`, phoneUpFail: e => `⚠ Δεν ανέβηκε ακόμα: ${e} · ξαναδοκιμάζει μόνο του`, phoneNotYet: 'περιμένει', phoneWaitUp: 'Υπάρχει αλλαγή που δεν ανέβηκε ακόμα.',
      language: 'Γλώσσα εφαρμογής', aiTitle: 'AI (Google Gemini)', geminiKey: 'Κλειδί Gemini', model: 'Μοντέλο',
      loadModels: 'Φέρε μοντέλα', shopTags: 'Σταθερά hashtags του shop', save: 'Αποθήκευση', saved: 'Αποθηκεύτηκε',
      keySet: 'αποθηκευμένο ✓', keyNotSet: 'δεν έχει μπει', change: 'Αλλαγή', clear: 'Σβήσε',
      metaTitle: 'Instagram και Facebook (Meta)', appId: 'App ID', appSecret: 'App Secret', shortToken: 'Token από Graph API Explorer',
      connect: 'Σύνδεση', connected: 'Συνδεδεμένο', choosePage: 'Διάλεξε τη σελίδα του shop',
      ghTitle: 'GitHub (ουρά στο cloud)', ghToken: 'GitHub token', ghOwner: 'Χρήστης GitHub', queueRepo: 'Ιδιωτικό repo (ουρά)',
      imagesRepo: 'Δημόσιο repo (φωτογραφίες)', checkSetup: 'Έλεγχος και εγκατάσταση', dupThreshold: 'Αυστηρότητα ελέγχου διπλών',
      strict: 'Αυστηρό', loose: 'Χαλαρό', keysNote: 'Τα κλειδιά μένουν κρυπτογραφημένα σε αυτόν τον υπολογιστή.',
      // statuses
      noKey: 'Βάλε πρώτα κλειδί Gemini στις Ρυθμίσεις.', aiLimit: 'Τελείωσε το δωρεάν όριο του Gemini για σήμερα. Γράψε το caption μόνος σου ή δοκίμασε αύριο (μηδενίζεται γύρω στις 10:00 ώρα Κύπρου).',
      aiError: 'Το AI δεν απάντησε: ', needGroup: 'Διάλεξε ή φτιάξε ομάδα πρώτα.', queued: 'Μπήκε στην ουρά.',
      synced: 'Ανέβηκε στο cloud.', syncErr: 'Δεν ανέβηκε στο cloud: ', notCloud: 'Το cloud δεν έχει ρυθμιστεί, η ουρά μένει τοπικά.',
      metaOk: 'Συνδέθηκε με Facebook/Instagram.', setupOk: 'Το cloud στήθηκε.', heic: 'Αρχείο HEIC: στείλε τις φωτογραφίες ως JPEG (iPhone: Ρυθμίσεις → Κάμερα → Μορφές → Πιο συμβατό).',
      missingFile: 'Λείπει το αρχείο', missingAt: (f, d) => `Λείπει το αρχείο ${f}: δεν είναι πια στο ${d || 'φάκελό του'} (μετακινήθηκε ή σβήστηκε)`, loadingPhotos: 'Φορτώνει φωτογραφίες…', confirmUnqueue: 'Να βγει από την ουρά;',
      noPlatforms: 'Διάλεξε Instagram ή Facebook.', noCaption: 'Γράψε caption πρώτα.', groupFull: 'Μέχρι 10 φωτογραφίες ανά ανάρτηση.',
      historyAdded: n => `Μπήκαν ${n} φωτογραφίες στο ιστορικό.`, bigFile: 'Η φωτογραφία είναι πολύ μικρή για καλή ποιότητα (κάτω από 1080 px).',
      postedAt: 'Ανέβηκε', schedFor: 'Για', groupName: n => `Ομάδα ${n}`
    },
    en: {
      done: 'Done', revert: 'Revert', revertHint: 'As it was when you opened it', zoomIn: 'Zoom in', zoomOut: 'Zoom out', actual: '100%',
      pinchHint: 'Pinch on the trackpad = zoom · two fingers = move · double-click = Fit ↔ 100%',
      straighten: 'Straighten', sameCropGroup: 'Same crop for the whole group', cropGroupHint: 'Same size for the whole group (carousel).',
      tileSize: 'Size', photosWord: 'Photos', preview: 'Preview', mobile: 'Mobile', desktop: 'Computer',
      igPost: 'Instagram', igProfile: 'Instagram profile', fbPost: 'Facebook', ggPost: 'Google', all: 'All', more: 'more', seeMore: 'See more',
      like: 'Like', comment: 'Comment', share: 'Share', newBadge: 'NEW', previewNote: 'A close imitation, not Instagram/Facebook itself.',
      greekLine: 'Greek line', altText: 'Alt text (hidden description for SEO)', keywords: 'Services / keywords', city: 'City (English / Greek)',
      greekDefault: 'Greek line by default',
      renameTip: 'Double-click to change the title (Enter = OK, Esc = cancel)', clientTip: 'The client from the logo · goes in the post (“for …” and #…) · empty = no client · double-click to change', clientPh: 'Client',
      // videos (Reels) and music
      reelN: d => `Reel · ${d}`, reelSub: d => `1 video · Reel 9:16 · ${d}`, reelBadge: '▶ Reel', reelOnly: 'Instagram / Facebook Reels',
      vTrim: '✂ Trim · cover', vSoundOn: '🔊 With sound', vSoundOff: '🔇 No sound', vSoundTip: 'The video’s own sound', vMusicBtn: '🎵 Music',
      vHint: 'Double-click for the large view (trim start/end, cover, colours, music). Space = play.',
      vPrep: 'Preparing the video', vNeedTitle: 'For videos', vNeedText: 'The app needs a free video tool (ffmpeg, about 25 MB). It downloads once and stays on this computer.',
      vGet: 'Download', vGetting: 'Downloading the video tool…', vGetErr: 'The video tool did not download: ',
      vOwnGroup: 'Videos go into a group of their own (Reel).', vOneVideo: 'A Reel has one video and no photos.',
      vTooShort: 'The video is too short: it needs at least 3 seconds.', vTooLong: 'Up to 3 minutes: I kept the first 3 (change it in the large view).',
      vBadFile: 'Cannot read the video: ', vNotReady: 'The video is still being prepared…', vRendering: 'Making the Reel', vRenderErr: 'The Reel was not made: ',
      vTooBig: 'The Reel came out too big for the cloud: trim it a little shorter.',
      vFrom: (a, b, n) => `✂ From ${a} to ${b} · ${n} sec`, vBeforeAfter: 'Before / After', vSetCover: '📷 This frame = cover', vCoverMark: '📷 cover',
      vCoverLbl: 'Cover', vCoverInfo: t => `Frame ${t} · cut to 3:4 on the profile`, vHdr: 'iPhone HDR → normal colours (SDR) · 1080×1920', vSdr: f => `1080×1920 · ${f} fps`,
      vSoundLbl: '🔊 Video sound', vMixPill: (m, v) => `Music ${m}% · sound ${v}%`, vFade: '↘ Fades out at the end', vFadeTip: 'The music fades out smoothly at the end of the video',
      vMusicPick: '🎵 Music ▾', vAddMusic: '＋ Add music', vSoundYes: '🔊 Video sound: on', vSoundNo: '🔇 Video sound: off', vNoAudio: 'The video has no sound',
      vLane: '🎵 Music', vLaneFrom: (n, s) => `♫ ${n} · from ${s}`, vHandleTip: 'Drag the yellow handles to trim the start and end · click the frames to go there',
      vLaneTip: 'Drag the green bar to choose which part of the song plays', vMixTip: 'Left = only the video’s sound · right = only music',
      vPlayTip: 'Space = play / stop · ← → = 1 sec', vCoverTip: 'Makes the frame at the white line the cover (otherwise Instagram picks one)',
      igReel: 'Instagram Reel', fbReel: 'Facebook Reel', vFeed: 'Also in the feed', vFeedTip: 'The Reel shows on the profile/feed too, not only in the Reels tab',
      vPrivTip: 'Videos do not go on your website: #private is added by itself', vNoAlt: 'Reels have no alt text · the AI reads 6 frames of the video',
      inCloudTip: 'In the cloud: the phone sees it, it goes up with the computer off.', notCloudTip: 'Not in the cloud yet: it is only on this computer.',
      notUpYet: 'not uploaded yet', onlyHere: 'Only on this computer – the phone does not see it yet',
      syncFailPill: w => `Upload to the cloud failed · tries again ${w}`, syncFailShort: w => `Not uploaded · again ${w}`, syncFailTip: e => `${e}\nClick to try now.`,
      phoneChanged: n => `Changes from the phone: ${n}`, schedule: 'schedule',
      phoneLost: (f, n) => `Not taken from the phone: ${f} of “${n}” – you changed it here later.`, fldNames: { text: 'text', textEl: 'Greek line', hashtags: 'hashtags', private: '🔒', platforms: 'Instagram / Facebook', time: 'time' },
      closeUpTitle: 'Finishing the upload to the cloud…', closeUpHint: 'SocialPost closes by itself when it is done.',
      closeUpFail: e => `Not uploaded: ${e}`, retryNow: 'Try again', closeNoUp: 'Close without uploading',
      mSetTitle: 'Music for Reels', mOnPhone: 'on the phone', mGoingUp: 'uploading…', mPhoneTip: 'Your own MP3s go to your private repo, for the phone.',
      vFixLbl: 'Fix video:', vStab: 'Stabilise', vSpeed: 'Speed', vGrain: 'Less grain', vNoise: 'Less machine noise',
      vStabTip: 'When the phone shakes in your hand: the video comes out steady (cuts a little off the edges). Done in the final Reel, when it goes into the queue.',
      vSpeedTip: 'A long machine video becomes shorter (1.5×, 2×), or slow motion (0.5×). The video’s own sound follows, the music does not.',
      vGrainTip: 'For dark videos: less grain / noise in the picture. Done in the final Reel.',
      vNoiseTip: 'Cleans the steady noise (machines, air conditioning) out of the video’s sound. Done in the final Reel.',
      vInFinal: 'in the final Reel', vFinalTip: 'These fixes are not shown here; they are done in the final Reel, when it goes into the queue.',
      vFill: 'Fill 9:16', vWhole: 'Whole video', vBg_blur: 'Blurred background', vBg_white: 'White', vBg_black: 'Black',
      vFillTip: 'Fills the screen and you choose which part to keep (drag, zoom, straighten).',
      vWholeTip: 'For landscape videos: the whole video shows. Above and below: a blurred copy of the same video (or white / black).',
      vWholeHint: 'The whole video in the middle; above and below, the background you chose.',
      vRotTip: 'Turns the video 90° to the right, if it came out sideways (the phone did not turn).', vRotating: 'Turning the video',
      vFbLong: 'Facebook: over 90 sec goes up as a normal video', reelsWord: 'Reels', vOrigAudio: 'Original audio', follow: 'Follow', likeIg: 'Like',
      mTitle: '🎵 Music for the Reel', mHappy: '😊 Happy', mPro: '💼 Professional', mMine: '📁 My music', mNone: 'No music', mNoneSub: 'only the video’s sound',
      mOwn: 'The app’s music is yours: free for business use, no credit needed.', mFoot: 'Listen with ▶ here; then it plays over the video', mChoose: 'Choose',
      mAddMp3: '＋ Add MP3…', mAddTip: 'Opens your Downloads folder', mNewDl: (n, w) => `New in Downloads: ${n} · ${w}`, mAdd: '＋ Add',
      mGetFree: 'Download free music', mMetaSub: '14,000+ tracks · needs your Facebook login · only for Facebook / Instagram',
      mPixSub: 'free account · no credit needed', mLinkTip: 'Opens the page in your browser. Download the MP3 there and come back here.',
      mHappyLink: '😊 Happy ↗', mProLink: '💼 Professional ↗', mRemove: 'Remove from the list', mAlready: 'This music is already in the list (not added twice).', mAddedSome: (n, d) => `${n} added · ${d} already in the list.`, mGonePhone: n => n === 1 ? 'A song was deleted on the phone and taken out here too (Undo keeps it).' : `${n} songs were deleted on the phone and taken out here too (Undo keeps them).`, mFrom: s => `from ${s} · MP3`, mMp3: 'MP3',
      mEmpty: 'No music of your own yet.', mSrcTip: 'Where it is from, so you know its licence', agoNow: 'just now', agoMin: n => `${n} min ago`, agoHour: n => `${n} h ago`,
      mHappyN: n => `Happy ${n}`, mProN: n => `Professional ${n}`, mAdded: 'The music is in your list.',
      trh1: 'lively · rhythmic', trh2: 'sunny · marimba', trh3: 'groove · piano', trh4: 'dance',
      trp1: 'calm · steady', trp2: 'clean · modern', trp3: 'warm · piano melody', trp4: 'driving · forward',
      privateLbl: '🔒 Not on the website', privateTip: 'Kept off your website: #private is added at the end', privateBadge: 'Not on the website (#private)',
      fixText: '✏ Fix the text', takeDown: '⤓ Take the post down', fbNow: 'Changes right away when you press “Save”.', fbNowPhone: 'Changes in ~1 minute when you press “Save”.',
      igNoEdit: 'Instagram does not let apps change the text. Press “Copy and open”: the post opens, then tap ⋯ → Edit → hold your finger → Paste.',
      copyOpenIg: '📋 Copy and open Instagram', saveFb: 'Save to Facebook', fbSaved: 'The text was changed on Facebook.', copied: 'Copied. On Instagram: ⋯ → Edit → Paste.',
      editErr: 'Not changed: ', downFrom: n => `Where should “${n}” be taken down from?`, downBtn: '⤓ Take down', downDone: 'The post was taken down.', downErr: 'Not taken down: ',
      downWarn: 'This cannot be undone. The post stays in “Posted” marked “taken down”, and you can put it back in the queue.',
      downMark: d => `⤓ taken down · ${d}`, downPending: '⤓ being taken down…', againQueue: '☁ Back to the queue', againDone: 'Added to Photos, ready for changes and the queue.',
      againTip: 'Goes back to Photos as a new group, for changes and the queue', downloading: 'Downloading the photos…', fbPending: 'Facebook changes in ~1 minute.',
      fromPhone: 'from the phone', fromPhoneTip: 'Queued from the phone', phoneCloudTip: 'Queued from the phone and in the cloud',
      tabPosted: 'Posted', postedCount: n => `${n} post${n === 1 ? '' : 's'} · newest first`, searchPh: 'Search (e.g. JET24, stickers)', noPosted: 'Nothing posted yet. What gets posted comes here, with its date and time.',
      noMatch: 'Nothing found.', postedOn: d => `Posted ${d}`, textWord: 'Text', openIg: 'Open on Instagram ↗', openFb: 'Open on Facebook ↗',
      linkErr: 'The post link was not found; the account page was opened.', loadingN: 'Loading', uploading: 'Uploading to the cloud',
      upPhoto: (a, b) => `Photo ${a} of ${b} · don't turn the computer off yet`, upQueue: 'Queue and schedule · almost done', upMusic: (a, b) => `Music for the phone · ${a} of ${b}`, preparing: 'Preparing photos',
      dtTime: 'Time', dtCancel: 'Cancel', dtPast: 'That time has passed', dtPrev: 'Previous month', dtNext: 'Next month', pickTip: 'Click to change the day and time',
      daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], slotDayTip: 'A day of the automatic schedule', glossTitle: 'Glossary of terms', glossHelp: 'The word you write in the note → the correct word the AI will write in English and in Greek.', glossMine: 'Your word', glossMineTip: 'You can put several words separated by commas, e.g. cut out, cutout', glossEn: 'English (correct)', glossEl: 'Greek (correct)', glossAdd: 'New term', glossDel: 'Delete the term', glossLine: 'Glossary:', glossLineTip: 'Terms from the Glossary (Settings) found in the note',
      quickLook: 'Space = quick look · Enter = edit',
      tabStyle: 'Style', nextPost: 'Next', openBig: 'Open large', backToGroup: 'Back to group', colorsTab: 'Colours', cropTab: 'Crop',
      sharp: 'Sharpness', prev: 'Prev', next: 'Next', styleLbl: 'Style', noStyle: 'No style', autoOnOpen: 'Automatic on open',
      corrections: 'Adjustments', sameColorsGroup: 'Same colours for the whole group', styleTitle: n => `Style: “${n}”`,
      styleHelp: 'Choose 1–3 photos you like. Every new photo is corrected on its own to look like them, whatever light it was taken in.',
      favs: 'Your favourites ★', addFavHint: 'Add a photo you like', favFromPhoto: '★ Add to the style favourites',
      autoNew: 'Apply auto colours and style to new photos', learnLbl: 'Also keep my slider changes (learns)',
      strength: 'Style strength', newStyle: '＋ New style', renameStyle: 'Rename', deleteStyle: 'Delete style', asTaken: 'As taken', withStyle: 'With the style',
      styleApplied: n => `style “${n}”`, theme: 'Theme', light: 'Light', dark: 'Dark', learned: 'Learned', noFavs: 'Add at least one favourite photo. Until then only auto colours are applied.',
      defaultStyle: 'My style', newStyleName: n => `Style ${n}`, recentHint: 'Your latest photos, with and without the style.', favAdded: 'Added to the style favourites.',
      applyStyle: 'Auto + style', userOnTop: 'Sliders go on top of the style.', reset: 'Reset', fit: 'Fit',
      tabCal: 'Calendar', qvWeek: 'Week', qvMonth: 'Month', qvPosted: 'Posted', prevTip: 'Back', nextTip: 'Forward', todayBtn: 'Today', dayAll: '✕ All', dayNone: 'Nothing on this day.', waitingN: n => `Waiting to go up · ${n}`, schedLinkPc: s => `Schedule: ${s}`, noSlots: 'no days', openPost: 'Open', newPost: 'New post', recentUp: 'Posted lately', allGo: 'All ›', tabPhotos: 'Photos', tabQueue: 'Post queue', tabSettings: 'Settings',
      cloudOn: 'Cloud queue on', cloudOff: 'Cloud not set up', cloudPending: 'Changes to upload',
      undo: 'Undo (Cmd/Ctrl+Z)', redo: 'Redo (Shift+Cmd/Ctrl+Z)',
      addPhotos: 'Photos or videos', groupsHint: 'Groups (1 group = 1 post)', ungrouped: 'Not grouped',
      photosN: n => `${n} photo${n === 1 ? '' : 's'}`, dropHere: 'Drop photos here or press “Add photos”. Photos dropped together become one group.',
      beforeAfter: 'Before | After', before: 'Before', after: 'After',
      reorderHint: 'Drag to change the carousel order. Double-click for the large view (colours and crop). Right-click for options.',
      autoAll: 'Auto colours for the whole group', sameCrop: 'Same crop for all', copyFirst: 'Copy colours from the 1st',
      bright: 'Brightness', contrast: 'Contrast', warmth: 'Warmth', sat: 'Saturation', resetColors: 'Reset colours',
      appliesTo: n => n > 1 ? `Changes ${n} selected` : 'Changes the selected one',
      selectPhoto: 'Select a photo for colours',
      yourNote: 'Your note', notePh: 'e.g. gold foil stickers, kiss-cut',
      writeCaption: 'Write caption', writing: 'Writing…', bilingual: 'Greek line', caption: 'Caption', hashtags: 'Hashtags',
      post: 'Post', when: 'When', nextSlot: 'Next free slot', manualTime: 'My own time',
      toQueue: 'Add to queue', updateQueue: 'Update in queue', inQueue: 'In queue',
      dupTitle: n => `Same as ${n} older photo(s)`, newPhoto: 'New photo', seeThem: 'See them',
      mkGroup: n => `Make group (${n})`, addToGroup: 'Put in group…', ungroup: 'Take out of group',
      autoColors: 'Auto colours', remove: 'Remove', rename: 'Rename group', splitGroup: 'Split group',
      deleteGroup: 'Remove group', pickGroup: 'Choose group',
      cropTitle: 'Crop', zoom: 'Zoom', resetCrop: 'Centre',
      cropHint: 'Drag on the photo to move the frame. Whatever is inside the frame is posted.',
      weekThis: 'This week', weekNext: 'Next week', emptySlot: 'empty slot', emptyShort: 'free',
      waiting: 'Waiting next', posted: 'posted', failed: 'failed', queuedLocal: 'local', queuedCloud: 'in cloud',
      edit: 'Edit', unqueue: 'Take out of queue', retry: 'Try again', syncNow: 'Upload to cloud', syncing: 'Uploading…',
      refresh: 'Check what was posted', autoSchedule: 'Automatic schedule', perWeek: n => `${n} posts / week`,
      addSlot: 'Add time', dupCheck: 'Duplicate check', dupWarn: 'Warn about photos already posted',
      historyN: n => `History: ${n} photos`, fetchIg: 'Get older posts from Instagram', fetching: 'Fetching…',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      noQueue: 'The queue is empty. Make a group in Photos and press “Add to queue”.',
      setNavBasic: 'Basics', setNavConn: 'Connections', setGeneral: 'General', setGeneralSub: 'Language, look and the check for photos already posted.',
      setAi: 'AI and texts', setAiSub: 'The Gemini key and what goes into every caption.', aiKeyTitle: 'Google Gemini – key and model', aiTextsTitle: 'For the texts',
      setGlossSub: 'The word you write → the correct word the AI will write.', setMusicSub: 'The app\'s songs and your own MP3s (they go to the phone too).',
      setMeta: 'Instagram & Facebook', setMetaSub: 'Connection to your page.',
      setGoogle: 'Google', setGoogleSub: 'The same post also goes up on the business profile on Google (Search and Maps). Done once.',
      gTitle: 'Connect Google Business Profile', gS1: 'Google\'s file (JSON)', gS1h: 'The one you downloaded from Google Cloud → Clients (Desktop app). Kept encrypted on this computer only.', gS1b: 'Choose file…', gS1ok: p => `✓ File${p ? ' · ' + p : ''}`,
      gS2: 'Sign in with Google', gS2h: 'Google\'s page opens in the browser. If you see «Google hasn\'t verified this app», press Advanced → Go to SocialPost.', gS2b: 'Sign in with Google', gS2wait: 'Waiting for Google in the browser…', gS2ok: e => `✓ ${e || 'Connected'}`,
      gS3: 'The business', gS3h: 'Which profile the posts go to.', gS3none: 'No business profile found in this Google account.', gS3ok: x => `✓ ${x}`,
      gS4: 'To the cloud', gS4h: 'So it posts also when the computer is off (as with Meta).', gS4b: 'Send to the cloud', gS4ok: '✓ Ready: the automatic posting posts to Google too', gS4need: 'First the Cloud (GitHub) in Settings → Cloud and phone.',
      gOff: 'Disconnect', gOffDone: 'Disconnected from Google', gLock: '🔒 No password is typed here; permission is given on Google\'s page.',
      gHow: 'How it goes up on Google', gNoTags: 'No hashtags on Google', gNoTagsH: '(they don\'t count there)', gCta: 'Button under the post', gCall: '📞 Call', gWeb: 'Learn more', gNone: 'None',
      gCallH: 'The number from your Google profile.', gWebH: u => `Opens ${u || 'your website'}.`, gNoneH: 'Only the photo and the text.',
      gDiff: 'What Google does differently', gD1: 'It takes one photo: the first of the post.', gD2: 'The text up to 1,500 characters; longer is cut at the end of a sentence.', gD3: 'Videos (Reels) do not go to Google; only photos.',
      gOne: n => `Only photo 1 of ${n} goes to Google.`, gLocked: 'Google off because of 🔒', gNoReel: 'Videos do not go to Google', gErr: 'Google: ', gNow: 'Changes there at once', openGg: 'Open on Google', ggAdd: 'Post it on Google too', ggTitle: x => `On Google too: ${x}`, ggOneOf: n => `Photo 1 of ${n} goes up, no hashtags.`, ggNoTags: 'No hashtags.', ggPriv: 'It has 🔒 Not on the website: on Google anyway?', ggSlot: 'Automatically', ggSlotH: 'one a day on Google · does not take Instagram/Facebook slots', ggNow: 'Now', ggNowH: 'In a few minutes', ggToday: 'Today, in a few minutes', gPhotos: 'Also in the profile Photos', gPhotosH: 'all the photos of the job, each once · not the 🔒 ones', ggReview: 'in review', ggReviewH: 'Google is checking the post; it usually shows in a few hours', ggRejected: 'rejected', ggRejectedH: 'Google did not accept it. See your profile → Updates', ggPhotosN: n => `📷 ${n} in Photos`, ggPhotosH: 'Also put in the Google profile Photos', ggPhotosErr: '📷 ✗', ggAsNew: 'On Google it shows as new, with the day it goes up.', ggAsNewMany: 'On Google they show as new, each with the day it goes up.', ggGo: 'To Google', ggCancel: 'Cancel', ggCancelled: 'Cancelled for Google', ggOnly: 'For Google only (a post that already went up)', ggPick: 'Choose for Google', ggPickH: 'Tap the ones that should go to Google', ggNsel: n => `${n} chosen`, ggToG: 'To Google', ggManyTitle: n => `${n} posts to Google`, ggManyH: 'The 1st today in a few minutes (if nothing else goes to Google today), the rest one a day at 12:00. They do not take Instagram/Facebook slots. Photo 1 of each goes up, no hashtags.', ggPlan: 'Put them in the schedule', ggPlanned: n => `${n} scheduled for Google`, ggAlready: 'This one is already on Google or waiting to go',
      gNoClient: 'First choose Google\'s JSON file', gBadFile: 'This is not Google\'s OAuth file (Clients → Desktop app → Download JSON)', gDenied: 'Google did not give permission', gTimeout: 'Google did not answer in 5 minutes; try again', gNoRefresh: 'Google gave no lasting connection; remove SocialPost at myaccount.google.com/permissions and try again', setCloud: 'Cloud and phone', setCloudSub: 'The GitHub that posts with the computer off, and the phone.',
      dupSetTitle: 'Check for photos already posted', dupHint: 'How alike a photo must be to warn you.',
      phoneTitle: 'Phone', phoneHint: 'The address of SocialPost for the phone (Safari → Share → Add to Home Screen).', phoneCopy: 'Copy', phoneOpen: 'Open ↗',
      lastCloud: w => `Last upload to the cloud: ${w} ✓`, lastCloudNone: 'The time of the last upload shows here after the next upload.',
      phoneEdited: n => `Changed “${n}” (from the phone) · goes to the cloud with the next upload`, pbTitle: 'Uploaded from the phone',
      pbText: 'Text, hashtags, time, Instagram / Facebook and 🔒 can be changed here too. For colours and crop, take it to the computer.',
      takeBtn: 'Take it to the computer', takeTip: 'The photos as they went up become a group here, same text and same time in the queue', takeLoadingShort: 'Downloading…',
      pbTileTip: 'As it went up from the phone · drag for another order · for colours and crop: “Take it to the computer”', pbOrderHint: 'Drag a photo to another place to change the carousel order.', takeNoPhotos: 'This post has no photos to download.',
      takeLoading: 'Downloading the photos from the cloud…', takeFail: e => `The photos did not download: ${e}`,
      takeDone: w => `✓ The phone's post is now on this computer · stays in the queue ${w} · Undo = ⌘Z`,
      cropFromPhone: 'Photo from the phone: the crop works inside what went up – smaller, move, straighten, 4:5 / 1:1.',
      pastTime: 'That time has passed · pick a later one.', nothingChanged: 'Nothing changed yet · change something above and press again.',
      phoneUping: 'Uploading to the cloud…', phoneUpDone: w => `✓ Updated in the cloud · ${w} · the phone sees it too`, phoneUpFail: e => `⚠ Not uploaded yet: ${e} · tries again by itself`, phoneNotYet: 'waiting', phoneWaitUp: 'There is a change not uploaded yet.',
      language: 'App language', aiTitle: 'AI (Google Gemini)', geminiKey: 'Gemini key', model: 'Model',
      loadModels: 'Load models', shopTags: 'Shop hashtags (always added)', save: 'Save', saved: 'Saved',
      keySet: 'saved ✓', keyNotSet: 'not set', change: 'Change', clear: 'Clear',
      metaTitle: 'Instagram and Facebook (Meta)', appId: 'App ID', appSecret: 'App Secret', shortToken: 'Token from Graph API Explorer',
      connect: 'Connect', connected: 'Connected', choosePage: 'Choose the shop page',
      ghTitle: 'GitHub (cloud queue)', ghToken: 'GitHub token', ghOwner: 'GitHub user', queueRepo: 'Private repo (queue)',
      imagesRepo: 'Public repo (photos)', checkSetup: 'Check and set up', dupThreshold: 'Duplicate check strictness',
      strict: 'Strict', loose: 'Loose', keysNote: 'Keys stay encrypted on this computer.',
      noKey: 'Add a Gemini key in Settings first.', aiLimit: 'The free Gemini limit for today is used up. Write the caption yourself or try tomorrow (resets around 10:00 Cyprus time).',
      aiError: 'The AI did not answer: ', needGroup: 'Choose or make a group first.', queued: 'Added to the queue.',
      synced: 'Uploaded to the cloud.', syncErr: 'Upload failed: ', notCloud: 'Cloud not set up, the queue stays local.',
      metaOk: 'Connected to Facebook/Instagram.', setupOk: 'Cloud is set up.', heic: 'HEIC file: send photos as JPEG (iPhone: Settings → Camera → Formats → Most Compatible).',
      missingFile: 'File missing', missingAt: (f, d) => `File missing ${f}: no longer in ${d || 'its folder'} (moved or deleted)`, loadingPhotos: 'Loading photos…', confirmUnqueue: 'Take it out of the queue?',
      noPlatforms: 'Choose Instagram or Facebook.', noCaption: 'Write a caption first.', groupFull: 'Up to 10 photos per post.',
      historyAdded: n => `${n} photos added to the history.`, bigFile: 'The photo is small for good quality (under 1080 px).',
      postedAt: 'Posted', schedFor: 'For', groupName: n => `Group ${n}`
    }
  };

  function t(lang, key, ...args) {
    const d = L[lang] || L.el;
    const v = d[key] !== undefined ? d[key] : L.el[key];
    return typeof v === 'function' ? v(...args) : (v ?? key);
  }

  /* Glossary: the owner's own words → the correct English and Greek words. */
  const norm = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  function cleanGlossary(list) {
    return (Array.isArray(list) ? list : [])
      .map(x => ({ mine: String(x && x.mine || '').trim(), en: String(x && x.en || '').trim(), el: String(x && x.el || '').trim() }))
      .filter(x => x.mine && (x.en || x.el));
  }
  /* Terms whose word (or one of its comma-separated words) is in the note, as whole words. */
  function glossaryMatches(note, list) {
    const text = ' ' + norm(note) + ' ';
    if (!text.trim()) return [];
    return cleanGlossary(list).filter(x => x.mine.split(',').map(norm).filter(Boolean).some(w => text.includes(' ' + w + ' ')));
  }
  /* Does the text use the word? Ignores case, accents, hyphens and a changed last letter (χάραξη / χάραξης). */
  function hasWord(text, word) {
    const w = norm(word); if (!w) return true;
    const stem = w.length >= 5 ? w.slice(0, -1) : w;
    return norm(text).includes(stem);
  }
  /* The required words the AI answer forgot (list of words). */
  function missingTerms(c, found, greek) {
    const out = [];
    for (const x of found) {
      if (x.en && !hasWord(c.caption, x.en)) out.push(x.en);
      if (greek && x.el && !hasWord(c.captionEl, x.el)) out.push(x.el);
    }
    return out;
  }

  /* The client's hashtag: "Yellow Cafe" → #YellowCafe, "JET24" → #JET24. */
  function clientTag(name) {
    const words = String(name || '').normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const tag = words.map(w => w[0].toUpperCase() + w.slice(1)).join('');
    return tag.length >= 2 ? '#' + tag : '';
  }
  const squash = x => norm(x).replace(/\s+/g, '');
  /* The client's hashtag goes first; the same tag written another way is dropped. */
  function withClientTag(tags, client) {
    const tag = clientTag(client);
    const list = (tags || []).filter(Boolean);
    if (!tag) return list;
    return [tag, ...list.filter(x => squash(x) !== squash(tag))];
  }
  /* AI hashtags in CamelCase: "foil printing" → #FoilPrinting, "#stickers" → #Stickers. */
  function camelTag(x) {
    const words = String(x || '').replace(/^#+/, '').split(/[^\p{L}\p{N}_]+/u).filter(Boolean);
    const tag = words.map(w => w[0].toUpperCase() + w.slice(1)).join('');
    return tag ? '#' + tag : '';
  }
  /* English words inside Greek text, e.g. "Folded cards με χρυσοτυπία" → ['Folded', 'cards'].
     Allowed: the client's name, words the glossary gives in Greek (if any are Latin), short capitals (UV, A4), words with digits. */
  function latinWords(text, allow) {
    const ok = new Set([].concat(allow || []).flatMap(x => String(x || '').split(/[^\p{L}\p{N}]+/u)).filter(Boolean).map(x => x.toLowerCase()));
    return (String(text || '').replace(/#[\p{L}\p{N}_]+/gu, ' ').match(/[A-Za-z][A-Za-z\-']*[A-Za-z]|[A-Za-z]/g) || [])
      .filter(w => w.length >= 3 && !(w === w.toUpperCase() && w.length <= 4) && !ok.has(w.toLowerCase()));
  }
  /* Is the title in the app's language? A Greek title needs Greek letters and no English words (the client's name is fine). */
  function titleInLang(title, lang, allow) {
    const t = String(title || '').trim();
    if (!t || lang === 'en') return true;
    return /[Ͱ-Ͽἀ-῿]/.test(t) && !latinWords(t, allow).length;
  }
  /* What the Instagram feed shows before "… more": the first line (the headline), at most about 2 lines (125 characters). */
  function feedCut(text, n) {
    const max = n || 125, full = String(text || '');
    const first = full.split('\n')[0];
    let short = first;
    if (short.length > max) { let i = short.lastIndexOf(' ', max); if (i < max * 0.6) i = max; short = short.slice(0, i); }
    return { short: short.trimEnd(), cut: short.trim().length < full.trim().length };
  }
  /* First letter in capitals: "διπλωμένες κάρτες" → "Διπλωμένες κάρτες". */
  const upperFirst = x => x ? x.charAt(0).toUpperCase() + x.slice(1) : x;   // keeps the accent: έ → Έ
  /* The posted layout: headline, one sentence, the techniques as a list (blank lines between). */
  function composeCaption(headline, sentence, techniques) {
    const list = (techniques || []).map(x => String(x || '').replace(/^[•\-–*\s]+/, '').trim()).filter(Boolean);
    return [String(headline || '').trim(), String(sentence || '').trim(),
      list.length ? 'TECHNIQUES:\n' + list.map(x => '• ' + x).join('\n') : ''].filter(Boolean).join('\n\n');
  }

  /* The instructions sent to Gemini with the photos. The owner's note always wins.
     opts: { greek: bool, city: 'Limassol', cityEl: 'Λεμεσό', keywords: 'business cards, stickers…', images: n,
             glossary: [{mine: 'cut out', en: 'kiss-cut', el: 'χάραξη'}],
             client: 'JET24' (the owner's own client name) | '' (the owner said: no client) | undefined (read it from the logo) } */
  function captionPrompt(note, opts) {
    if (typeof opts === 'boolean') opts = { greek: opts };
    opts = opts || {};
    const city = (opts.city || 'Limassol').trim(), cityEl = (opts.cityEl || 'Λεμεσό').trim();
    const n = Math.max(1, opts.images || 1);
    const terms = cleanGlossary(opts.glossary);
    const found = glossaryMatches(note, terms);
    const other = terms.filter(x => !found.includes(x));
    const say = x => [x.en ? `English: "${x.en}"` : '', opts.greek && x.el ? `Greek: "${x.el}"` : ''].filter(Boolean).join(', ');
    const known = typeof opts.client === 'string', client = known ? opts.client.trim() : '';
    return [
      'You write captions for the Instagram and Facebook posts of a print shop, Cyprus Graphics, in ' + city + ', Cyprus.',
      opts.video ? 'The pictures are frames, in time order, from ONE short video (a Reel) of finished print work. Write about the product the video shows.'
        : 'The photos show finished print work. The posts show off the PRINTING TECHNIQUES and the finished product.',
      'The shop website also reads these posts every week, so the text must be good for SEO (search engines) too.',
      'The English caption has three parts, which the app puts together:',
      '"headline": where the product is used or seen, in CAPITAL letters, then a colon, then the product name in Title Case, a full stop, then 1 or 2 fitting emojis. E.g. "ON THE SHEET: Round Gold Foil Stickers. ✨", "ON THE TABLE: Custom Table Tents. 🍋✨", "ON THE WALL: Gold Metallic Name Plates. ✨".',
      `"sentence": ONE sentence (max 200 characters) saying what was printed and how, with one detail you can see or that the note says (material, finish, colour, size or use). It always includes "in ${city}, Cyprus". E.g. "We printed and cut these round stickers in ${city}, Cyprus, with gold details on a clean white label."`,
      known && client ? `- The client is "${client}": the sentence says "for ${client}" (e.g. "We printed these table tents for ${client} in ${city}, Cyprus, …").`
        : known ? '- There is no client name for this post: do not name any client or brand.'
          : '- If the client\'s name or brand is clearly readable on the product or its logo, the sentence says "for <client>". Otherwise name no client.',
      '"techniques": 2 to 4 short items (1 to 3 words each, Title Case): the printing techniques, finishes and materials used, e.g. ["Gold Foil", "Kiss-Cut", "Self-Adhesive Paper"].',
      '- Plain, simple English. Emojis only at the end of the headline. No prices. No call to action. Use words people search for (e.g. "business cards", "custom stickers", "foil printing").',
      opts.keywords && opts.keywords.trim() ? `- When they fit what you see, use these words for the shop's services: ${opts.keywords.trim()}.` : '',
      '- Do not copy other words printed on the products (slogans, menus, phone numbers, addresses).',
      '- Do not invent details you cannot see and that the note does not say.',
      '- NEVER guess HOW something was made. Name a printing technique, finish or material (foil, gold foil, hot foil, UV, spot UV, embossing, debossing, laminate, vinyl, acrylic…) ONLY if the owner\'s note says it. Gold, silver or shiny parts can be foil, gold paper, gold vinyl or gold ink: if the note does not say which, write only what you see ("gold details", "gold lettering"), not the technique. The same for "techniques": only techniques the note says or that are certain (e.g. "Cut To Shape"), otherwise the product type (e.g. "Stickers").',
      ...(Array.isArray(opts.rules) ? opts.rules : []).map(r => String(r || '').trim()).filter(Boolean).map((r, i, all) => (i === 0 ? 'THE OWNER\'S CORRECTIONS from earlier posts – always follow them:\n' : '') + '- ' + r),
      '- Do not guess an occasion, season or holiday (Christmas, New Year, wedding, birthday…) unless the note says it, not even with an emoji.',
      note && note.trim()
        ? `- The owner's note is the most important source and is always right, even if it disagrees with what you see: "${note.trim()}"`
        : '- There is no note from the owner; rely on what you can see.',
      found.length ? 'SHOP TERMS – you MUST use these exact words. The owner wrote his own word in the note; never copy his word, write the correct one instead (in the headline, the sentence, the techniques, the Greek line, the title, the hashtags and the alt texts):' : '',
      ...found.filter(say).map(x => `- "${x.mine}" means ${say(x)}`),
      other.some(say) ? 'Shop vocabulary – only if you write about one of these, use these words:' : '',
      ...other.filter(say).map(x => `- ${say(x)} (the owner calls it "${x.mine}")`),
      opts.greek ? `"caption_el": ONE short line in natural Greek with the product, the technique and "${cityEl}" (e.g. "Στρογγυλά αυτοκόλλητα με χρυσοτυπία – εκτύπωση και χάραξη στη ${cityEl}."). Not a full translation. It must say the SAME product and technique as the English headline and sentence, in Greek. Add nothing that the English does not say: no occasion, season, holiday, colour or use of its own. No emojis, no client name.` : '',
      '"hashtags": 3 to 5 hashtags about the technique and the product, in English and in CamelCase (e.g. "#FoilPrinting", "#KissCut", "#Stickers"). No city, no client name (the app adds those).',
      `"title": a short title for the owner's own list of jobs (it is NOT posted): 2 to 5 words in ${opts.titleLang === 'en' ? 'English' : 'Greek'} with the product and the technique (e.g. ${opts.titleLang === 'en' ? '"Round stickers with gold foil"' : '"Στρογγυλά αυτοκόλλητα με χρυσοτυπία"'}). No client name in it.`,
      known ? `"client": "${client}".` : '"client": the client\'s name or brand ONLY if it is clearly readable on the product or its logo (e.g. "JET24"), otherwise "".',
      opts.video ? '"alt_texts": [] (a Reel has no alt text).'
        : `"alt_texts": exactly ${n} short image descriptions (max 150 characters each), one per photo in order, saying plainly what the photo shows, for accessibility and SEO. No brand names.`,
      'Answer ONLY with JSON in this form:',
      `{"title": "…", "client": "…", "headline": "…", "sentence": "…", "techniques": ["…", "…"], ${opts.greek ? '"caption_el": "…", ' : ''}"hashtags": ["#Tag1", "#Tag2"], "alt_texts": ["…"]}`
    ].filter(Boolean).join('\n');
  }

  /* Reads the AI answer, tolerating code fences or extra text. */
  function parseCaption(text) {
    if (!text) return null;
    let s = String(text).trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a >= 0 && b > a) s = s.slice(a, b + 1);
    try {
      const j = JSON.parse(s);
      const tags = (Array.isArray(j.hashtags) ? j.hashtags : String(j.hashtags || '').split(/[\s,]+/))
        .map(x => camelTag(String(x).trim())).filter(x => x.length > 1);
      const alts = (Array.isArray(j.alt_texts) ? j.alt_texts : []).map(x => String(x || '').trim().slice(0, 1000));
      let client = String(j.client || '').trim().slice(0, 40);
      if (/^(none|no|unknown|n\/?a|null|-+|κανένας|άγνωστο)$/i.test(client)) client = '';
      const techniques = (Array.isArray(j.techniques) ? j.techniques : String(j.techniques || '').split(/[,\n•]+/))
        .map(x => String(x || '').replace(/^[•\-–*\s]+/, '').trim()).filter(Boolean).slice(0, 4);
      const headline = String(j.headline || '').trim(), sentence = String(j.sentence || '').trim();
      const caption = headline || sentence ? composeCaption(headline, sentence, techniques) : String(j.caption || '').trim();
      return { caption, headline, sentence, techniques, captionEl: String(j.caption_el || '').trim(), hashtags: withClientTag(tags, client), altTexts: alts,
        title: upperFirst(String(j.title || '').trim().replace(/[.。]+$/, '').slice(0, 80)), client };
    } catch { return null; }
  }

  /* Final text that is posted: caption (+ Greek line) + hashtags, no duplicates, at most maxTags.
     The shop hashtags are always kept; the AI ones fill the rest. extraTags (e.g. "#private") always go last. */
  function finalText(caption, captionEl, hashtags, shopTags, maxTags, extraTags) {
    const max = maxTags || 8;
    const split = x => String(x || '').split(/\s+/).map(y => y.trim()).filter(y => y.startsWith('#') && y.length > 1);
    const same = (x, y) => x.toLowerCase() === y.toLowerCase();
    const extra = [];
    split(extraTags).forEach(x => { if (!extra.some(y => same(x, y))) extra.push(x); });
    const shop = [];
    split(shopTags).forEach(x => { if (!shop.some(y => same(x, y)) && !extra.some(y => same(x, y))) shop.push(x); });
    const ai = [];
    split(hashtags).forEach(x => { if (![...shop, ...ai, ...extra].some(y => same(x, y))) ai.push(x); });
    const tags = ai.slice(0, Math.max(0, max - shop.length)).concat(shop, extra);
    const body = [String(caption || '').trim(), String(captionEl || '').trim()].filter(Boolean).join('\n\n');
    return tags.length ? `${body}\n\n${tags.join(' ')}` : body;
  }
  /* The text for Google (Business Profile): no hashtags unless asked, at most 1500 characters, cut after a whole sentence. */
  const GOOGLE_MAX = 1500;
  function googleText(caption, captionEl, hashtags, opts) {
    opts = opts || {};
    let s = opts.noTags === false ? finalText(caption, captionEl, hashtags, opts.shopTags, 8) : [String(caption || '').trim(), String(captionEl || '').trim()].filter(Boolean).join('\n\n');
    s = s.trim();
    if (s.length <= GOOGLE_MAX) return s;
    const cut = s.slice(0, GOOGLE_MAX);
    const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('.\n'), cut.lastIndexOf('! '), cut.lastIndexOf('\n\n'));
    return (end > GOOGLE_MAX * 0.5 ? cut.slice(0, end + 1) : cut.slice(0, GOOGLE_MAX - 1) + '…').trim();
  }
  /* The tag that keeps a post off the shop's website. */
  const PRIVATE_TAG = '#private';

  /* "Something wrong? Say it": the owner's correction of a written caption. Only what he says changes. */
  function fixPrompt(cur, fix, opts) {
    opts = opts || {};
    return [
      'You wrote this caption for an Instagram / Facebook post of a print shop. The owner says something in it is wrong.',
      'Change ONLY what the owner\'s correction is about, everywhere it appears (the English text, the Greek line, the hashtags and the title). Keep every other word, line break, emoji and the "TECHNIQUES:" list format exactly as it is.',
      opts.greek ? 'The Greek line stays in Greek (no English words), the English text in English.' : '',
      ...(Array.isArray(opts.rules) ? opts.rules : []).filter(Boolean).map((r, i) => (i === 0 ? 'Earlier corrections, still valid:\n' : '') + '- ' + r),
      `The owner's correction: "${String(fix || '').trim()}"`,
      'The current text, as JSON:',
      JSON.stringify({ caption: cur.caption || '', caption_el: cur.captionEl || '', hashtags: cur.hashtags || '', title: cur.title || '' }),
      'Answer ONLY with JSON in the same form: {"caption": "…", "caption_el": "…", "hashtags": "#Tag1 #Tag2", "title": "…"}'
    ].filter(Boolean).join('\n');
  }
  function parseFix(text) {
    if (!text) return null;
    let s = String(text).trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a >= 0 && b > a) s = s.slice(a, b + 1);
    try {
      const j = JSON.parse(s);
      if (!j || typeof j.caption !== 'string' || !j.caption.trim()) return null;
      const tags = Array.isArray(j.hashtags) ? j.hashtags.join(' ') : String(j.hashtags || '');
      return { caption: j.caption.trim(), captionEl: String(j.caption_el || '').trim(), hashtags: tags.trim(), title: String(j.title || '').trim() };
    } catch { return null; }
  }
  return { googleText, GOOGLE_MAX, fixPrompt, parseFix, L, t, captionPrompt, parseCaption, finalText, composeCaption, clientTag, withClientTag, camelTag, titleInLang, latinWords, feedCut, PRIVATE_TAG, cleanGlossary, glossaryMatches, hasWord, missingTerms };
});
