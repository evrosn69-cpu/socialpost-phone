/* SocialPost – phone app (installable web app on GitHub Pages).
   Same cloud as the computer: queue.json / shared.json / results.json in the private repo, photos in the public repo.
   The phone only changes its own posts; the computer's posts are shown as they are. */
'use strict';
const I = window.Imaging, S = window.Scheduler, TX = window.SPText, CM = window.CloudMerge;
const GEM = 'https://generativelanguage.googleapis.com/v1beta';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ================= words ================= */
const W = {
  el: {
    tabQueue: 'Ημερολόγιο', tabNew: 'Νέα', tabPosted: 'Ανέβηκαν', tabSettings: 'Ρυθμίσεις', qvWeek: 'Εβδομάδα', qvMonth: 'Μήνας', qvPosted: 'Ανεβασμένες', lWait: 'Περιμένουν', lPosted: 'Ανέβηκαν', calMonth: 'Όλος ο μήνας', calWeek: 'Μόνο η εβδομάδα', waitingN: n => `Περιμένουν να ανέβουν · ${n}`, recentUp: 'Ανέβηκαν πρόσφατα', allGo: 'Όλες ›', dayAll: '✕ Όλες', dayNone: 'Τίποτα αυτή τη μέρα.', prevTip: 'Πίσω', nextTip: 'Μπροστά', todayBtn: 'Σήμερα',
    cloudOn: 'Cloud ενεργό', cloudOff: 'Χωρίς σύνδεση', needSetup: 'Βάλε πρώτα τα στοιχεία σου στις Ρυθμίσεις (GitHub και Gemini).', goSettings: 'Ρυθμίσεις',
    upcoming: 'Επόμενες αναρτήσεις', lastPosted: 'Τελευταίο που ανέβηκε', emptySlot: 'κενή θέση', noQueue: 'Η ουρά είναι άδεια.',
    fromPc: 'από τον υπολογιστή', fromPhone: 'από το κινητό', newPost: 'Νέο post', continuePost: 'Συνέχισε το post', pkS1: 'Φωτογραφίες', pkS1h: '3–5 μιας δουλειάς', pkS2: 'Κείμενο', pkS2h: '2–3 λέξεις', pkS3: 'Ουρά', pkS3h: 'ανεβαίνει μόνο του', pkWillGo: 'Θα μπει', stepN: (n, of) => `Βήμα ${n} από ${of}`, nextText: 'Επόμενο: Κείμενο ›', backPhotosShort: '‹ Πίσω', rot90Tip: 'Γύρνα τη φωτογραφία 90°', rotated: 'Γύρισε 90°', tapBig: 'Πάτα = μεγάλη · κράτα = πριν · σύρε ← →', showSliders: '▴ Ρυθμίσεις', hideSliders: '▾ Κρύψε', doneOk: 'Έτοιμο ✓', baAfter: 'ΜΕΤΑ', baBefore: 'ΠΡΙΝ', gOne: n => `Στο Google ανεβαίνει μόνο η 1η φωτογραφία από τις ${n}.`, ggAdd: '＋ Ανέβασέ το και στο Google', ggInfo: 'Και στο Google: η 1η φωτογραφία, χωρίς hashtags. Θα φαίνεται σαν καινούργια, με τη μέρα που ανεβαίνει.', ggSlot: x => `Αυτόματα · ${x}`, ggNow: 'Τώρα', ggCancel: 'Ακύρωση Google', ggOk: x => `Για το Google: ${x}`, ggSoon: 'σε λίγο', ggToday: 'Σήμερα, σε λίγο', ggReview: 'σε έλεγχο', ggRejected: 'απορρίφθηκε', ggPhotosN: n => `📷 ${n} στις Φωτογραφίες`, ggPhotosErr: '📷 ✗', ggPriv: 'Έχει 🔒: θες σίγουρα και στο Google;', gLocked: 'Google κλειστό λόγω 🔒', gErr: 'Google: ', openGg: 'Άνοιξε στο Google', gNow: 'Αλλάζει κι εκεί αμέσως', toolS: { bright: 'Φως', contrast: 'Αντίθεση', warmth: 'Ζεστασιά', sat: 'Κορεσμός', sharp: 'Ευκρίνεια' }, autoOn: '✦ Αυτόματα', autoOffChip: '✦ Αυτόματα: όχι', autoDone: 'Αυτόματα χρώματα', autoRemoved: 'Χωρίς αυτόματα', toAll: 'Σε όλες', toAllDone: 'Ίδια σε όλες', checkTab: 'Έλεγχος', checkGo: 'Έλεγχος και ανέβασμα ›', ckSeen: (a, b) => `Φωτογραφίες: τις είδες ${a} από ${b}`, ckCrop: a => `Κοπή ${a} σε όλες`, ckCap: 'Caption έτοιμο', ckNoCap: 'Caption λείπει', ckSee: 'Δες ›', ckWrite: 'Γράψε ›', ckChange: 'Άλλαξε ›', ckDup: 'Ίσως ανέβηκε ξανά', tapFull: 'Κράτα = πριν · πάτα = όλη η οθόνη · σύρε ← →', cropMove: 'Σύρε = μετακίνηση · δύο δάχτυλα = zoom', delPhoto: 'Σβήσε αυτή τη φωτογραφία', fixQ: 'Κάτι λάθος; Πες το και το διορθώνω', fixPh: 'π.χ. δεν είναι foil, είναι χρυσό αυτοκόλλητο', fixSug: ['πιο σύντομο', 'χωρίς emoji'], fixRemember: 'Να το θυμάται και στις επόμενες αναρτήσεις', fixing: 'Διορθώνω…', fixed: r => `Διορθώθηκε${r ? ' · το θυμάται' : ''}`, rulesN: n => `Κανόνες (${n}) ›`, rulesTitle: 'Τι θυμάται το AI', rulesNone: 'Δεν υπάρχουν κανόνες ακόμα. Γράψε μια διόρθωση και τσέκαρε «Να το θυμάται».', ruleDel: 'Ο κανόνας σβήστηκε', setRules: 'Κανόνες για το κείμενο', holdBeforeSwipe: 'Κράτα = πριν · σύρε ← → = άλλη φωτογραφία', continueShort: 'Συνέχισε',
    takePhoto: '📷 Βγάλε φωτογραφία', fromLibrary: '🖼 Από τις φωτογραφίες', pickHint: 'Διάλεξε τις φωτογραφίες μιας δουλειάς. Όλες μαζί γίνονται ένα post (carousel).',
    back: '‹ Ημερολόγιο', next: 'Επόμενο ›', photoN: (a, b) => `Φωτογραφία ${a} / ${b}`, done: 'Έτοιμο ✓', backPhotos: '‹ Φωτογραφίες', backShort: '‹ Πίσω',
    edit: '✏ Επεξεργασία', moveL: '◀', moveR: '▶', del: '🗑', moveLTip: 'Μία θέση αριστερά', moveRTip: 'Μία θέση δεξιά', delTip: 'Σβήσε αυτή τη φωτογραφία',
    dragHint: 'Κράτα πατημένη μια μικρή φωτογραφία και σύρε τη για να αλλάξεις σειρά.', changeOrder: '↕ Σειρά φωτογραφιών', orderHint: 'Πάτα μια φωτογραφία και ◀ ▶, ή κράτα την πατημένη και σύρε τη.', orderSaved: '✓ Άλλαξε η σειρά', photoDeleted: n => `Σβήστηκε η φωτογραφία ${n}`, tapEdit: 'πάτα για επεξεργασία', discard: 'Σβήσε αυτό το post', discardQ: 'Να σβηστεί το post που ετοιμάζεις;', yesDiscard: 'Ναι, σβήσ\' το', cancel: 'Άκυρο',
    colours: 'Χρώματα', crop: 'Κοπή', style: s => `✨ Στυλ «${s}»`, styleOff: '✨ Στυλ: κλειστό', autoOnly: '✨ Αυτόματα', reset: '↺ Επαναφορά',
    bright: 'Φωτεινότητα', contrast: 'Αντίθεση', warmth: 'Ζεστασιά', sat: 'Κορεσμός', sharp: 'Ευκρίνεια', straighten: 'Ίσιωμα', zoom: 'Zoom',
    sameColours: 'Ίδια χρώματα σε όλες', sameCrop: 'Ίδια κοπή σε όλες', centre: '⊕ Κέντρο', holdBefore: 'κράτα το δάχτυλο πάνω της = Πριν',
    cropTip: 'σύρε = μετακίνηση · τσίμπημα = zoom · δύο δάχτυλα = στροφή', loading: 'Φορτώνει', notOpened: n => `Η φωτογραφία ${n} δεν άνοιξε.`,
    dupWarn: (n, l, d) => `⧉ Η φωτογραφία ${n} μοιάζει με κάτι που ανέβηκε ή περιμένει ήδη${l ? ` (${l}${d ? ' · ' + d : ''})` : ''}.`,
    text: 'Κείμενο', note: 'Η σημείωσή σου', notePh: 'π.χ. gold foil stickers, cut out', gloss: 'Λεξικό:', write: '✦ Γράψε caption', writing: '✦ Γράφει…',
    caption: 'Caption', greek: 'Ελληνικά', tags: 'Hashtags', altTitle: n => `Alt text (κρυφή περιγραφή για SEO) · ${n}`, seeIt: '👁 Δες το',
    when: 'Πότε', nextSlot: 'Επόμενη κενή θέση', myTime: 'Δική μου ώρα', toQueue: '☁ Στην ουρά', noCaption: 'Γράψε πρώτα κείμενο (ή πάτα «Γράψε caption»).',
    noPlatform: 'Διάλεξε Instagram ή Facebook.', pastTime: 'Η ώρα αυτή έχει περάσει.', preparing: 'Ετοιμάζει φωτογραφίες', uploading: 'Ανεβαίνει στο cloud',
    upPhoto: (a, b) => `Φωτογραφία ${a} από ${b}`, upQueue: 'Ουρά και πρόγραμμα', queuedOk: w => `Μπήκε στην ουρά ✓ · ${w}`,
    wfErr: m => `Μπήκε στην ουρά, αλλά το πρόγραμμα δεν ενημερώθηκε (${m}). Δώσε στο token και «Workflows: Read and write».`,
    privateLbl: '🔒 Όχι στο website', privateTip: 'Δεν μπαίνει στην ιστοσελίδα σου: προστίθεται το #private στο τέλος', privateBadge: 'Όχι στο website (#private)',
    fixText: '✏ Διόρθωσε κείμενο', takeDown: '⤓ Κατέβασε το post', fbNowPhone: 'Αλλάζει σε ~1 λεπτό, όταν πατήσεις «Αποθήκευση».',
    igNoEdit: 'Δεν αλλάζει από εφαρμογές: πάτα «Αντιγραφή και άνοιγμα», μετά ⋯ → Επεξεργασία → Επικόλληση.', copyOpenIg: '📋 Αντιγραφή και άνοιγμα Instagram',
    saveFb: 'Αποθήκευση στο Facebook', copied: 'Αντιγράφηκε. Στο Instagram: ⋯ → Επεξεργασία → Επικόλληση.', downFrom: n => `Από πού να κατέβει το «${n}»;`, downBtn: '⤓ Κατέβασε',
    downWarn: 'Αυτό δεν αναιρείται. Το post μένει στο «Ανέβηκαν» με την ένδειξη «κατέβηκε», και μπορείς να το ξαναβάλεις στην ουρά.',
    downMark: d => `⤓ κατέβηκε · ${d}`, downPending: '⤓ κατεβαίνει…', textPending: 'Το Facebook αλλάζει σε ~1 λεπτό.', againQueue: '☁ Ξανά στην ουρά', againDone: 'Μπήκε στο «Νέο», έτοιμο για αλλαγές και ουρά.',
    searching: 'Ψάχνει…', updatedN: (w, n) => `✓ Ενημερώθηκε ${w} · ${n === 1 ? '1 νέα ανάρτηση' : n + ' νέες αναρτήσεις'}`, updatedNone: w => `✓ Ενημερώθηκε ${w} · τίποτα νέο`,
    upOk: w => `✓ Ανέβηκε στο cloud · στην ουρά ${w}`, newTag: 'ΝΕΟ', allN: n => `Όλες (${n}) ›`, fewer: 'Λιγότερες ▴', thisWeek: 'Αυτή την εβδομάδα', nextWeek: 'Την άλλη εβδομάδα',
    dShort: ['Κυ', 'Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα'], schedLink: x => `✎ Πρόγραμμα: ${x}`, schedNone: 'καμία μέρα', schedTitle: 'Αυτόματο πρόγραμμα',
    schedHint: 'Οι μέρες και οι ώρες που οι αναρτήσεις παίρνουν τις κενές θέσεις. Ίδιο με τον υπολογιστή.', perWeek: n => `${n} αναρτήσεις / εβδομάδα`,
    schedSaved: 'Το πρόγραμμα άλλαξε. Οι αναρτήσεις του υπολογιστή μετακινούνται όταν ανοίξει ο υπολογιστής.',
    retryNow: '↻ Δοκίμασε ξανά τώρα', retryNext: w => `Στην επόμενη κενή θέση · ${w}`, retryHint: '«Τώρα»: ανεβαίνει σε ~1 λεπτό, και με τον υπολογιστή κλειστό.', retrySent: 'Ανεβαίνει σε ~1 λεπτό.',
    notPosted: '✗ Δεν ανέβηκε', pcSync: 'Οι αλλαγές περνούν και στον υπολογιστή. Χρώματα και κοπή φωτογραφιών αλλάζουν μόνο στον υπολογιστή.',
    mTitle: '🎵 Μουσική για τα Reels', mHappy: 'Χαρούμενες', mPro: 'Επαγγελματικές', mMine: n => `Δικές μου · ${n}`, mOnPhone: 'στο κινητό', mDel: 'Διέγραψέ τη (και από τον υπολογιστή)', mDelShort: 'Διαγραφή', mHowTo: 'Σύρε αριστερά = διαγραφή · κράτα πατημένο και σύρε = σειρά.', mOrderDone: 'Νέα σειρά (περνά και στον υπολογιστή).', mDeleted: n => `Διαγράφηκε: ${n}`, mDelFail: 'Δεν διαγράφηκε. Δοκίμασε ξανά.', mUndoLate: 'Ο υπολογιστής την έχει ήδη βγάλει. Πρόσθεσέ την ξανά από εκεί.', mDl: '↓ κατεβαίνει…', mDlFail: '✗ δεν κατέβηκε',
    mHint: 'Τα MP3 που προσθέτεις στον υπολογιστή έρχονται εδώ μόνα τους (και σβήνουν αν τα σβήσεις εκεί). Η διαγραφή εδώ τη σβήνει και από τον υπολογιστή. Θα παίζουν στα Reels από το κινητό.', mNoMine: 'Δεν έχεις βάλει δικά σου MP3 στον υπολογιστή.',
    reqSent: 'Στάλθηκε · γίνεται σε ~1 λεπτό.', needActions: 'Το token του κινητού θέλει και την άδεια «Actions: Read and write» (GitHub → Settings → Developer settings → το token σου).',
    changeText: '✏ Άλλαξε κείμενο', changeTime: '🕑 Άλλαξε ώρα', save: 'Αποθήκευση', changed: 'Άλλαξε.', downloading: 'Κατεβάζει τις φωτογραφίες…', draftBusy: 'Τελείωσε ή σβήσε πρώτα το post που φτιάχνεις.',
    titleEdit: 'Τίτλος (μόνο στην εφαρμογή)', clientPh: 'Πελάτης', titlePh: 'Τίτλος', ok: 'OK',
    aiLimit: 'Το δωρεάν όριο του Gemini για σήμερα τελείωσε. Δοκίμασε αργότερα ή γράψε το κείμενο μόνος σου.', aiErr: 'Το AI δεν απάντησε: ', noKey: 'Βάλε το κλειδί του Gemini στις Ρυθμίσεις.',
    searchPh: 'Αναζήτηση (π.χ. JET24, stickers)', noPosted: 'Δεν έχει ανέβει τίποτα ακόμα.', noMatch: 'Δεν βρέθηκε τίποτα.', postsN: n => `${n} post${n === 1 ? '' : 's'}`,
    openIg: 'Άνοιξε στο Instagram ↗', openFb: 'Άνοιξε στο Facebook ↗', postedOn: d => `Ανέβηκε ${d}`, waitingFor: d => `Θα ανέβει ${d}`, failed: 'Δεν ανέβηκε',
    remove: 'Βγάλε από την ουρά', removed: 'Βγήκε από την ουρά.', undo: 'Αναίρεση', reelTap: '▶ Πάτα για να δεις το βίντεο', videoPc: 'Τα βίντεο (Reels) ξαναμπαίνουν στην ουρά από τον υπολογιστή.', pcOnly: 'Αυτό το post άλλαζει μόνο από τον υπολογιστή.', close: 'Κλείσε',
    setTitle: 'Ρυθμίσεις', setMusic: 'Μουσική', setSched: 'Πρόγραμμα', setLang: 'Γλώσσα', setConn: 'Σύνδεση · μία φορά', setGh: 'GitHub', setGem: 'Gemini', setChk: 'Έλεγχος σύνδεσης', setBack: 'Ρυθμίσεις', checkAgain: 'Έλεγξε', setNeed: 'Βάλε πρώτα GitHub και Gemini (μία φορά).', ghUser: 'Χρήστης GitHub', ghToken: 'GitHub token (για το κινητό)', ghTokenHint: 'Fine-grained token · repos socialpost-queue και socialpost-images · Contents και Workflows → Read and write',
    qRepo: 'Ιδιωτικό repo (ουρά)', iRepo: 'Δημόσιο repo (φωτογραφίες)', gemKey: 'Κλειδί Gemini', saved: 'αποθηκευμένο ✓', saveBtn: 'Αποθήκευση', check: 'Έλεγχος σύνδεσης',
    keysHere: 'Τα κλειδιά μένουν μόνο σε αυτό το κινητό. Μην τα στείλεις πουθενά.', forget: 'Σβήσε τα κλειδιά από το κινητό', lang: 'Γλώσσα',
    chkQueue: 'Ουρά (ιδιωτικό repo)', chkImages: 'Φωτογραφίες (δημόσιο repo)', chkShared: 'Ρυθμίσεις από τον υπολογιστή', chkGem: 'Gemini',
    noShared: 'λείπουν: άνοιξε την εφαρμογή του υπολογιστή και πάτα «Ανέβασε στο cloud» μία φορά', savedOk: 'Αποθηκεύτηκε.', refreshFail: 'Δεν φορτώθηκε το cloud: ',
    install: 'Για να μπει στην αρχική οθόνη: Safari → Κοινοποίηση → «Προσθήκη στην οθόνη Αφετηρίας».'
  },
  en: {
    tabQueue: 'Calendar', tabNew: 'New', tabPosted: 'Posted', tabSettings: 'Settings', qvWeek: 'Week', qvMonth: 'Month', qvPosted: 'Posted', lWait: 'Waiting', lPosted: 'Posted', calMonth: 'Whole month', calWeek: 'Just the week', waitingN: n => `Waiting to go up · ${n}`, recentUp: 'Posted lately', allGo: 'All ›', dayAll: '✕ All', dayNone: 'Nothing on this day.', prevTip: 'Back', nextTip: 'Forward', todayBtn: 'Today',
    cloudOn: 'Cloud on', cloudOff: 'Not connected', needSetup: 'First put your details in Settings (GitHub and Gemini).', goSettings: 'Settings',
    upcoming: 'Next posts', lastPosted: 'Last posted', emptySlot: 'empty slot', noQueue: 'The queue is empty.',
    fromPc: 'from the computer', fromPhone: 'from the phone', newPost: 'New post', continuePost: 'Continue the post', pkS1: 'Photos', pkS1h: '3–5 of one job', pkS2: 'Text', pkS2h: '2–3 words', pkS3: 'Queue', pkS3h: 'goes up by itself', pkWillGo: 'It will go', stepN: (n, of) => `Step ${n} of ${of}`, nextText: 'Next: Text ›', backPhotosShort: '‹ Back', rot90Tip: 'Turn the photo 90°', rotated: 'Turned 90°', tapBig: 'Tap = big · hold = before · swipe ← →', showSliders: '▴ Settings', hideSliders: '▾ Hide', doneOk: 'Done ✓', baAfter: 'AFTER', baBefore: 'BEFORE', gOne: n => `Only photo 1 of ${n} goes to Google.`, ggAdd: '＋ Post it on Google too', ggInfo: 'On Google too: photo 1, no hashtags. It shows as new, with the day it goes up.', ggSlot: x => `Automatically · ${x}`, ggNow: 'Now', ggCancel: 'Cancel Google', ggOk: x => `For Google: ${x}`, ggSoon: 'soon', ggToday: 'Today, in a few minutes', ggReview: 'in review', ggRejected: 'rejected', ggPhotosN: n => `📷 ${n} in Photos`, ggPhotosErr: '📷 ✗', ggPriv: 'It has 🔒: on Google anyway?', gLocked: 'Google off because of 🔒', gErr: 'Google: ', openGg: 'Open on Google', gNow: 'Changes there at once', toolS: { bright: 'Light', contrast: 'Contrast', warmth: 'Warmth', sat: 'Colour', sharp: 'Sharpness' }, autoOn: '✦ Auto', autoOffChip: '✦ Auto: off', autoDone: 'Auto colours', autoRemoved: 'No auto colours', toAll: 'To all', toAllDone: 'Same on all', checkTab: 'Check', checkGo: 'Check and post ›', ckSeen: (a, b) => `Photos: you saw ${a} of ${b}`, ckCrop: a => `Crop ${a} on all`, ckCap: 'Caption ready', ckNoCap: 'No caption yet', ckSee: 'See ›', ckWrite: 'Write ›', ckChange: 'Change ›', ckDup: 'Maybe posted before', tapFull: 'Hold = before · tap = whole screen · swipe ← →', cropMove: 'Drag = move · two fingers = zoom', delPhoto: 'Delete this photo', fixQ: 'Something wrong? Say it and I fix it', fixPh: 'e.g. it is not foil, it is gold vinyl', fixSug: ['shorter', 'no emoji'], fixRemember: 'Remember it for the next posts too', fixing: 'Fixing…', fixed: r => `Fixed${r ? ' · remembered' : ''}`, rulesN: n => `Rules (${n}) ›`, rulesTitle: 'What the AI remembers', rulesNone: 'No rules yet. Write a correction and tick «Remember it».', ruleDel: 'Rule deleted', setRules: 'Rules for the text', holdBeforeSwipe: 'Hold = before · swipe ← → = other photo', continueShort: 'Continue',
    takePhoto: '📷 Take a photo', fromLibrary: '🖼 From your photos', pickHint: 'Choose the photos of one job. Together they make one post (carousel).',
    back: '‹ Calendar', next: 'Next ›', photoN: (a, b) => `Photo ${a} / ${b}`, done: 'Done ✓', backPhotos: '‹ Photos', backShort: '‹ Back',
    edit: '✏ Edit', moveL: '◀', moveR: '▶', del: '🗑', moveLTip: 'One place left', moveRTip: 'One place right', delTip: 'Delete this photo',
    dragHint: 'Hold a small photo and drag it to change the order.', changeOrder: '↕ Photo order', orderHint: 'Tap a photo and ◀ ▶, or hold it and drag.', orderSaved: '✓ Order changed', photoDeleted: n => `Photo ${n} deleted`, tapEdit: 'tap to edit', discard: 'Delete this post', discardQ: 'Delete the post you are making?', yesDiscard: 'Yes, delete it', cancel: 'Cancel',
    colours: 'Colours', crop: 'Crop', style: s => `✨ Style "${s}"`, styleOff: '✨ Style: off', autoOnly: '✨ Automatic', reset: '↺ Revert',
    bright: 'Brightness', contrast: 'Contrast', warmth: 'Warmth', sat: 'Saturation', sharp: 'Sharpness', straighten: 'Straighten', zoom: 'Zoom',
    sameColours: 'Same colours for all', sameCrop: 'Same crop for all', centre: '⊕ Centre', holdBefore: 'hold your finger on it = Before',
    cropTip: 'drag = move · pinch = zoom · two fingers = turn', loading: 'Loading', notOpened: n => `Photo ${n} could not be opened.`,
    dupWarn: (n, l, d) => `⧉ Photo ${n} looks like one already posted or waiting${l ? ` (${l}${d ? ' · ' + d : ''})` : ''}.`,
    text: 'Text', note: 'Your note', notePh: 'e.g. gold foil stickers, cut out', gloss: 'Glossary:', write: '✦ Write caption', writing: '✦ Writing…',
    caption: 'Caption', greek: 'Greek', tags: 'Hashtags', altTitle: n => `Alt text (hidden description for SEO) · ${n}`, seeIt: '👁 See it',
    when: 'When', nextSlot: 'Next free slot', myTime: 'My own time', toQueue: '☁ Add to queue', noCaption: 'Write a text first (or press "Write caption").',
    noPlatform: 'Choose Instagram or Facebook.', pastTime: 'That time has passed.', preparing: 'Preparing photos', uploading: 'Uploading to the cloud',
    upPhoto: (a, b) => `Photo ${a} of ${b}`, upQueue: 'Queue and schedule', queuedOk: w => `Queued ✓ · ${w}`,
    wfErr: m => `Queued, but the schedule was not updated (${m}). Give the token "Workflows: Read and write" too.`,
    privateLbl: '🔒 Not on the website', privateTip: 'Kept off your website: #private is added at the end', privateBadge: 'Not on the website (#private)',
    fixText: '✏ Fix the text', takeDown: '⤓ Take the post down', fbNowPhone: 'Changes in ~1 minute when you press “Save”.',
    igNoEdit: 'Apps cannot change it: press “Copy and open”, then ⋯ → Edit → Paste.', copyOpenIg: '📋 Copy and open Instagram',
    saveFb: 'Save to Facebook', copied: 'Copied. On Instagram: ⋯ → Edit → Paste.', downFrom: n => `Where should “${n}” be taken down from?`, downBtn: '⤓ Take down',
    downWarn: 'This cannot be undone. The post stays in “Posted” marked “taken down”, and you can put it back in the queue.',
    downMark: d => `⤓ taken down · ${d}`, downPending: '⤓ being taken down…', textPending: 'Facebook changes in ~1 minute.', againQueue: '☁ Back to the queue', againDone: 'Added to “New”, ready for changes and the queue.',
    searching: 'Looking…', updatedN: (w, n) => `✓ Updated ${w} · ${n === 1 ? '1 new post' : n + ' new posts'}`, updatedNone: w => `✓ Updated ${w} · nothing new`,
    upOk: w => `✓ In the cloud · queued for ${w}`, newTag: 'NEW', allN: n => `All (${n}) ›`, fewer: 'Fewer ▴', thisWeek: 'This week', nextWeek: 'Next week',
    dShort: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], schedLink: x => `✎ Schedule: ${x}`, schedNone: 'no days', schedTitle: 'Automatic schedule',
    schedHint: 'The days and times new posts take the free slots. Same as on the computer.', perWeek: n => `${n} posts / week`,
    schedSaved: 'Schedule changed. The computer\'s posts move when the computer opens.',
    retryNow: '↻ Try again now', retryNext: w => `In the next free slot · ${w}`, retryHint: '“Now”: goes up in ~1 minute, also with the computer off.', retrySent: 'Goes up in ~1 minute.',
    notPosted: '✗ Not posted', pcSync: 'Changes go to the computer too. Photo colours and crop change only on the computer.',
    mTitle: '🎵 Music for Reels', mHappy: 'Happy', mPro: 'Professional', mMine: n => `Mine · ${n}`, mOnPhone: 'on the phone', mDel: 'Delete it (from the computer too)', mDelShort: 'Delete', mHowTo: 'Swipe left = delete · hold and drag = order.', mOrderDone: 'New order (goes to the computer too).', mDeleted: n => `Deleted: ${n}`, mDelFail: 'Not deleted. Try again.', mUndoLate: 'The computer has already taken it out. Add it again there.', mDl: '↓ downloading…', mDlFail: '✗ not downloaded',
    mHint: 'The MP3s you add on the computer come here by themselves (and go when you remove them there). Deleting here deletes it from the computer too. They will play in Reels made on the phone.', mNoMine: 'You have not added your own MP3s on the computer.',
    reqSent: 'Sent · done in ~1 minute.', needActions: 'The phone token also needs the “Actions: Read and write” permission (GitHub → Settings → Developer settings → your token).',
    changeText: '✏ Change the text', changeTime: '🕑 Change the time', save: 'Save', changed: 'Changed.', downloading: 'Downloading the photos…', draftBusy: 'Finish or delete the post you are making first.',
    titleEdit: 'Title (only in the app)', clientPh: 'Client', titlePh: 'Title', ok: 'OK',
    aiLimit: "Gemini's free limit for today is used up. Try later or write the text yourself.", aiErr: 'The AI did not answer: ', noKey: 'Put the Gemini key in Settings.',
    searchPh: 'Search (e.g. JET24, stickers)', noPosted: 'Nothing posted yet.', noMatch: 'Nothing found.', postsN: n => `${n} post${n === 1 ? '' : 's'}`,
    openIg: 'Open on Instagram ↗', openFb: 'Open on Facebook ↗', postedOn: d => `Posted ${d}`, waitingFor: d => `Goes up ${d}`, failed: 'Not posted',
    remove: 'Take out of the queue', removed: 'Taken out of the queue.', undo: 'Undo', reelTap: '▶ Tap to watch the video', videoPc: 'Videos (Reels) go back to the queue from the computer.', pcOnly: 'This post can only be changed on the computer.', close: 'Close',
    setTitle: 'Settings', setMusic: 'Music', setSched: 'Schedule', setLang: 'Language', setConn: 'Connection · once', setGh: 'GitHub', setGem: 'Gemini', setChk: 'Check the connection', setBack: 'Settings', checkAgain: 'Check', setNeed: 'First put in GitHub and Gemini (once).', ghUser: 'GitHub user', ghToken: 'GitHub token (for the phone)', ghTokenHint: 'Fine-grained token · repos socialpost-queue and socialpost-images · Contents and Workflows → Read and write',
    qRepo: 'Private repo (queue)', iRepo: 'Public repo (photos)', gemKey: 'Gemini key', saved: 'saved ✓', saveBtn: 'Save', check: 'Check the connection',
    keysHere: 'The keys stay only on this phone. Never send them anywhere.', forget: 'Delete the keys from the phone', lang: 'Language',
    chkQueue: 'Queue (private repo)', chkImages: 'Photos (public repo)', chkShared: 'Settings from the computer', chkGem: 'Gemini',
    noShared: 'missing: open the computer app and press "Upload to cloud" once', savedOk: 'Saved.', refreshFail: 'The cloud did not load: ',
    install: 'To put it on the home screen: Safari → Share → "Add to Home Screen".'
  }
};
const lang = () => ((P.cfg.lang || P.shared?.settings?.lang || 'el') === 'en' ? 'en' : 'el');
const t = (k, ...a) => { const v = W[lang()][k] ?? W.el[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const locale = () => (lang() === 'en' ? 'en-GB' : 'el-GR');
function fmtTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return `${TX.L[lang()].days[d.getDay()]} ${d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', hour12: false })}`;
}

/* ================= state ================= */
const loadCfg = () => { try { return JSON.parse(localStorage.getItem('sp.cfg')) || {}; } catch { return {}; } };
const P = {
  cfg: Object.assign({ owner: '', queueRepo: 'socialpost-queue', imagesRepo: 'socialpost-images', token: '', geminiKey: '', lang: '', model: '' }, loadCfg()),
  shared: null, queue: { posts: [], removed: [] }, results: {}, requests: [], loadedAt: 0, online: false,
  tab: 'queue', d: null, cur: 0, edit: null, etab: 'colours', panelLow: false, busy: {}, search: ''
};
try { const c = JSON.parse(localStorage.getItem('sp.cache')); if (c) { P.shared = c.shared; P.queue = c.queue || P.queue; P.results = c.results || {}; P.requests = c.requests || []; P.music = c.music || []; P.rules = c.rules || []; P.loadedAt = c.loadedAt || 0; } } catch { /* first time */ }
const saveCfg = () => localStorage.setItem('sp.cfg', JSON.stringify(P.cfg));
const ready = () => !!(P.cfg.owner && P.cfg.token && P.cfg.queueRepo && P.cfg.imagesRepo);
const qRepo = () => `${P.cfg.owner}/${P.cfg.queueRepo}`;
const iRepo = () => `${P.cfg.owner}/${P.cfg.imagesRepo}`;
const slots = () => (P.shared?.slots?.length ? P.shared.slots : S.defaultSlots());
const shopTags = () => P.shared?.settings?.shopTags || '#cyprusgraphics #limassol #cyprus #λεμεσος';

/* ================= GitHub ================= */
async function gh(path, opt = {}) {
  const r = await fetch('https://api.github.com' + path, {
    ...opt, cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + P.cfg.token, 'X-GitHub-Api-Version': '2022-11-28', ...(opt.body ? { 'Content-Type': 'application/json' } : {}), ...(opt.headers || {}) }
  });
  const raw = opt.raw;
  const body = raw ? await r.text() : await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error((!raw && body.message) || ('GitHub ' + r.status)); e.status = r.status; throw e; }
  return body;
}
const b64e = str => { const by = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < by.length; i += 0x8000) s += String.fromCharCode(...by.subarray(i, i + 0x8000)); return btoa(s); };
const b64d = b => new TextDecoder().decode(Uint8Array.from(atob(String(b || '').replace(/\s/g, '')), c => c.charCodeAt(0)));
async function getFile(repo, path) { try { return await gh(`/repos/${repo}/contents/${path}`); } catch (e) { if (e.status === 404) return null; throw e; } }
async function readText(repo, path, f) {
  if (f && f.content) return b64d(f.content);
  if (f && f.size) return gh(`/repos/${repo}/contents/${path}`, { raw: true, headers: { Accept: 'application/vnd.github.raw+json' } });   // bigger than 1MB
  return null;
}
async function getJson(repo, path, dflt) {
  const f = await getFile(repo, path);
  try { const s = await readText(repo, path, f); return s ? JSON.parse(s) : dflt; } catch { return dflt; }
}
const pause = ms => new Promise(r => setTimeout(r, ms));
async function putFile(repo, path, base64, message) {
  for (let i = 0; ; i++) {
    const old = await getFile(repo, path);
    try { return await gh(`/repos/${repo}/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message, content: base64, sha: old?.sha }) }); }
    catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
async function putIfChanged(repo, path, text, message) {
  const old = await getFile(repo, path);
  if (old && (await readText(repo, path, old)) === text) return false;
  await putFile(repo, path, b64e(text), message);
  return true;
}
/* queue.json: read, change with fn ({posts, removed}), write; again if the computer wrote at the same moment */
async function updateQueue(fn) {
  for (let i = 0; ; i++) {
    const old = await getFile(qRepo(), 'queue.json');
    let q = { posts: [], removed: [] };
    try { const s = await readText(qRepo(), 'queue.json', old); if (s) q = JSON.parse(s); } catch { /* broken: start again */ }
    const next = fn(q);
    // notes of changes the computer made to the phone's posts: already in the posts, so marked as seen
    const edits = CM.markTaken(next.edits || q.edits || [], CM.editsFor(q, 'phone').map(e => e.id));
    const text = JSON.stringify({ updated: new Date().toISOString(), posts: next.posts, removed: next.removed || [], edits }, null, 2);
    try {
      await gh(`/repos/${qRepo()}/contents/queue.json`, { method: 'PUT', body: JSON.stringify({ message: 'SocialPost queue (phone)', content: b64e(text), sha: old?.sha }) });
      P.queue = { posts: next.posts, removed: next.removed || [], edits }; cacheCloud();
      return next.posts;
    } catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
async function updateSchedule(posts) {
  return putIfChanged(qRepo(), '.github/workflows/publish.yml', S.workflowYaml(CM.pendingTimes(posts, P.results), new Date()), 'SocialPost schedule (phone)');
}
function cacheCloud() { try { localStorage.setItem('sp.cache', JSON.stringify({ shared: P.shared, queue: P.queue, results: P.results, requests: P.requests, music: P.music, rules: P.rules, loadedAt: P.loadedAt })); } catch { /* full */ } }
const clock = ms => new Date(ms).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', hour12: false });
async function loadCloud(showErr) {
  if (!ready()) return;
  const before = new Set((P.queue.posts || []).map(p => p.id));
  P.loading = true; if (P.tab === 'queue') queueTop();
  try {
    const [shared, q, results, rq, mu, rl] = await Promise.all([getJson(qRepo(), 'shared.json', null), getJson(qRepo(), 'queue.json', { posts: [], removed: [] }), getJson(qRepo(), 'results.json', {}),
      getJson(qRepo(), 'requests.json', { list: [] }), getJson(qRepo(), 'music.json', { list: [] }), getJson(qRepo(), 'rules.json', { list: [] }).catch(() => null)]);
    if (rl) P.rules = rl.list || [];
    if (shared) P.shared = shared;
    P.queue = { posts: q.posts || [], removed: q.removed || [], edits: q.edits || [] }; P.results = results || {}; P.requests = rq.list || [];
    P.music = (mu && mu.list) || [];
    P.loadedAt = Date.now(); P.online = true; cacheCloud();
    if (P.d) markDups();
    if (showErr) {
      const n = P.queue.posts.filter(p => !before.has(p.id) && !isDone(p)).length;
      toast(n ? t('updatedN', clock(P.loadedAt), n) : t('updatedNone', clock(P.loadedAt)), { ok: true });
    }
    syncMusic();
    replanGgP().catch(() => null);
  } catch (e) { P.online = false; if (showErr) toast(t('refreshFail') + e.message, { bad: true }); }
  P.loading = false;
  render();
}

/* ================= draft storage (survives the phone closing the app) ================= */
const DB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((res, rej) => {
      const r = indexedDB.open('socialpost', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => rej(r.error);
    });
  },
  async run(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const tx = db.transaction('kv', mode); const q = fn(tx.objectStore('kv')); tx.oncomplete = () => res(q && q.result); tx.onerror = () => rej(tx.error); }); },
  put(k, v) { return this.run('readwrite', s => s.put(v, k)).catch(() => null); },
  get(k) { return this.run('readonly', s => s.get(k)).catch(() => null); },
  del(k) { return this.run('readwrite', s => s.delete(k)).catch(() => null); }
};
const META_KEYS = ['id', 'aspect', 'note', 'bilingual', 'caption', 'captionEl', 'hashtags', 'title', 'client', 'titleManual', 'alts', 'platforms', 'private', 'manual', 'time', 'step', 'tab'];
let draftTimer = null;
function saveDraft() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    if (!P.d) { DB.del('draft'); return; }
    const meta = {}; META_KEYS.forEach(k => { meta[k] = P.d[k]; });
    meta.photos = P.d.photos.map(p => ({ id: p.id, name: p.name, w: p.w, h: p.h, adj: p.adj, crop: p.crop, hashes: p.hashes, rot: p.rot || 0, seen: !!p.seen }));
    DB.put('draft', meta);
  }, 400);
}
async function restoreDraft() {
  const meta = await DB.get('draft'); if (!meta || !meta.photos?.length) return;
  const d = { ...meta, photos: [] };
  for (const m of meta.photos) {
    const blob = await DB.get('ph:' + m.id); if (!blob) continue;
    try { const img = await loadImg(blob); d.photos.push(setImages({ ...m }, toCanvas(img, m.w, m.h))); } catch { /* lost */ }
  }
  if (d.photos.length) { P.d = d; markDups(); }
}
async function discardDraft() {
  if (P.d) for (const p of P.d.photos) { DB.del('ph:' + p.id); DB.del('orig:' + p.id); }
  DB.del('draft'); P.d = null; P.edit = null; P.cur = 0;
}

/* ================= photos ================= */
function canvasOf(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function toCanvas(img, w, h) { const c = canvasOf(w, h); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height); return c; }
function loadImg(blob) {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(blob); const im = new Image();
    im.onload = () => { res(im); setTimeout(() => URL.revokeObjectURL(u), 1000); };
    im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('decode')); };
    im.src = u;   // the browser turns the photo upright (EXIF) by itself
  });
}
const toBlob = (c, q) => new Promise(res => c.toBlob(res, 'image/jpeg', q));
function blobB64(blob) { return new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(blob); }); }
function smallData(src, w, h, crop) {
  const c = canvasOf(w, h); const x = c.getContext('2d', { willReadFrequently: true });
  if (crop) x.drawImage(src, crop.x, crop.y, crop.w, crop.h, 0, 0, w, h); else x.drawImage(src, 0, 0, w, h);
  return x.getImageData(0, 0, w, h).data;
}
function photoHashes(prev) {
  const full = I.dHashRGBA(smallData(prev, 90, 80), 90, 80);
  const r = I.cropRect(prev.width, prev.height, I.defaultCrop('4:5'));
  return [full, I.dHashRGBA(smallData(prev, 90, 80, r), 90, 80)];
}
/* full working copy (max 2400 px) + quick screen copy (max 1400 px), like the computer */
function setImages(ph, full) {
  ph.img = full; ph.w = full.width; ph.h = full.height;
  const k = Math.min(1, 1400 / Math.max(full.width, full.height));
  ph.prev = k < 1 ? toCanvas(full, full.width * k, full.height * k) : full;
  return ph;
}
function look(ph, useStyle) {
  const k = Math.min(1, 220 / Math.max(ph.prev.width, ph.prev.height));
  const data = smallData(ph.prev, Math.max(1, Math.round(ph.prev.width * k)), Math.max(1, Math.round(ph.prev.height * k)));
  const auto = I.analyseAuto(data);
  const st = P.shared?.style;
  const style = useStyle && st && st.target ? I.matchStyle(data, auto, st.target, (st.strength ?? 80) / 100, st.learn ? st.learned : null) : null;
  ph.adj.auto = auto; ph.adj.style = style; ph.adj.styleName = style ? st.name : null;
}
async function addFiles(files) {
  files = [...files].filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));
  if (!files.length) return;
  if (!P.d) newDraft();
  const first = P.d.photos.length;
  P.prog = { done: 0, total: files.length, name: '' }; render();
  const st = P.shared?.style;
  for (const f of files) {
    P.prog.name = f.name; updProg();
    try {
      const im = await loadImg(f);
      const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight));
      const full = toCanvas(im, im.naturalWidth * k, im.naturalHeight * k);
      const ph = setImages({ id: uid('p'), name: f.name, adj: I.defaultAdj(), crop: I.defaultCrop(P.d.aspect) }, full);
      ph.hashes = photoHashes(ph.prev);
      look(ph, false); setAuto(ph, true);   // «✦ Αυτόματα»: values worked out for this photo, on by itself
      await DB.put('ph:' + ph.id, await toBlob(full, 0.92));
      // the original file too: the posted photo is made from it (all its pixels), one photo at a time
      await DB.put('orig:' + ph.id, f).catch(() => null);
      P.d.photos.push(ph);
    } catch { toast(t('notOpened', P.d.photos.length + 1), { bad: true }); }
    P.prog.done++; updProg();
  }
  P.prog = null; P.cur = clamp(first, 0, Math.max(0, P.d.photos.length - 1));   // start from the first new photo
  markDups(); saveDraft(); render();
}
function newDraft() {
  P.d = { id: uid('m'), aspect: '4:5', note: '', bilingual: P.shared?.settings?.greekDefault !== false, caption: '', captionEl: '', hashtags: '', title: '', client: '', titleManual: false,
    alts: [], platforms: { ig: true, fb: true, gg: gOnP() }, private: false, manual: false, time: null, step: 'photos', photos: [] };
}
/* duplicate check against what was posted (computer + phone) and what waits in the queue */
function markDups() {
  if (!P.d) return;
  const s = P.shared?.settings || {};
  if (s.dupCheck === false) { P.d.photos.forEach(p => { p.dupe = null; }); return; }
  const th = s.dupThreshold || 10;
  const hist = (P.shared?.history || []).map(h => ({ h: h.h, l: h.l, d: h.d }));
  for (const p of P.queue.posts || []) (p.hashes || []).forEach(h => hist.push({ h, l: p.title || '', d: p.time }));
  for (const ph of P.d.photos) {
    const m = ph.hashes && hist.find(x => x.h && x.h.length && I.minDistance(ph.hashes, x.h) <= th);
    ph.dupe = m ? { l: m.l, d: m.d } : null;
  }
}
/* draws a photo (crop + colours) on a canvas; margin shows a bit around the crop */
function drawTo(cv, ph, withColours, margin, quick) {
  const r0 = I.cropRect(ph.w, ph.h, ph.crop);
  const m = margin || 0;
  const r = m ? { x: r0.x - r0.w * m, y: r0.y - r0.h * m, w: r0.w * (1 + 2 * m), h: r0.h * (1 + 2 * m), angle: r0.angle } : r0;
  const x = cv.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#121314'; x.fillRect(0, 0, cv.width, cv.height);
  x.imageSmoothingQuality = 'high';
  const src = (r.w / ph.w) * ph.prev.width < cv.width * 0.9 ? ph.img : ph.prev;
  I.drawCropped(x, src, ph.w, ph.h, r, cv.width, cv.height);
  if (withColours) {
    const img = x.getImageData(0, 0, cv.width, cv.height);
    I.applyAdj(img.data, ph.adj);
    if (ph.adj.sharp && !quick) I.sharpen(img.data, cv.width, cv.height, ph.adj.sharp);
    x.putImageData(img, 0, 0);
  }
  return { r0, r };
}
/* Small copy for the AI (maxW), or the posted photo: from the original file (all its pixels), as wide as the
   platform takes (Instagram 1440, Facebook 2048), with light sharpening after the resize. */
async function renderOut(ph, aspect, maxW, platW) {
  if (maxW) {
    const o = I.outputSize(aspect); let W2 = o.w, H2 = o.h;
    if (W2 > maxW) { H2 = Math.round(H2 * maxW / W2); W2 = maxW; }
    const c = canvasOf(W2, H2); const x = c.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high';
    I.drawCropped(x, ph.prev, ph.w, ph.h, I.cropRect(ph.w, ph.h, ph.crop), W2, H2);
    const img = x.getImageData(0, 0, W2, H2); I.applyAdj(img.data, ph.adj);
    if (ph.adj.sharp) I.sharpen(img.data, W2, H2, ph.adj.sharp);
    x.putImageData(img, 0, 0);
    return toBlob(c, 0.8);
  }
  const src = await sourceOf(ph);
  const r = I.cropRect(src.w, src.h, ph.crop);
  const sz = I.finalSize(aspect, r.w, platW || I.IG_W);
  const c = I.renderCrop(canvasOf, src.img, src.w, src.h, r, sz.w, sz.h);
  const x = c.getContext('2d', { willReadFrequently: true });
  const img = x.getImageData(0, 0, sz.w, sz.h); I.applyAdj(img.data, ph.adj);
  I.sharpen(img.data, sz.w, sz.h, (ph.adj.sharp || 0) + I.outSharp(sz.w / r.w));
  x.putImageData(img, 0, 0);
  let b;
  for (const q of [0.95, 0.92, 0.88, 0.84, 0.8]) { b = await toBlob(c, q); if (b.size <= (platW === I.FB_W ? 4e6 : 8e6)) break; }
  c.width = 0; c.height = 0;
  return b;
}
/* The original photo (all its pixels) if it was kept, else the working copy. */
async function sourceOf(ph) {
  const blob = await DB.get('orig:' + ph.id).catch(() => null);
  if (blob) {
    try {
      const im = await loadImg(blob);
      if (im.naturalWidth >= ph.img.width || (ph.rot && Math.max(im.naturalWidth, im.naturalHeight) >= Math.max(ph.w, ph.h))) {
        if (!ph.rot) return { img: im, w: im.naturalWidth, h: im.naturalHeight };
        const c = rotCanvas(im, im.naturalWidth, im.naturalHeight, ph.rot); return { img: c, w: c.width, h: c.height };
      }
    } catch { /* use the working copy */ }
  }
  return { img: ph.img, w: ph.w, h: ph.h };
}
/* Is there a bigger Facebook copy to make? */
async function needsFb(ph, aspect) {
  const src = await sourceOf(ph); const w = I.cropRect(src.w, src.h, ph.crop).w;
  return I.finalSize(aspect, w, I.FB_W).w > I.finalSize(aspect, w, I.IG_W).w;
}
/* The text that is posted (+ #private when it stays off the website). */
function postText(d) { return TX.finalText(d.caption, d.bilingual ? d.captionEl : '', d.hashtags, shopTags(), 8, d.private ? TX.PRIVATE_TAG : ''); }
function thumbUrl(ph, w) {
  const h = Math.round(w / I.aspectRatio(ph.crop.aspect));
  const c = canvasOf(w, h); drawTo(c, ph, true, 0, true);
  return c.toDataURL('image/jpeg', 0.75);
}

/* ================= AI caption ================= */
async function gemini(model, prompt, images) {
  const parts = images.map(b => ({ inline_data: { mime_type: 'image/jpeg', data: b } }));
  parts.push({ text: prompt });
  const r = await fetch(`${GEM}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(P.cfg.geminiKey)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.6, responseMimeType: 'application/json' } })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error?.message || ('Gemini ' + r.status)); e.status = r.status; throw e; }
  return j.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
}
async function pickModel() {
  const m = P.shared?.settings?.model || P.cfg.model; if (m) return m;
  const r = await fetch(`${GEM}/models?pageSize=200&key=${encodeURIComponent(P.cfg.geminiKey)}`);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error?.message || ('Gemini ' + r.status));
  const names = (j.models || []).filter(x => (x.supportedGenerationMethods || []).includes('generateContent')).map(x => x.name.replace(/^models\//, ''))
    .filter(n => /gemini/.test(n) && !/(image|tts|audio|embedding|live|robotics|computer)/.test(n));
  const pick = names.find(x => /flash-lite/.test(x) && !/preview|exp/.test(x)) || names.find(x => /flash/.test(x) && !/preview|exp/.test(x)) || names[0];
  if (!pick) throw new Error('no model');
  P.cfg.model = pick; saveCfg(); return pick;
}
async function writeCaption() {
  const d = P.d; if (!d || !d.photos.length) return;
  if (!P.cfg.geminiKey) { toast(t('noKey'), { bad: true }); return; }
  P.busy.ai = true; render();
  try {
    const model = await pickModel();
    const pics = d.photos.slice(0, 6);
    const imgs = []; for (const ph of pics) imgs.push(await blobB64(await renderOut(ph, d.aspect, 640)));
    const s0 = P.shared?.settings || {};
    const glossary = P.shared?.glossary || [];
    const known = d.titleManual ? (d.client || '') : undefined;
    const prompt = TX.captionPrompt(d.note, { greek: d.bilingual, city: s0.city, cityEl: s0.cityEl, keywords: s0.keywords, images: pics.length, glossary, titleLang: lang(), client: known, rules: ruleTexts() });
    const ask = async pr => TX.parseCaption(await gemini(model, pr, imgs));
    let c = await ask(prompt);
    if (!c || !c.caption) throw new Error('empty answer');
    // the shop's own words and the client's name must be there; ask once more if needed
    const found = TX.glossaryMatches(d.note, glossary);
    const clientOf = x => known ?? x.client ?? '';
    const noClient = x => clientOf(x) && !TX.hasWord(x.caption, clientOf(x)) ? 1 : 0;
    // Greek words must be Greek (the client's name and the glossary's own words are allowed)
    const allow = x => [clientOf(x), ...found.map(y => y.el)];
    const badTitle = x => !d.titleManual && !TX.titleInLang(x.title, lang(), allow(x)) ? 1 : 0;
    const badGreek = x => d.bilingual && TX.latinWords(x.captionEl, allow(x)).length ? 1 : 0;
    const noHeadline = x => x.headline ? 0 : 1;
    const problems = x => TX.missingTerms(x, found, d.bilingual).length + noClient(x) + badTitle(x) + badGreek(x) + noHeadline(x);
    if (problems(c)) {
      const miss = TX.missingTerms(c, found, d.bilingual);
      const extra = [miss.length ? `IMPORTANT: a previous answer forgot these required words: ${miss.map(w => `"${w}"`).join(', ')}. Use them exactly.` : '',
        noClient(c) ? `IMPORTANT: the sentence must say "for ${clientOf(c)}".` : '',
        badTitle(c) ? `IMPORTANT: the "title" must be written in ${lang() === 'en' ? 'English' : 'Greek'}${lang() === 'en' ? '' : ', all of it, with no English words'}.` : '',
        badGreek(c) ? `IMPORTANT: "caption_el" must be all in Greek, with no English words (not "${TX.latinWords(c.captionEl, allow(c)).join(' ')}"; e.g. "Διπλωμένες κάρτες", not "Folded cards").` : '',
        noHeadline(c) ? 'IMPORTANT: the "headline" is missing. Always write it, e.g. "ON THE TABLE: Custom Table Tents. ✨".' : ''].filter(Boolean).join('\n');
      const again = await ask(prompt + '\n' + extra).catch(() => null);
      if (again && again.caption && problems(again) < problems(c)) c = { ...again, title: again.title || c.title, client: again.client || c.client };
    }
    const client = clientOf(c);
    c.hashtags = TX.withClientTag(c.hashtags.filter(x => x !== TX.clientTag(c.client)), client);
    if (!d.titleManual) { if (c.title) d.title = c.title; d.client = client; }
    d.caption = c.caption; d.captionEl = c.captionEl || ''; d.hashtags = c.hashtags.join(' ');
    d.alts = pics.map((_, i) => c.altTexts[i] || d.alts[i] || '');
    saveDraft();
  } catch (e) {
    toast(e.status === 429 || /quota|exhausted|rate/i.test(e.message) ? t('aiLimit') : t('aiErr') + e.message, { bad: true });
  }
  P.busy.ai = false; render();
}

/* ================= queue ================= */
const owner = p => CM.owner(p);
const isDone = p => CM.isPosted(P.results, p);
const postedAt = p => (P.results[p.id] || {}).postedAt || (P.results[p.id] || {}).at || p.time;
/* Google Business Profile: connected on the computer (it sends the login to the cloud); the phone only chooses per post */
const gOnP = () => !!(P.shared && P.shared.google && P.shared.google.on);
function googleFields(d) {
  const gs = (P.shared && P.shared.google) || {};
  return { ggText: TX.googleText(d.caption, d.bilingual ? d.captionEl : '', d.hashtags, { noTags: gs.noTags !== false, shopTags: shopTags() }),
    ggCta: gs.cta || 'call', ggUrl: gs.web || 'https://cyprusgraphics.com', ggLang: 'en', ggPhotos: gs.photos !== false && !d.private };
}
const stripTags = x => String(x || '').replace(/(\n\s*)?((#[\p{L}\p{N}_]+)\s*)+$/u, '').trim();
/* an older post (already up) sent to Google too: a Google-only post in the queue, with its first photo and its text without hashtags */
/* Google's own word on a post (in review / rejected), and its photos in the profile's Photos */
const ggPillP = r => (r.ggState === 'REJECTED' ? `<span class="pill bad">Google ✗ ${esc(t('ggRejected'))}</span>` : r.ggState === 'PROCESSING' ? `<span class="pill n">Google · ${esc(t('ggReview'))}</span>` : '<span class="pill ok">Google ✓</span>')
  + (r.ggPhotos && r.ggPhotos.length ? `<span class="pill ok">${esc(t('ggPhotosN', r.ggPhotos.length))}</span>` : r.ggPhotoError ? `<span class="pill bad">${esc(t('ggPhotosErr'))}</span>` : '');
const ggOfP = id => (P.queue.posts || []).find(x => x.ggOf === id) || null;
const canGgP = p => gOnP() && p && p.kind !== 'reel' && !p.platforms?.gg && !p.ggOf && !ggOfP(p.id) && !!(p.images || [])[0];
async function addGgP(p, now) {
  const d = { caption: p.text || p.caption || '', captionEl: p.textEl || '', bilingual: !!p.textEl, hashtags: p.hashtags || '', private: !!p.private };
  const gf = googleFields(d);
  const item = { id: p.id + '_g', from: 'phone', ggOf: p.id, time: now ? new Date(Date.now() + 60000).toISOString() : ggNextIso(), platforms: { ig: false, fb: false, gg: true }, retry: 0,
    images: [p.images[0]], imagesFb: [], alts: [], private: !!p.private, caption: gf.ggText, ...gf, ggAll: p.images.slice(0, 10),
    title: p.title || '', client: p.client || '', text: d.caption, textEl: d.captionEl, hashtags: d.hashtags, hashes: [] };
  const posts = await updateQueue(q => { if (!now) item.time = CM.ggTimes(q.posts || [], 1, new Date(), [item.id])[0]; return CM.update(q, 'phone', [...(q.posts || []).filter(x => owner(x) === 'phone' && x.id !== item.id), item], [], []); });
  updateSchedule(posts).catch(() => null);
  closeSheet(); render(); toast(t('ggOk', now ? t('ggSoon') : ggWhenP(item.time)), { ok: true });
  if (now) { try { await runPublisher(); } catch (e) { toast(e.status === 403 || e.status === 404 ? t('needActions') : t('refreshFail') + e.message, { bad: true, ms: 10000 }); } setTimeout(() => loadCloud(false), 90000); }
}
/* Google-only: today in a few minutes if nothing goes to Google today, then one a day at 12:00 (not in the Instagram/Facebook slots) */
const ggNextIso = () => CM.ggTimes(P.queue.posts || [], 1, new Date())[0];
const ggWhenP = iso => iso && new Date(iso) - Date.now() < 15 * 60000 && new Date(iso).toDateString() === new Date().toDateString() ? t('ggToday') : fmtTime(iso);
/* once: this phone's Google-only posts planned the old way (in the Instagram/Facebook slots) are planned again */
async function replanGgP() {
  if (P.cfg.ggPlan === 2) return;
  const wait = (P.queue.posts || []).filter(x => x.ggOf && owner(x) === 'phone' && !(P.results[x.id] || {}).ggId && !(P.results[x.id] || {}).ggError && new Date(x.time) > Date.now());
  if (wait.length) {
    const posts = await updateQueue(q => {
      const mine = (q.posts || []).filter(x => owner(x) === 'phone');
      const ids = wait.map(x => x.id), ws = mine.filter(x => ids.includes(x.id)).sort((a, b) => new Date(a.time) - new Date(b.time));
      const times = CM.ggTimes(q.posts || [], ws.length, new Date(), ids);
      ws.forEach((x, i) => { x.time = times[i]; });
      return CM.update(q, 'phone', mine, [], []);
    });
    updateSchedule(posts).catch(() => null);
  }
  P.cfg.ggPlan = 2; saveCfg();
}
function nextSlotIso() { return CM.nextFree(P.queue.posts, slots(), new Date(), S, P.results); }
async function sendToQueue() {
  const d = P.d; if (!d || P.busy.q) return;
  if (!d.caption.trim()) { toast(t('noCaption'), { bad: true }); return; }
  if (!d.platforms.ig && !d.platforms.fb && !d.platforms.gg) { toast(t('noPlatform'), { bad: true }); return; }
  if (d.manual && (!d.time || new Date(d.time) <= new Date())) { toast(t('pastTime'), { bad: true }); return; }
  const n = Math.min(10, d.photos.length);
  P.busy.q = { phase: 'prep', done: 0, total: n }; render();
  try {
    const blobs = [], fbBlobs = [];
    for (const ph of d.photos.slice(0, 10)) {
      blobs.push(await renderOut(ph, d.aspect, 0, I.IG_W));
      fbBlobs.push(d.platforms.fb && await needsFb(ph, d.aspect) ? await renderOut(ph, d.aspect, 0, I.FB_W) : null);
      P.busy.q.done++; updProg();
    }
    const nFb = fbBlobs.filter(Boolean).length;
    P.busy.q = { phase: 'up', done: 0, total: n + nFb + 2, photos: n + nFb }; updProg();
    const branch = P.shared?.imagesBranch || 'main', stamp = Date.now().toString(36), urls = [], urlsFb = [];
    const up = async (blob, path, msg) => { await putFile(iRepo(), path, await blobB64(blob), msg); P.busy.q.done++; updProg(); return `https://raw.githubusercontent.com/${iRepo()}/${branch}/${path}`; };
    for (let i = 0; i < blobs.length; i++) urls.push(await up(blobs[i], `posts/${d.id}/${stamp}-${i + 1}.jpg`, 'Images for ' + d.id));
    for (let i = 0; i < blobs.length; i++) urlsFb.push(fbBlobs[i] ? await up(fbBlobs[i], `posts/${d.id}/${stamp}-${i + 1}-fb.jpg`, 'Facebook images for ' + d.id) : urls[i]);
    const post = {
      id: d.id, from: 'phone', time: d.manual ? new Date(d.time).toISOString() : null, platforms: { ...d.platforms }, retry: 0, images: urls, imagesFb: urlsFb,
      alts: d.photos.slice(0, 10).map((_, i) => d.alts[i] || ''), private: !!d.private,
      caption: postText(d),
      ...(d.platforms.gg ? googleFields(d) : {}),
      title: d.title || '', client: d.client || '', text: d.caption, textEl: d.bilingual ? d.captionEl : '', hashtags: d.hashtags,
      hashes: d.photos.slice(0, 10).map(p => p.hashes || [])
    };
    const posts = await updateQueue(q => {
      if (!post.time) post.time = CM.nextFree(q.posts || [], slots(), new Date(), S, P.results);
      const mine = (q.posts || []).filter(p => owner(p) === 'phone' && p.id !== post.id);
      return CM.update(q, 'phone', [...mine, post], [], []);
    });
    P.busy.q.done++; updProg();
    let wfErr = null;
    try { await updateSchedule(posts); } catch (e) { wfErr = e.message; }
    P.busy.q = null;
    await discardDraft();
    P.tab = 'queue'; P.flash = post.id; P.showAll = true; render(); flashPost();
    if (wfErr) toast(t('wfErr', wfErr), { bad: true, ms: 9000 }); else toast(t('upOk', fmtTime(post.time)), { ok: true, ms: 6000 });
  } catch (e) {
    P.busy.q = null; render();
    toast(t('refreshFail') + e.message, { bad: true, ms: 8000 });
  }
}
async function removeOwn(post) {
  closeSheet();
  try {
    const posts = await updateQueue(q => CM.update(q, 'phone', (q.posts || []).filter(p => owner(p) === 'phone' && p.id !== post.id), [], []));
    updateSchedule(posts).catch(() => null);
    render();
    toast(t('removed'), { undo: async () => {
      const back = await updateQueue(q => CM.update(q, 'phone', [...(q.posts || []).filter(p => owner(p) === 'phone' && p.id !== post.id), post], [], []));
      updateSchedule(back).catch(() => null); render();
    } });
  } catch (e) { toast(t('refreshFail') + e.message, { bad: true }); }
}


/* ================= simple line icons (instead of emoji: same look on every phone) ================= */
const ICP = {
  tBright: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
  tContrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 7h6.5M12 12h9M12 17h6.5"/>',
  tWarmth: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v8"/>',
  tSat: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  tSharp: '<path d="M12 4 21 19H3z"/><path d="M12 10v4"/>',
  tAll: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  tStraight: '<path d="M3 17h18M5 13l14-4"/>',
  tZoom: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5M11 8.5v5M8.5 11h5"/>',
  tRot: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/>',
  tCentre: '<circle cx="12" cy="12" r="8"/><path d="M12 9v6M9 12h6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  settings: '<path d="M10.3 4.3c.4-1.8 2.9-1.8 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.4 1.8 2.9 0 3.4a1.7 1.7 0 0 0-1 2.6c.9 1.5-.8 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.4 1.8-2.9 1.8-3.4 0a1.7 1.7 0 0 0-2.5-1c-1.6.9-3.3-.9-2.4-2.4a1.7 1.7 0 0 0-1.1-2.6c-1.7-.5-1.7-3 0-3.4a1.7 1.7 0 0 0 1.1-2.5c-.9-1.6.8-3.3 2.4-2.4a1.7 1.7 0 0 0 2.5-1.1z"/><circle cx="12" cy="12" r="3"/>',
  music: '<circle cx="6" cy="17" r="3"/><circle cx="16" cy="17" r="3"/><path d="M9 17V4h10v13M9 8h10"/>',
  world: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2c2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2a4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6c-.6.6-.6 1.2-.5 2V21"/>',
  sparkles: '<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2-2a2 2 0 0 1-2-2a2 2 0 0 1-2 2zm0-12a2 2 0 0 1 2 2a2 2 0 0 1 2-2a2 2 0 0 1-2-2a2 2 0 0 1-2 2zM9 18a6 6 0 0 1 6-6a6 6 0 0 1-6-6a6 6 0 0 1-6 6a6 6 0 0 1 6 6z"/>',
  plug: '<path d="M7 12l5 5l-1.5 1.5a3.5 3.5 0 1 1-5-5L7 12zM17 12l-5-5l1.5-1.5a3.5 3.5 0 1 1 5 5L17 12zM3 21l2.5-2.5M18.5 5.5L21 3M10 11l-2 2M13 14l-2 2"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/>',
  play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/>',
  camera: '<path d="M5 7h1a2 2 0 0 0 2-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2"/><circle cx="12" cy="13" r="3"/>',
  photo: '<path d="M15 8h.01M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6z"/><path d="M3 16l5-5c.9-.9 2.1-.9 3 0l5 5M14 14l1-1c.9-.9 2.1-.9 3 0l3 3"/>',
  pencil: '<path d="M4 20h4L18.5 9.5a2.8 2.8 0 1 0-4-4L4 16v4M13.5 6.5l4 4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>',
  eye: '<circle cx="12" cy="12" r="2"/><path d="M22 12c-2.7 4.7-6 7-10 7s-7.3-2.3-10-7c2.7-4.7 6-7 10-7s7.3 2.3 10 7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  mobile: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 4h2M12 17v.01"/>',
  laptop: '<path d="M3 19h18M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v10H5z"/>',
  chevron: '<path d="M9 6l6 6l-6 6"/>',
  cloud: '<path d="M7 18a4.6 4.4 0 0 1 0-9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1"/><path d="M9 15l3-3l3 3M12 12v9"/>'
};
const ico = (n, cls) => `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICP[n] || ''}</svg>`;
/* the emoji still written in the words become the same line icons (one place for the whole app) */
const EMO = { '📷': 'camera', '🖼': 'photo', '✏': 'pencil', '✎': 'pencil', '🕑': 'clock', '🔒': 'lock', '👁': 'eye', '📋': 'copy', '🎵': 'music', '✨': 'sparkles', '✦': 'sparkles', '☁': 'cloud', '🗑': 'trash', '📱': 'mobile', '💻': 'laptop', '📅': 'calendar' };
const EMO_RE = /(📷|🖼|✏|✎|🕑|🔒|👁|📋|🎵|✨|✦|☁|🗑|📱|💻|📅)️?\s?/;
function iconize(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), todo = [];
  for (let n = w.nextNode(); n; n = w.nextNode()) if (EMO_RE.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest('textarea, .ro, .ell, .nm, .tx, .gc, option, .sr'))) todo.push(n);
  for (const n of todo) {
    const frag = document.createDocumentFragment(); let rest = n.nodeValue, m;
    while ((m = EMO_RE.exec(rest))) {
      if (m.index) frag.appendChild(document.createTextNode(rest.slice(0, m.index)));
      const sp = document.createElement('span'); sp.className = 'icw'; sp.innerHTML = ico(EMO[m[1]]); frag.appendChild(sp);
      rest = rest.slice(m.index + m[0].length);
    }
    if (rest) frag.appendChild(document.createTextNode(rest));
    n.parentNode.replaceChild(frag, n);
  }
}
new MutationObserver(() => { ['#top', '#main', '#act', '#tabs', '#sheet', '#toast'].forEach(s => iconize(document.querySelector(s))); if (document.querySelector('[data-tsrc]')) loadThumbs(); }).observe(document.body, { childList: true, subtree: true, characterData: true });

/* ================= screens ================= */
function render() {
  if (P.tab !== 'settings') stopMusic();
  renderTabs();
  const main = $('#main'); main.classList.remove('full');
  setAct('');
  if (P.tab === 'posted') { P.tab = 'queue'; P.qList = 'posted'; }   // "Posted" is now the second list under the calendar
  if (P.qView === 'posted') { P.qView = calSize(); P.qList = 'posted'; }
  if (P.tab === 'queue') renderQueue();
  else if (P.tab === 'new') renderPhotos();
  else renderSettings();
  hoistBack();
  armBack();
  placeToast();
}
/* Back sits at the top left, blue (as on the iPhone); the bottom bar keeps only the big Next / Done for the thumb. */
function hoistBack() {
  const act = $('#act'), top = $('#top');
  const dup = act.querySelector('#setBk2'); if (dup) dup.remove();   // Settings pages already have ‹ Ρυθμίσεις at the top
  const b = act.querySelector('#bBack, #eBack, #tBack');
  if (b) {
    b.className = 'link tback';
    const tx = b.textContent.replace(/^[‹←\s]+/, '');
    b.innerHTML = `<span class="chev">‹</span>${esc(tx)}`;
    top.querySelector('.tback')?.remove();
    top.prepend(b);
  }
  if (!act.querySelector('button')) { act.hidden = true; act.innerHTML = ''; }
}
function renderTabs() {
  const hide = P.tab === 'new' && !!P.d?.photos?.length;   // the new post has its own bar at the bottom
  $('#tabs').hidden = hide;
  $('#tabs').innerHTML = [['queue', 'calendar'], ['new', 'plus'], ['settings', 'settings']]
    .map(([k, i]) => `<button class="${P.tab === k ? 'on' : ''} ${k === 'new' ? 'mid' : ''}" data-tab="${k}"><i>${ico(i)}</i>${esc(k === 'new' && P.d ? t('continueShort') : t('tab' + k[0].toUpperCase() + k.slice(1)))}</button>`).join('');
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
    if (b.dataset.tab === 'queue') { P.qView = calSize(); P.qOff = 0; P.qDay = null; P.qList = 'wait'; }   // the Calendar tab always opens on now, with what is waiting
    if (b.dataset.tab === 'settings') P.setPage = '';
    P.tab = b.dataset.tab; P.edit = null; P.checkOut = ''; render(); $('#main').scrollTop = 0;
  });
}
function setTop(html) { $('#top').innerHTML = html; }
/* the bar for the thumb: Back and the big Next / Done sit at the bottom, just over the tabs (the top keeps only the title) */
function setAct(html, cls) { const a = $('#act'); a.innerHTML = html || ''; a.hidden = !html; a.className = cls || ''; }
const stepsTop = (title, n, of) => `<span class="ttl">${esc(title)}</span><span class="sp"></span>${of ? `<span class="stepn">${esc(t('stepN', n, of))}<span class="stepb">${[...Array(of)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span></span>` : ''}`;
const cover = (p, i) => p.images?.[i || 0] ? `style="background-image:url('${esc(p.images[i || 0])}')"` : '';
/* Small photos (lists, the calendar): a small copy made once and kept (the iPhone drew the full-size photos only in part
   when many were on the screen). Until it is ready the element waits with data-tsrc. */
const THUMBS = new Map();
try { Object.entries(JSON.parse(localStorage.getItem('sp.thumbs') || '{}')).forEach(([k, v]) => THUMBS.set(k, v)); } catch { /* none */ }
const coverSm = (p, i) => { const u = p.images?.[i || 0]; if (!u) return ''; const th = THUMBS.get(u); return th ? `style="background-image:url('${th}')"` : `data-tsrc="${esc(u)}"`; };
let thumbSave = 0;
function loadThumbs(root) {
  (root || document).querySelectorAll('[data-tsrc]').forEach(el => {
    const u = el.getAttribute('data-tsrc'); el.removeAttribute('data-tsrc');
    if (THUMBS.has(u)) { el.style.backgroundImage = `url('${THUMBS.get(u)}')`; return; }
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const k = Math.min(1, 360 / Math.max(im.naturalWidth, im.naturalHeight)), c = canvasOf(Math.round(im.naturalWidth * k), Math.round(im.naturalHeight * k));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const du = c.toDataURL('image/jpeg', 0.75); THUMBS.set(u, du);
        document.querySelectorAll('[data-twait]').forEach(x => { if (x.getAttribute('data-twait') === u) { x.style.backgroundImage = `url('${du}')`; x.removeAttribute('data-twait'); } });
        el.style.backgroundImage = `url('${du}')`;
        clearTimeout(thumbSave); thumbSave = setTimeout(() => { try { const keep = [...THUMBS.entries()].slice(-60); localStorage.setItem('sp.thumbs', JSON.stringify(Object.fromEntries(keep))); } catch { /* full: kept for this time only */ } }, 800);
      } catch { el.style.backgroundImage = `url('${u}')`; }
    };
    im.onerror = () => { el.style.backgroundImage = `url('${u}')`; };
    im.src = u;
  });
}
const gcl = p => p.client ? `<span class="gc">${esc(p.client)}</span>` : '';
const pname = p => (p.ggOf ? 'G · ' : '') + (p.title || (owner(p) === 'phone' ? t('fromPhone') : t('fromPc')));

const CLOUD_OK = '<svg class="cl" viewBox="0 0 24 17" width="16" height="11" aria-hidden="true"><path d="M19.2 7.3A6.2 6.2 0 0 0 7.3 5.4 4.6 4.6 0 0 0 5 14.6h14.2a3.7 3.7 0 0 0 0-7.3z" fill="currentColor"/><path d="M8.6 10.3l2.2 2.2 4.4-4.4" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* Top of the queue: "Cloud on · 19:25" (when it last looked), "↻ Looking…" while it looks, and the refresh button. */
function queueTop() {
  if (P.tab !== 'queue') return;
  setTop(`<span class="logo"></span><span class="ttl">SocialPost</span><span class="sp"></span>
    ${ready() ? (P.loading ? `<span class="pill acc"><span class="spin">↻</span> ${esc(t('searching'))}</span>`
      : `<span class="pill ${P.online ? 'ok' : 'n'}">● ${esc(P.online ? t('cloudOn') : t('cloudOff'))}${P.online && P.loadedAt ? ` <span class="when2">· ${esc(clock(P.loadedAt))}</span>` : ''}</span>`)
      + `<button class="iconb ${P.loading ? 'busy' : ''}" id="refresh" title="↻"><span>↻</span></button>` : ''}`);
  if ($('#refresh')) $('#refresh').onclick = () => { if (!P.loading) loadCloud(true); };
}
// failed, unless "try again" was pressed after it (the publisher then forgets the errors: publish.mjs, post.retry)
const isFailed = p => { const r = P.results[p.id] || {}; return !isDone(p) && !!(r.igError || r.fbError || (r.ggError && !r.igId && !r.fbId)) && !(p.retry && p.retry !== r.retry); };
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const hm = d => d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', hour12: false });
function schedText() {
  const sl = slots(); if (!sl.length) return t('schedNone');
  const order = [1, 2, 3, 4, 5, 6, 0], days = TX.L[lang()].days;
  const ds = order.filter(d => sl.some(x => x.day === d)), times = [...new Set(sl.map(x => x.time))];
  return ds.map(d => days[d]).join(' · ') + (times.length === 1 ? ', ' + times[0] : '');
}
/* ---------- the calendar (home screen) ----------
   Week or month, ‹ › to move, a dot for every post (green = posted, red = not posted, blue = waiting, dashed = free slot).
   Tap a day: the list shows only that day. Under it: what is waiting to go up, then the last 3 that went up. */
const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const postDay = p => new Date(isDone(p) ? postedAt(p) : p.time);
function calRange(now) {
  const off = P.qOff || 0;
  if ((P.qView || calSize()) === 'month') {
    const first = new Date(now.getFullYear(), now.getMonth() + off, 1);
    const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
    const n = Math.ceil(((last - start) / 864e5 + 1) / 7) * 7;
    return { start, n, month: first.getMonth(), label: first.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }) };
  }
  const start = day0(now); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) + off * 7);
  const end = new Date(start); end.setDate(end.getDate() + 6);
  const f = d => d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
  return { start, n: 7, month: null, label: `${f(start)} – ${f(end)}` };
}
/* the calendar opens as the whole month or just the week: as it was left (▾ / ▴ under it) */
const calSize = () => (P.cfg.calSize === 'week' ? 'week' : 'month');
function calendarHtml(posts, free, now) {
  const r = calRange(now), month = r.month !== null;
  const cells = [...Array(r.n)].map((_, i) => {
    const d = new Date(r.start.getFullYear(), r.start.getMonth(), r.start.getDate() + i);
    const ps = posts.filter(p => p.time && sameDay(postDay(p), d)).sort((a, b) => postDay(a) - postDay(b));
    const fr = free.filter(x => sameDay(x, d));
    const p0 = ps[0];
    const cls = [sameDay(d, now) ? 'today' : d < day0(now) ? 'past' : '', month && d.getMonth() !== r.month ? 'out' : '', P.qDay === dayKey(d) ? 'sel' : '', p0 ? 'hasph' : ''].join(' ');
    const badge = ps.length > 1 ? `<span class="pl">+${ps.length - 1}</span>` : p0 && isDone(p0) ? '<span class="ck">✓</span>' : p0 && isFailed(p0) ? '<span class="ck bad">!</span>' : '';
    return `<button class="cd ${cls}" data-day="${dayKey(d)}">${p0 ? `<span class="im" ${coverSm(p0)}></span>` : ''}<span class="dn">${d.getDate()}</span>${badge}${!p0 && fr.length ? '<span class="dot free"></span>' : ''}</button>`;
  }).join('');
  const heads = [1, 2, 3, 4, 5, 6, 0].map(i => `<span class="dh">${esc(t('dShort')[i])}</span>`).join('');
  return `<div class="card cal ${month ? 'mon' : 'wkv'}"><div class="calnav"><button class="iconb" id="cPrev" title="${esc(t('prevTip'))}">‹</button><span class="cl2">${esc(r.label)}</span>${P.qOff ? `<button class="pill n" id="cToday">${esc(t('todayBtn'))}</button>` : ''}<button class="iconb" id="cNext" title="${esc(t('nextTip'))}">›</button></div>
    <div class="row7">${heads}</div><div class="row7">${cells}</div>
    <button class="grab ${month ? 'up' : ''}" id="cSize"><i>▾</i><span>${esc(month ? t('calWeek') : t('calMonth'))}</span></button>
    <button class="schedlink" id="qSched">${esc(t('schedLink', schedText()))}</button></div>`;
}
function renderQueue() {
  queueTop();
  const main = $('#main');
  if (!ready()) {
    main.innerHTML = `<div class="empty-msg">${esc(t('needSetup'))}</div><button class="big primary" id="goSet">${esc(t('goSettings'))}</button><div class="hint" style="text-align:center">${esc(t('install'))}</div>`;
    $('#goSet').onclick = () => { P.tab = 'settings'; render(); };
    return;
  }
  P.qView = calSize();
  const now = new Date();
  const posts = (P.queue.posts || []);
  const pending = posts.filter(p => !isDone(p)).sort((a, b) => new Date(a.time) - new Date(b.time));
  const taken = new Set(posts.map(p => new Date(p.time).getTime()));
  const freeAll = S.slotTimes(slots(), new Date(now.getTime() + 10 * 60000), 10).filter(x => !taken.has(x.getTime()));
  const ms = mstate();
  const item = (p, small) => {
    const bad = isFailed(p);
    const dn = isDone(p) && CM.isDown(P.results, p, ms[p.id]);
    const r = P.results[p.id] || {};
    const plat = isDone(p) ? ['ig', 'fb', 'gg'].filter(k => p.platforms?.[k]).map(k => `${{ ig: 'IG', fb: 'FB', gg: 'G' }[k]} ${r[k + 'Id'] ? '✓' : r[k + 'Error'] ? '✗' : ''}`).join(' ') : '';
    return `<button class="card qi ${small ? 'rec' : ''} ${dn ? 'down' : ''} ${P.flash === p.id ? 'newpost' : ''}" data-post="${esc(p.id)}"><span class="cv" ${coverSm(p)}>${p.kind === 'reel' ? '<i class="rv">▶</i>' : ''}</span><span class="t">${small ? '' : gcl(p)}<span class="nm">${esc(pname(p))}${privB(p)}${P.flash === p.id ? ` <span class="newtag">${esc(t('newTag'))}</span>` : ''}</span>
      ${dn ? `<span class="hint">${esc(t('downMark', fmtTime(ms[p.id].downAt)))}</span>` : isDone(p) ? `<span class="when">${esc(fmtTime(postedAt(p)))}</span>` : `<span class="tm">${bad ? '' : CLOUD_OK}${esc(fmtTime(p.time))}</span>`}
      ${small ? '' : `<span class="ell">${esc(p.text || p.caption || '')}</span>`}
      ${bad ? `<span class="hint bad">${esc(t('notPosted'))}</span>` : isDone(p) || small ? '' : `<span class="src">${owner(p) === 'phone' ? '📱' : '💻'} ${esc(owner(p) === 'phone' ? t('fromPhone') : t('fromPc'))}</span>`}</span>${plat ? `<span class="plat ${/✗/.test(plat) ? 'bad' : ''}">${esc(plat)}</span>` : ''}</button>`;
  };
  let list;
  if (P.qDay) {
    const [y, mo, d] = P.qDay.split('-').map(Number), dd = new Date(y, mo - 1, d);
    const ps = posts.filter(p => p.time && sameDay(postDay(p), dd)).sort((a, b) => postDay(a) - postDay(b));
    list = `<div class="hrow"><div class="h">${esc(dd.toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short' }))}${ps.length ? ' · ' + ps.length : ''}</div><button class="alllink" id="qDayX">${esc(t('dayAll'))}</button></div>
      ${ps.length ? ps.map(p => item(p)).join('') : `<div class="empty-msg">${esc(t('dayNone'))}</div>`}`;
  } else if (P.qList === 'posted') list = '<div id="postedBox" class="col"></div>';
  else {
    const shown = P.showAll ? pending : pending.slice(0, 6);
    list = `${pending.length > 6 ? `<div class="hrow"><span></span><button class="alllink" id="qAll">${esc(P.showAll ? t('fewer') : t('allN', pending.length))}</button></div>` : ''}
      ${pending.length ? shown.map(p => item(p)).join('') : `<div class="empty-msg">${esc(t('noQueue'))}</div>`}`;
  }
  const nDone = posts.filter(isDone).length;
  const lseg = `<div class="seg lseg">${[['wait', t('lWait'), pending.length], ['posted', t('lPosted'), nDone]].map(([k, l, n]) => `<button class="${(P.qList || 'wait') === k && !P.qDay ? 'on' : ''}" data-ql="${k}">${esc(l)} <small>${n}</small></button>`).join('')}</div>`;
  main.innerHTML = `${calendarHtml(posts, freeAll, now)}${lseg}${list}<div style="height:12px"></div>`;
  if ($('#postedBox')) drawPosted($('#postedBox'));
  main.querySelectorAll('[data-ql]').forEach(b => b.onclick = () => { P.qList = b.dataset.ql; P.qDay = null; render(); });
  $('#cSize').onclick = () => { P.cfg.calSize = calSize() === 'month' ? 'week' : 'month'; saveCfg(); P.qOff = 0; render(); };
  $('#cPrev').onclick = () => { P.qOff = (P.qOff || 0) - 1; render(); };
  $('#cNext').onclick = () => { P.qOff = (P.qOff || 0) + 1; render(); };
  if ($('#cToday')) $('#cToday').onclick = () => { P.qOff = 0; render(); };
  main.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { P.qDay = P.qDay === b.dataset.day ? null : b.dataset.day; render(); });
  if ($('#qDayX')) $('#qDayX').onclick = () => { P.qDay = null; render(); };
  if ($('#qAll')) $('#qAll').onclick = () => { P.showAll = !P.showAll; render(); };
  $('#qSched').onclick = openSchedule;
  main.querySelectorAll('.qi[data-post]').forEach(b => b.onclick = () => openPost(posts.find(p => p.id === b.dataset.post)));
}
/* the post just sent from the phone: marked in the queue for a few seconds */
function flashPost() {
  const el = document.querySelector(`.qi[data-post="${CSS.escape(P.flash || '')}"]`);
  if (el) el.scrollIntoView({ block: 'center' });
  const id = P.flash;
  setTimeout(() => { if (P.flash !== id) return; P.flash = null; const e = document.querySelector(`.qi[data-post="${CSS.escape(id)}"]`); if (e) { e.classList.remove('newpost'); const tg = e.querySelector('.newtag'); if (tg) tg.remove(); } }, 9000);
}

const mstate = () => CM.manageState(P.requests, P.results);
const privB = p => p.private ? ` <span class="privb" title="${esc(t('privateBadge'))}">${ico('lock')}</span>` : '';
/* The post's photos, big (4:5, as they go up): swipe or ‹ › for the next one, tap = full screen with zoom, small photos under it. */
function bigPhotos(p, down) {
  const ims = p.images || []; if (!ims.length) return '';
  const n = ims.length;
  return `<div class="bigph ${down ? 'down' : ''}"><div class="bp-track" id="bpT">${ims.map((u, i) => `<div class="bp-sl" data-view="${i}" style="background-image:url('${esc(u)}')">${p.kind === 'reel' ? '<i class="rv">▶</i>' : ''}</div>`).join('')}</div>
    ${n > 1 ? `<span class="bp-n" id="bpN">1 / ${n}</span><button class="bp-ar l" id="bpL" aria-label="‹">‹</button><button class="bp-ar r" id="bpR" aria-label="›">›</button>` : ''}
    ${p.kind === 'reel' ? '' : '<span class="bp-z" aria-hidden="true">⤢</span>'}</div>
    ${n > 1 ? `<div class="bp-dots">${ims.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><div class="bp-th">${ims.map((u, i) => `<button class="${i ? '' : 'on'}" data-bpi="${i}" style="background-image:url('${esc(u)}')" aria-label="${i + 1}"></button>`).join('')}</div>` : ''}`;
}
function bindBigPhotos(p) {
  const tr = $('#bpT'); if (!tr) return;
  const n = (p.images || []).length;
  const cur = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
  const go = i => tr.scrollTo({ left: clamp(i, 0, n - 1) * tr.clientWidth, behavior: 'smooth' });
  const mark = () => {
    const i = cur();
    if ($('#bpN')) $('#bpN').textContent = `${i + 1} / ${n}`;
    document.querySelectorAll('#sheetIn .bp-dots i').forEach((d, k) => d.classList.toggle('on', k === i));
    document.querySelectorAll('#sheetIn [data-bpi]').forEach((b, k) => b.classList.toggle('on', k === i));
  };
  tr.addEventListener('scroll', mark, { passive: true });
  if ($('#bpL')) $('#bpL').onclick = () => go(cur() - 1);
  if ($('#bpR')) $('#bpR').onclick = () => go(cur() + 1);
  document.querySelectorAll('#sheetIn [data-bpi]').forEach(b => b.onclick = () => go(+b.dataset.bpi));
  tr.querySelectorAll('[data-view]').forEach(v => v.onclick = () => (p.kind === 'reel' && p.video ? window.open(p.video, '_blank') : viewPhotos(p.images || [], +v.dataset.view)));
}
function openPost(p) {
  if (!p) return;
  const r = P.results[p.id] || {}, done = isDone(p), mine = owner(p) === 'phone';
  const m = mstate()[p.id] || {}, down = CM.isDown(P.results, p, m);
  const pill = (k, name) => {
    if (!p.platforms?.[k]) return '';
    if (m[k] === 'down') return `<span class="pill n">${name} ⤓</span>`;
    if (m[k] === 'pending') return `<span class="pill n">${name} ${esc(t('downPending'))}</span>`;
    const id = r[k + 'Id'], err = r[k + 'Error'];
    if (k === 'gg' && id) return ggPillP(r);
    return `<span class="pill ${id ? 'ok' : err ? 'bad' : 'n'}">${name} ${id ? '✓' : err ? '✗' : ''}</span>`;
  };
  const up = k => r[k + 'Id'] && m[k] !== 'down' && m[k] !== 'pending';
  openSheet(`<button class="grab" data-close></button>
    ${bigPhotos(p, down)}
    ${p.kind === 'reel' && p.video ? `<div class="hint">${esc(t('reelTap'))}</div>` : ''}
    <div>${gcl(p)}<div class="ttl mid">${esc(pname(p))}${privB(p)}</div>
      <div class="${done ? 'when' : 'hint'}">${esc(done ? t('postedOn', fmtTime(postedAt(p))) : t('waitingFor', fmtTime(p.time)))} · ${mine ? '📱 ' + esc(t('fromPhone')) : '💻 ' + esc(t('fromPc'))}</div>
      ${down ? `<div class="hint">${esc(t('downMark', fmtTime(m.downAt)))}</div>` : ''}</div>
    ${done || isFailed(p) ? `<div class="row" style="flex-wrap:wrap">${pill('ig', 'Instagram')}${pill('fb', 'Facebook')}${pill('gg', 'Google')}${(() => { const v = ggOfP(p.id); if (!v) return ''; const rr = P.results[v.id] || {}; return rr.ggId ? ggPillP(rr) : `<span class="pill ${rr.ggError ? 'bad' : 'n'}">Google ${rr.ggError ? '✗' : '· ' + esc(ggWhenP(v.time))}</span>`; })()}</div>` : ''}
    ${done && !down && canGgP(p) ? `<div id="ggBox">${P.ggPick === p.id ? `<div class="hint">${esc(t('ggInfo'))}</div>${p.private ? `<div class="hint">${esc(t('ggPriv'))}</div>` : ''}<button class="big primary" id="ggSlot">${esc(t('ggSlot', ggWhenP(ggNextIso())))}</button><button class="big" id="ggNowB">${esc(t('ggNow'))}</button><button class="big" id="ggX">${esc(t('cancel'))}</button>` : `<button class="big" id="ggAddB">${esc(t('ggAdd'))}</button>`}</div>` : ''}
    ${done && ggOfP(p.id) && !(P.results[ggOfP(p.id).id] || {}).ggId && !(P.results[ggOfP(p.id).id] || {}).ggError ? `<button class="big" id="ggUndoB">${esc(t('ggCancel'))}</button>` : ''}
    ${(done || isFailed(p)) && (r.igError || r.fbError || r.ggError) ? `<div class="hint bad">${esc([r.igError, r.fbError, r.ggError && t('gErr') + r.ggError].filter(Boolean).join(' · '))}</div>` : ''}
    ${m.error && (m.ig === 'failed' || m.fb === 'failed' || m.gg === 'failed' || m.textState === 'failed') ? `<div class="hint bad">${esc(m.error)}</div>` : ''}
    ${m.textState === 'pending' ? `<div class="hint">${esc(t('textPending'))}</div>` : ''}
    <div class="ro pre">${esc(m.text || p.caption || '')}</div>
    ${done && !down && up('ig') ? `<button class="big" id="oIg">${esc(t('openIg'))}</button>` : ''}
    ${done && !down && up('fb') ? `<button class="big" id="oFb">${esc(t('openFb'))}</button>` : ''}
    ${done && !down && up('gg') && r.ggLink ? `<button class="big" id="oGg">${esc(t('openGg'))}</button>` : ''}
    ${done && !down && (up('ig') || up('fb') || up('gg')) ? `<button class="big" id="fixT">${esc(t('fixText'))}</button><button class="big danger" id="tDown">${esc(t('takeDown'))}</button>` : ''}
    ${down && p.kind !== 'reel' ? `<button class="big primary" id="againQ">${esc(t('againQueue'))}</button>` : ''}
    ${down && p.kind === 'reel' ? `<div class="hint">${esc(t('videoPc'))}</div>` : ''}
    ${!done && isFailed(p) ? `<button class="big primary" id="rtNow">${esc(t('retryNow'))}</button><button class="big" id="rtNext">${esc(t('retryNext', fmtTime(nextSlotIso())))}</button><div class="hint">${esc(t('retryHint'))}</div>` : ''}
    ${!done && !isFailed(p) ? `<div class="row" style="flex-wrap:wrap;gap:8px"><button class="pill big ${p.platforms?.ig ? 'ok' : 'n'}" id="plIg">${p.platforms?.ig ? '✓ ' : ''}Instagram</button><button class="pill big ${p.platforms?.fb ? 'ok' : 'n'}" id="plFb">${p.platforms?.fb ? '✓ ' : ''}Facebook</button>${gOnP() || p.platforms?.gg ? `<button class="pill big ${p.platforms?.gg ? 'ok' : 'n'}" id="plGg">${p.platforms?.gg ? '✓ ' : ''}Google</button>` : ''}
      <button class="pill big priv ${p.private ? 'on' : 'n'}" id="plPriv" title="${esc(t('privateTip'))}">${esc(t('privateLbl'))}</button></div>` : ''}
    ${!done && mine && p.kind !== 'reel' && (p.images || []).length > 1 ? `<button class="big" id="chO">${esc(t('changeOrder'))}</button>` : ''}
    ${!done ? `<button class="big" id="chT">${esc(t('changeText'))}</button><button class="big" id="chW">${esc(t('changeTime'))}</button><button class="big danger" id="rmPost">${esc(t('remove'))}</button>` : ''}
    ${!done && !mine ? `<div class="hint">${esc(t('pcSync'))}</div>` : ''}
    <button class="big" data-close>${esc(t('close'))}</button>`, () => {
    bindBigPhotos(p);
  });
  if ($('#oIg')) $('#oIg').onclick = () => window.open(r.igLink || 'https://www.instagram.com/', '_blank');
  if ($('#oFb')) $('#oFb').onclick = () => window.open(r.fbLink || `https://www.facebook.com/${r.fbId}`, '_blank');
  if ($('#oGg')) $('#oGg').onclick = () => window.open(r.ggLink, '_blank');
  if ($('#ggAddB')) $('#ggAddB').onclick = () => { P.ggPick = p.id; openPost(p); };
  if ($('#ggX')) $('#ggX').onclick = () => { P.ggPick = null; openPost(p); };
  const ggGo = async (now, b) => { b.disabled = true; P.ggPick = null; try { await addGgP(p, now); } catch (e) { b.disabled = false; toast(t('refreshFail') + e.message, { bad: true }); } };
  if ($('#ggSlot')) $('#ggSlot').onclick = () => ggGo(false, $('#ggSlot'));
  if ($('#ggNowB')) $('#ggNowB').onclick = () => ggGo(true, $('#ggNowB'));
  if ($('#ggUndoB')) $('#ggUndoB').onclick = () => { const v = ggOfP(p.id); if (v) (owner(v) === 'phone' ? removeOwn(v) : removePc(v)); };
  if ($('#rmPost')) $('#rmPost').onclick = () => (mine ? removeOwn(p) : removePc(p));
  if ($('#plIg')) $('#plIg').onclick = () => togglePlatform(p, 'ig');
  if ($('#plFb')) $('#plFb').onclick = () => togglePlatform(p, 'fb');
  if ($('#plGg')) $('#plGg').onclick = () => togglePlatform(p, 'gg');
  if ($('#plPriv')) $('#plPriv').onclick = () => { const priv = !p.private; changePost(p, { private: priv, caption: postText({ caption: p.text || '', captionEl: p.textEl || '', bilingual: !!p.textEl, hashtags: p.hashtags || '', private: priv }), ...(gOnP() ? { platforms: { ig: !!p.platforms?.ig, fb: !!p.platforms?.fb, gg: !priv } } : {}) }, t('changed')).catch(e => toast(t('refreshFail') + e.message, { bad: true })); };
  if ($('#rtNow')) $('#rtNow').onclick = () => retryPost(p, true);
  if ($('#rtNext')) $('#rtNext').onclick = () => retryPost(p, false);
  if ($('#fixT')) $('#fixT').onclick = () => fixText(p);
  if ($('#tDown')) $('#tDown').onclick = () => takeDown(p);
  if ($('#againQ')) $('#againQ').onclick = () => againToQueue(p);
  if ($('#chO')) $('#chO').onclick = () => changeOrder(p);
  if ($('#chT')) $('#chT').onclick = () => changeText(p);
  if ($('#chW')) $('#chW').onclick = () => changeTime(p);
}

/* ---------- posted posts: fix the text, take down (through the publisher, ~1 minute) ---------- */
async function addRequest(req) {
  for (let i = 0; ; i++) {
    const old = await getFile(qRepo(), 'requests.json');
    let j = { list: [] };
    try { const s = await readText(qRepo(), 'requests.json', old); if (s) j = JSON.parse(s); } catch { /* broken: start again */ }
    const list = CM.addRequests(j.list, req);
    const text = JSON.stringify({ updated: new Date().toISOString(), list }, null, 2);
    try {
      await gh(`/repos/${qRepo()}/contents/requests.json`, { method: 'PUT', body: JSON.stringify({ message: 'SocialPost edit / take-down (phone)', content: b64e(text), sha: old?.sha }) });
      P.requests = list; cacheCloud(); return;
    } catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
/* Starts the publisher now, instead of waiting for the next scheduled run. */
async function runPublisher() {
  if (!P.qBranch) { try { P.qBranch = (await gh(`/repos/${qRepo()}`)).default_branch || 'main'; } catch { P.qBranch = 'main'; } }
  await gh(`/repos/${qRepo()}/actions/workflows/publish.yml/dispatches`, { method: 'POST', body: JSON.stringify({ ref: P.qBranch }) });
}
async function sendRequest(req) {
  await addRequest(req);
  try { await runPublisher(); toast(t('reqSent')); }
  catch (e) { toast(e.status === 403 || e.status === 404 ? t('needActions') : t('refreshFail') + e.message, { bad: true, ms: 10000 }); }
  // look again when the publisher has had time to do it
  setTimeout(() => loadCloud(false), 75000);
}
function fixText(p) {
  const r = P.results[p.id] || {}, m = mstate()[p.id] || {};
  const canFb = r.fbId && m.fb !== 'down', canIg = r.igId && m.ig !== 'down', canGg = r.ggId && m.gg !== 'down';
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('fixText'))}</div>
    <textarea id="fxT" rows="10">${esc(m.text || p.caption || '')}</textarea>
    ${canFb ? `<div class="field note"><b>Facebook</b> · ${esc(t('fbNowPhone'))}</div>` : ''}
    ${canIg ? `<div class="field note"><b>Instagram</b> · ${esc(t('igNoEdit'))}</div><button class="big" id="fxCopy">${esc(t('copyOpenIg'))}</button>` : ''}
    ${canGg ? `<div class="field note"><b>Google</b> · ${esc(t('gNow'))}</div>` : ''}
    ${canFb || canGg ? `<button class="big primary" id="fxSave">${esc(canFb ? t('saveFb') : t('save'))}</button>` : ''}
    <button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
    if ($('#fxCopy')) $('#fxCopy').onclick = async () => {
      try { await navigator.clipboard.writeText($('#fxT').value); toast(t('copied')); } catch { $('#fxT').select(); document.execCommand('copy'); toast(t('copied')); }
      window.open(r.igLink || 'https://www.instagram.com/', '_blank');
    };
    if ($('#fxSave')) $('#fxSave').onclick = async () => {
      $('#fxSave').disabled = true;
      try {
        const msg = $('#fxT').value, gs = (P.shared && P.shared.google) || {};
        await sendRequest({ id: uid('r'), postId: p.id, action: 'edit', fb: !!canFb, ...(canGg ? { gg: true, ggText: (gs.noTags !== false ? stripTags(msg) : msg).slice(0, TX.GOOGLE_MAX) } : {}), message: msg, by: 'phone', at: new Date().toISOString() });
        closeSheet(); render();
      } catch (e) { $('#fxSave').disabled = false; toast(t('refreshFail') + e.message, { bad: true }); }
    };
  });
}
function takeDown(p) {
  const r = P.results[p.id] || {}, m = mstate()[p.id] || {};
  const ig = r.igId && m.ig !== 'down', fb = r.fbId && m.fb !== 'down', gg = r.ggId && m.gg !== 'down';
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('takeDown'))}</div>
    <div class="hint">${esc(t('downFrom', pname(p)))}</div>
    ${ig ? '<label class="chk"><input type="checkbox" id="dIg" checked> Instagram</label>' : ''}
    ${fb ? '<label class="chk"><input type="checkbox" id="dFb" checked> Facebook</label>' : ''}
    ${gg ? '<label class="chk"><input type="checkbox" id="dGg" checked> Google</label>' : ''}
    <div class="warnbox">${esc(t('downWarn'))}</div>
    <button class="big danger fill" id="dGo">${esc(t('downBtn'))}</button>
    <button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
    const upd = () => { $('#dGo').disabled = !($('#dIg')?.checked || $('#dFb')?.checked || $('#dGg')?.checked); };
    document.querySelectorAll('#sheetIn input[type=checkbox]').forEach(x => x.onchange = upd);
    $('#dGo').onclick = async () => {
      $('#dGo').disabled = true;
      try {
        await sendRequest({ id: uid('r'), postId: p.id, action: 'delete', ig: !!$('#dIg')?.checked, fb: !!$('#dFb')?.checked, gg: !!$('#dGg')?.checked, by: 'phone', at: new Date().toISOString() });
        closeSheet(); render();
      } catch (e) { $('#dGo').disabled = false; toast(t('refreshFail') + e.message, { bad: true }); }
    };
  });
}
/* After a take-down: the post comes back as a new post in "New" (photos from the cloud, already corrected). */
async function againToQueue(p) {
  if (P.d && P.d.photos.length) { toast(t('draftBusy'), { bad: true }); return; }
  closeSheet(); toast(t('downloading'));
  try {
    newDraft();
    const d = P.d;
    Object.assign(d, { aspect: '4:5', note: '', bilingual: !!p.textEl, caption: p.text || '', captionEl: p.textEl || '', hashtags: p.hashtags || '', title: p.title || '', client: p.client || '',
      titleManual: !!(p.title || p.client), platforms: { ...(p.platforms || { ig: true, fb: true }) }, private: !!p.private, alts: (p.alts || []).slice(), step: 'photos' });
    const urls = (p.images || []).slice(0, 10);
    for (let i = 0; i < urls.length; i++) {
      const res = await fetch(urls[i], { cache: 'no-store' }); if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob(); const im = await loadImg(blob);
      const full = toCanvas(im, im.naturalWidth, im.naturalHeight);
      if (!i) d.aspect = Object.keys(I.ASPECTS).reduce((best, k) => Math.abs(I.aspectRatio(k) - full.width / full.height) < Math.abs(I.aspectRatio(best) - full.width / full.height) ? k : best, '4:5');
      const ph = setImages({ id: uid('p'), name: `${i + 1}.jpg`, adj: I.defaultAdj(), crop: I.defaultCrop(d.aspect) }, full);
      ph.hashes = (p.hashes || [])[i] || photoHashes(ph.prev);
      await DB.put('ph:' + ph.id, blob); await DB.put('orig:' + ph.id, blob);
      d.photos.push(ph);
    }
    P.cur = 0; P.tab = 'new'; saveDraft(); markDups(); render(); toast(t('againDone'));
  } catch (e) { await discardDraft(); render(); toast(t('refreshFail') + e.message, { bad: true }); }
}

/* ---------- queued posts: change the text, the time, Instagram / Facebook, take out, try again ----------
   The phone's own posts are written as they are; a computer post gets a change note (merge.js addEdit): it is in the
   queue at once (the publisher uses it with the computer off) and the computer takes it in when it next uploads. */
async function saveOwn(post, msg) {
  const posts = await updateQueue(q => CM.update(q, 'phone', (q.posts || []).filter(x => owner(x) === 'phone').map(x => x.id === post.id ? post : x), [], []));
  updateSchedule(posts).catch(() => null);
  closeSheet(); render(); toast(msg || t('changed'), { ok: true });
}
/* The order of the photos of a post waiting in the queue: ◀ ▶ or hold and drag; saved as a change (it goes to the cloud at once) */
function changeOrder(p) {
  let order = (p.images || []).map((_, i) => i), cur = 0;
  const draw = () => {
    $('#ordStrip').innerHTML = order.map((k, i) => `<button class="th ${i === cur ? 'on' : ''}" data-i="${i}" style="background-image:url('${esc(p.images[k])}')"><span class="n">${i + 1}</span></button>`).join('');
    $('#oL').disabled = cur === 0; $('#oR').disabled = cur === order.length - 1;
    $('#oSave').disabled = order.every((k, i) => k === i);
    document.querySelectorAll('#ordStrip .th').forEach(b => b.onclick = () => { if (Date.now() - (P.dragged || 0) < 400) return; cur = +b.dataset.i; draw(); });
  };
  const move = (from, to) => { if (to < 0 || to >= order.length) return; const [k] = order.splice(from, 1); order.splice(to, 0, k); cur = to; draw(); };
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('changeOrder'))}</div>
    <div class="strip" id="ordStrip"></div>
    <div class="btns"><button class="big" id="oL">◀</button><button class="big" id="oR">▶</button></div>
    <div class="hint">${esc(t('orderHint'))}</div>
    <button class="big primary" id="oSave">${esc(t('save'))}</button><button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
    draw();
    $('#oL').onclick = () => move(cur, cur - 1); $('#oR').onclick = () => move(cur, cur + 1);
    dragStrip($('#ordStrip'), move);
    $('#oSave').onclick = () => changePost(p, CM.reorderSet(p, order), t('orderSaved')).catch(e => toast(t('refreshFail') + e.message, { bad: true }));
  });
}
async function changePost(p, set, msg) {
  if (owner(p) === 'phone') {
    // only what changed, on top of the cloud's copy (the computer may have changed something else meanwhile); stamped with the time
    const at = new Date().toISOString();
    const posts = await updateQueue(q => CM.update(q, 'phone', (q.posts || []).filter(x => owner(x) === 'phone')
      .map(x => x.id === p.id ? { ...x, ...set, fieldAt: CM.stampSet(x.fieldAt, set, at) } : x), [], []));
    updateSchedule(posts).catch(() => null);
    closeSheet(); render(); toast(msg || t('changed'), { ok: true });
    return;
  }
  const posts = await updateQueue(q => CM.addEdit(q, { id: uid('e'), postId: p.id, by: 'phone', set }));
  updateSchedule(posts).catch(() => null);
  closeSheet(); render(); toast(msg || t('changed'), { ok: true });
}
function togglePlatform(p, k) {
  const pl = { ig: !!p.platforms?.ig, fb: !!p.platforms?.fb, gg: !!p.platforms?.gg, [k]: !p.platforms?.[k] };
  if (!pl.ig && !pl.fb && !pl.gg) { toast(t('noPlatform'), { bad: true }); return; }
  const d = { caption: p.text || '', captionEl: p.textEl || '', bilingual: !!p.textEl, hashtags: p.hashtags || '' };
  changePost(p, { platforms: pl, ...(pl.gg && !p.ggText ? googleFields(d) : {}) }).catch(e => toast(t('refreshFail') + e.message, { bad: true }));
}
/* a computer post taken out from the phone (Undo puts it back) */
async function removePc(post) {
  closeSheet();
  const eid = uid('e');
  try {
    const posts = await updateQueue(q => CM.addEdit(q, { id: eid, postId: post.id, by: 'phone', remove: true }));
    updateSchedule(posts).catch(() => null);
    render();
    toast(t('removed'), { undo: async () => {
      const back = await updateQueue(q => ({ posts: [...(q.posts || []).filter(x => x.id !== post.id), post].sort((a, b) => new Date(a.time) - new Date(b.time)),
        removed: (q.removed || []).filter(x => x.id !== post.id), edits: (q.edits || []).filter(e => e.id !== eid) }));
      updateSchedule(back).catch(() => null); render();
    } });
  } catch (e) { toast(t('refreshFail') + e.message, { bad: true }); }
}
/* A post that did not go up: now (the publisher starts at once, ~1 minute) or in the next free slot. */
async function retryPost(p, now) {
  const time = now ? new Date().toISOString() : nextSlotIso();
  try {
    await changePost(p, { time, manualTime: true, retry: (p.retry || 0) + 1 }, now ? t('retrySent') : t('queuedOk', fmtTime(time)));
    if (now) { try { await runPublisher(); } catch (e) { toast(e.status === 403 || e.status === 404 ? t('needActions') : t('refreshFail') + e.message, { bad: true, ms: 10000 }); } setTimeout(() => loadCloud(false), 75000); }
  } catch (e) { toast(t('refreshFail') + e.message, { bad: true }); }
}
/* The weekly schedule (same as the computer's): saved in shared.json; the computer takes it in when it next opens. */
function openSchedule() {
  const sl = slots().map(x => ({ ...x }));
  const order = [1, 2, 3, 4, 5, 6, 0], days = TX.L[lang()].days;
  const sel = (v, n, step, attr) => `<select ${attr}>${[...Array(n / step)].map((_, i) => { const x = String(i * step).padStart(2, '0'); return `<option ${x === v ? 'selected' : ''}>${x}</option>`; }).join('')}${+v % step ? `<option selected>${v}</option>` : ''}</select>`;
  const draw = () => {
    const rows = order.flatMap(d => sl.filter(x => x.day === d)).map(x => { const i = sl.indexOf(x), [h, m] = x.time.split(':');
      return `<div class="tr" data-i="${i}"><b>${esc(days[x.day])}</b>${sel(h, 24, 1, 'data-h')}<span>:</span>${sel(m, 60, 5, 'data-m')}<button class="x" data-del="${i}">×</button></div>`; }).join('');
    openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('schedTitle'))}</div><div class="hint">${esc(t('schedHint'))}</div>
      <div class="sch"><div class="days">${order.map(d => `<button class="${sl.some(x => x.day === d) ? 'on' : ''}" data-day="${d}">${esc(days[d])}</button>`).join('')}</div>${rows}
      <div class="hint">${esc(t('perWeek', sl.length))}</div></div>
      <button class="big primary" id="schOk">${esc(t('save'))}</button><button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
      document.querySelectorAll('#sheetIn [data-day]').forEach(b => b.onclick = () => {
        const d = +b.dataset.day;
        if (sl.some(x => x.day === d)) { for (let i = sl.length - 1; i >= 0; i--) if (sl[i].day === d) sl.splice(i, 1); } else sl.push({ day: d, time: '18:30' });
        draw();
      });
      document.querySelectorAll('#sheetIn .tr').forEach(r => r.querySelectorAll('select').forEach(x => x.onchange = () => { sl[+r.dataset.i].time = `${r.querySelector('[data-h]').value}:${r.querySelector('[data-m]').value}`; }));
      document.querySelectorAll('#sheetIn [data-del]').forEach(b => b.onclick = () => { sl.splice(+b.dataset.del, 1); draw(); });
      $('#schOk').onclick = async () => {
        $('#schOk').disabled = true;
        try {
          const cur = await getJson(qRepo(), 'shared.json', {}) || {};
          const next = { ...cur, slots: sl, slotsAt: new Date().toISOString(), slotsBy: 'phone' };
          await putFile(qRepo(), 'shared.json', b64e(JSON.stringify(next, null, 2)), 'SocialPost schedule (phone)');
          P.shared = next; cacheCloud(); closeSheet(); render(); toast(t('schedSaved'), { ok: true, ms: 6000 });
        } catch (e) { $('#schOk').disabled = false; toast(t('refreshFail') + e.message, { bad: true }); }
      };
    });
  };
  draw();
}
function changeText(p) {
  const d = { caption: p.text || '', captionEl: p.textEl || '', bilingual: !!p.textEl, hashtags: p.hashtags || '', private: !!p.private };
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('changeText'))}</div>
    <label class="lbl">${esc(t('caption'))}</label><textarea id="ctC" rows="8">${esc(d.caption)}</textarea>
    <label class="lbl">${esc(t('greek'))}</label><textarea id="ctE" class="el" rows="2">${esc(d.captionEl)}</textarea>
    <label class="lbl">${esc(t('tags'))}</label><textarea id="ctH" class="tags" rows="2">${esc(d.hashtags)}</textarea>
    <div class="hint">+ ${esc(shopTags())}</div>
    <div class="row"><button class="pill big priv ${d.private ? 'on' : 'n'}" id="ctP">${esc(t('privateLbl'))}</button></div>
    <button class="big primary" id="ctOk">${esc(t('save'))}</button><button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
    $('#ctP').onclick = () => { d.private = !d.private; $('#ctP').classList.toggle('on', d.private); $('#ctP').classList.toggle('n', !d.private); };
    $('#ctOk').onclick = async () => {
      d.caption = $('#ctC').value; d.captionEl = $('#ctE').value; d.bilingual = !!d.captionEl.trim(); d.hashtags = $('#ctH').value;
      if (!d.caption.trim()) { toast(t('noCaption'), { bad: true }); return; }
      $('#ctOk').disabled = true;
      try { await changePost(p, { text: d.caption, textEl: d.bilingual ? d.captionEl : '', hashtags: d.hashtags, private: d.private, caption: postText(d), ...(p.platforms?.gg ? { ggText: googleFields(d).ggText } : {}) }); }
      catch (e) { $('#ctOk').disabled = false; toast(t('refreshFail') + e.message, { bad: true }); }
    };
  });
}
function changeTime(p) {
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('changeTime'))}</div>
    <input type="datetime-local" id="cwT" value="${esc(localInput(p.time))}">
    <button class="big primary" id="cwOk">${esc(t('ok'))}</button><button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
    $('#cwOk').onclick = async () => {
      const v = new Date($('#cwT').value);
      if (isNaN(v) || v <= new Date()) { toast(t('pastTime'), { bad: true }); return; }
      $('#cwOk').disabled = true;
      try { await changePost(p, { time: v.toISOString(), manualTime: true }, t('queuedOk', fmtTime(v.toISOString()))); }
      catch (e) { $('#cwOk').disabled = false; toast(t('refreshFail') + e.message, { bad: true }); }
    };
  });
}

/* ---------- new post: photos ---------- */
/* ---------- the photos of the post being made: order, delete, zoom ---------- */
function movePhoto(from, to) {
  const d = P.d; if (!d || to < 0 || to >= d.photos.length || from === to) return;
  d.alts = Array.isArray(d.alts) ? d.alts : [];
  while (d.alts.length < d.photos.length) d.alts.push('');
  const [p] = d.photos.splice(from, 1); d.photos.splice(to, 0, p);
  const [a] = d.alts.splice(from, 1); d.alts.splice(to, 0, a);
  P.cur = to; saveDraft(); render();
}
/* Delete one photo: it comes back with Undo (it stays in the phone's storage until the toast goes) */
function deletePhoto(i) {
  const d = P.d; if (!d || !d.photos[i]) return;
  d.alts = Array.isArray(d.alts) ? d.alts : [];
  if (d.photos.length === 1) {   // the last photo = the whole post: ask first, like «Σβήσε αυτό το post»
    $('#bDiscard').click(); return;
  }
  const [p] = d.photos.splice(i, 1); const [a] = d.alts.splice(i, 1);
  P.cur = clamp(i, 0, d.photos.length - 1); saveDraft(); render();
  let undone = false;
  toast(t('photoDeleted', i + 1), { undo: () => { undone = true; if (!P.d) return; P.d.photos.splice(i, 0, p); P.d.alts.splice(i, 0, a || ''); P.cur = i; saveDraft(); render(); } });
  setTimeout(() => { if (!undone && !(P.d && P.d.photos.includes(p))) { DB.del('ph:' + p.id); DB.del('orig:' + p.id); } }, 8000);
}
/* Full screen with pinch zoom, in full quality with the colours (to see if something is wrong) */
/* Full screen with pinch zoom. The picture is made at 1600 px (sharp enough at 3× on a phone, and quick:
   the old 2400 px one could take seconds on the iPhone, so it looked as if the zoom did nothing). */
let zoomBusy = 0;
function zoomPhoto(ph) {
  if (Date.now() - zoomBusy < 900 || viewerOpen()) return;
  zoomBusy = Date.now();
  const w = Math.min(1600, ph.w || 1600), c = canvasOf(w, Math.round(w / I.aspectRatio(ph.crop.aspect)));
  drawTo(c, ph, true, 0, false);
  c.toBlob(b => { zoomBusy = Date.now(); viewPhotos([b ? URL.createObjectURL(b) : c.toDataURL('image/jpeg', 0.88)], 0); }, 'image/jpeg', 0.88);
}
/* Hold a thumbnail for a moment, then drag it to its new place */
function dragStrip(strip, onMove) {
  if (!strip) return;
  onMove = onMove || movePhoto;
  let hold = null, drag = null, hx = 0, hy = 0;
  const at = (x, y) => { const el = document.elementFromPoint(x, y); const th = el && el.closest && el.closest('.th[data-i]'); return th && strip.contains(th) ? +th.dataset.i : null; };
  strip.addEventListener('touchstart', ev => {
    const th = ev.target.closest('.th[data-i]'); if (!th || ev.touches.length !== 1) return;
    const tc = ev.touches[0], from = +th.dataset.i;
    clearTimeout(hold); hx = tc.clientX; hy = tc.clientY;
    hold = setTimeout(() => { drag = { from, to: from, el: th }; th.classList.add('lift'); if (navigator.vibrate) navigator.vibrate(15); }, 350);
  }, { passive: true });
  strip.addEventListener('touchmove', ev => {
    const tc = ev.touches[0];
    if (!drag) { if (hold && Math.hypot(tc.clientX - hx, tc.clientY - hy) > 8) { clearTimeout(hold); hold = null; } return; }
    ev.preventDefault();   // dragging, not scrolling
    const to = at(tc.clientX, tc.clientY);
    strip.querySelectorAll('.th').forEach(x => x.classList.toggle('drop', +x.dataset.i === to && to !== drag.from));
    if (to !== null) drag.to = to;
  }, { passive: false });
  const end = () => {
    clearTimeout(hold); hold = null;
    if (!drag) return;
    const { from, to, el } = drag; drag = null; el.classList.remove('lift');
    if (to !== from) { onMove(from, to); P.dragged = Date.now(); }
  };
  strip.addEventListener('touchend', end); strip.addEventListener('touchcancel', end);
}
function renderPhotos() {
  const d = P.d;
  if (d && d.photos.length) { renderCompose(); return; }
  const pickers = `<input type="file" id="fCam" accept="image/*" capture="environment" hidden><input type="file" id="fLib" accept="image/*" multiple hidden>`;
  setTop(`<span class="ttl">${esc(t('newPost'))}</span>`);
  $('#main').innerHTML = `${pickers}<div class="pick">${P.prog ? progHtml() : pickInfo()}</div>`;
  document.querySelectorAll('.pk-rec [data-post]').forEach(b => b.onclick = () => openPost((P.queue.posts || []).find(p => p.id === b.dataset.post)));
  if (!P.prog) setAct(`<button class="big" id="bLib">${esc(t('fromLibrary'))}</button><button class="big primary" id="bCam">${esc(t('takePhoto'))}</button>`, 'col');
  bindPickers();
}

/* ---------- New post on ONE screen: the photo big on top, the strip, then Χρώματα · Κοπή · Κείμενο · Έλεγχος ---------- */
const COL_K = ['bright', 'contrast', 'warmth', 'sat', 'sharp'];
const COL_I = { bright: 'tBright', contrast: 'tContrast', warmth: 'tWarmth', sat: 'tSat', sharp: 'tSharp' };
const sign = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
/* «✦ Αυτόματα»: brightness, contrast, warmth, colour and sharpness worked out for this photo (shown on the sliders) */
function setAuto(ph, on) {
  if (on) {
    const k = Math.min(1, 220 / Math.max(ph.prev.width, ph.prev.height));
    const data = smallData(ph.prev, Math.max(1, Math.round(ph.prev.width * k)), Math.max(1, Math.round(ph.prev.height * k)));
    if (!ph.adj.auto) ph.adj.auto = I.analyseAuto(data);
    Object.assign(ph.adj, I.autoValues(data, ph.adj.auto)); ph.adj.autoV = true;
  } else { COL_K.forEach(k => { ph.adj[k] = 0; }); ph.adj.autoV = false; }
}
/* the photo in full quality for the whole-screen view (made only when it is shown) */
function fullUrl(ph, orig) {
  const w = Math.min(1600, ph.w || 1600), c = canvasOf(w, Math.round(w / I.aspectRatio(ph.crop.aspect)));
  drawTo(c, ph, !orig, 0, false); return c.toDataURL('image/jpeg', 0.88);
}
function renderCompose() {
  const d = P.d, main = $('#main');
  P.cur = clamp(P.cur, 0, d.photos.length - 1);
  const ph = d.photos[P.cur];
  const tab = d.tab = ['colours', 'crop', 'text', 'check'].includes(d.tab) ? d.tab : 'colours';
  if (tab === 'colours' || tab === 'crop') ph.seen = true;
  const n = d.photos.length, seenN = d.photos.filter(p => p.seen).length, hasCap = !!String(d.caption || '').trim();
  const cropping = tab === 'crop', nextIso = nextSlotIso();
  const whenIso = d.manual ? (d.time || nextIso) : nextIso;
  const plats = [d.platforms.ig ? 'Instagram' : '', d.platforms.fb ? 'Facebook' : '', d.platforms.gg ? 'Google' : ''].filter(Boolean).join(' + ');
  main.classList.add('full');
  setTop(`<span class="ttl">${esc(t('newPost'))}</span><span class="sp"></span><button class="iconb" id="cDel" title="${esc(t('delPhoto'))}" aria-label="${esc(t('delPhoto'))}">${ico('trash')}</button>`);
  setAct(`<button class="big" id="bBack">${esc(t('back'))}</button>${tab === 'check'
    ? (P.busy.q ? '' : `<button class="big primary twol" id="bQ"><span class="m">${esc(t('toQueue'))}</span><small class="sub">${esc([whenIso ? fmtTime(whenIso) : '', plats].filter(Boolean).join(' · '))}</small></button>`)
    : `<button class="big primary" id="bCheck">${esc(t('checkGo'))}</button>`}`);
  const mark = { colours: seenN === n ? '✓' : '', crop: '', text: hasCap ? '✓' : '!', check: '' };
  const tabs = `<div class="ctabs">${[['colours', t('colours')], ['crop', t('crop')], ['text', t('text')], ['check', t('checkTab')]].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-ctab="${k}">${esc(l)}${mark[k] ? `<s class="${mark[k] === '!' ? 'w' : ''}">${mark[k]}</s>` : ''}</button>`).join('')}</div>`;
  const strip = `<div class="strip cstrip" id="strip">${d.photos.map((p, i) => `<button class="th ${i === P.cur ? 'on' : ''} ${p.dupe ? 'dup' : ''}" data-i="${i}" style="background-image:url(${thumbUrl(p, 96)})">${p.seen ? '<i class="sn">✓</i>' : ''}</button>`).join('')}${P.prog ? '' : '<button class="add" id="bAdd" aria-label="+">＋</button>'}<span class="sp"></span>${tab === 'colours' || cropping ? `<button class="pill ${ph.adj.autoV ? 'ok' : 'n'} autoc" id="cAuto">${esc(ph.adj.autoV ? t('autoOn') : t('autoOffChip'))}</button>` : ''}</div>`;
  let panel = '';
  if (tab === 'colours') {
    const ck = COL_K.includes(P.ctool) ? P.ctool : 'bright', v = ph.adj[ck] || 0;
    panel = `<div class="tools">${COL_K.map(k => `<button class="tl ${ck === k ? 'on' : ''} ${ph.adj[k] ? 'ch' : ''}" data-tool="${k}">${ico(COL_I[k])}<span>${esc(t('toolS')[k])}</span></button>`).join('')}<button class="tl all" id="cAll">${ico('tAll')}<span>${esc(t('toAll'))}</span></button></div>
      <div class="sl1"><b>${esc(t(ck))}</b><input type="range" data-k="${ck}" min="${ck === 'sharp' ? 0 : -100}" max="100" step="1" value="${v}"><span class="v" id="v_${ck}">${ck === 'sharp' ? v : sign(v)}</span><button class="link z0" id="cZero">↺ 0</button></div>`;
  } else if (cropping) {
    const cz = P.cropTool === 'zoom' ? 'zoom' : 'straighten';
    const val = cz === 'zoom' ? (ph.crop.zoom || 1) : (ph.crop.angle || 0);
    panel = `<div class="seg">${Object.keys(I.ASPECTS).map(a => `<button class="${d.aspect === a ? 'on' : ''}" data-aspect="${a}">${a}</button>`).join('')}</div>
      <div class="tools">${[['straighten', 'tStraight', t('straighten')], ['zoom', 'tZoom', t('zoom')]].map(([k, i, l]) => `<button class="tl ${cz === k ? 'on' : ''}" data-ctool="${k}">${ico(i)}<span>${esc(l)}</span></button>`).join('')}
        <button class="tl" id="cRot">${ico('tRot')}<span>↻ 90°</span></button><button class="tl" id="cCentre">${ico('tCentre')}<span>${esc(t('centre').replace(/^⊕\s*/, ''))}</span></button><button class="tl all" id="sameCrop">${ico('tAll')}<span>${esc(t('toAll'))}</span></button></div>
      <div class="sl1"><b>${esc(t(cz))}</b><input type="range" data-k="${cz}" min="${cz === 'zoom' ? 1 : -15}" max="${cz === 'zoom' ? 4 : 15}" step="${cz === 'zoom' ? 0.01 : 0.1}" value="${val}"><span class="v" id="v_${cz}">${cz === 'zoom' ? val.toFixed(2) + '×' : val.toFixed(1) + '°'}</span><span></span></div>`;
  } else if (tab === 'text') {
    const found = TX.glossaryMatches(d.note, P.shared?.glossary || []);
    const nAlt = d.photos.slice(0, 10).filter((_, i) => d.alts[i]).length;
    const nr = (P.rules || []).length;
    panel = `<label class="lbl">${esc(t('note'))}</label>
      <input type="text" id="note" value="${esc(d.note)}" placeholder="${esc(t('notePh'))}" enterkeyhint="go">
      <div class="gl" id="gl">${found.length ? glossHtml(d) : ''}</div>
      <div class="row"><button class="big" id="bAi" ${P.busy.ai ? 'disabled' : ''}>${esc(P.busy.ai ? t('writing') : t('write'))}</button><button class="tog ${d.bilingual ? 'on' : ''}" id="bEl">${d.bilingual ? '✓ ' : ''}ΕΛ</button></div>
      ${d.title || d.client ? `<div class="field titlebox" id="tBox"><span style="display:flex;flex-direction:column;flex:1;min-width:0">${d.client ? `<span class="gc">${esc(d.client)}</span>` : ''}<b>${esc(d.title || '—')}</b></span><span class="pen">✎</span></div>` : ''}
      <div class="row lblrow"><label class="lbl">${esc(t('caption'))}</label><span class="sp"></span>${nr ? `<button class="link" id="bRules">${esc(t('rulesN', nr))}</button>` : ''}</div>
      <textarea id="cap" rows="7">${esc(d.caption)}</textarea>
      ${d.bilingual ? `<label class="lbl">${esc(t('greek'))}</label><textarea id="capEl" class="el" rows="2">${esc(d.captionEl)}</textarea>` : ''}
      ${hasCap ? `<div class="fixbox"><div class="fq">${esc(t('fixQ'))}</div>
        <div class="row"><input type="text" id="fixIn" placeholder="${esc(t('fixPh'))}" enterkeyhint="send" value="${esc(P.fixText || '')}"><button class="iconb send" id="fixGo" ${P.busy.fix ? 'disabled' : ''} aria-label="➤">${P.busy.fix ? '…' : '➤'}</button></div>
        ${P.busy.fix ? `<div class="hint">${esc(t('fixing'))}</div>` : `<div class="sug">${t('fixSug').map(x => `<button class="pill n" data-sug="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}
        <button class="rem ${P.fixRem ? 'on' : ''}" id="fixRem"><i>✓</i>${esc(t('fixRemember'))}</button></div>` : ''}
      <label class="lbl">${esc(t('tags'))}</label>
      <textarea id="tags" class="tags" rows="2">${esc(d.hashtags)}</textarea>
      <div class="hint">+ ${esc(shopTags())}${d.private ? ` <b class="privtag">${TX.PRIVATE_TAG}</b>` : ''}</div>
      <details class="alts"><summary>${esc(t('altTitle', `${nAlt}/${Math.min(10, n)}`))}</summary>${d.photos.slice(0, 10).map((_, i) => `<textarea data-alt="${i}" rows="2">${esc(d.alts[i] || '')}</textarea>`).join('')}</details>
      <div style="height:6px"></div>`;
  } else {
    const dups = d.photos.map((p, i) => p.dupe ? { i, ...p.dupe } : null).filter(Boolean);
    const row = (ok, label, link, go) => `<button class="ckrow" data-go="${go}"><i class="${ok ? '' : 'w'}">${ok ? '✓' : '!'}</i><span>${esc(label)}</span><small>${esc(link)}</small></button>`;
    panel = `<div class="card cklist">${row(seenN === n, t('ckSeen', seenN, n), t('ckSee'), 'colours')}${row(true, t('ckCrop', d.aspect), t('ckSee'), 'crop')}${row(hasCap, hasCap ? t('ckCap') : t('ckNoCap'), hasCap ? t('ckChange') : t('ckWrite'), 'text')}
      ${dups.map(x => `<div class="warnbox">${esc(t('dupWarn', x.i + 1, x.l, x.d ? fmtTime(x.d) : ''))}</div>`).join('')}</div>
      <div class="row"><button class="pill big ${d.platforms.ig ? 'ok' : 'n'}" id="pIg">${d.platforms.ig ? '✓ ' : ''}Instagram</button><button class="pill big ${d.platforms.fb ? 'ok' : 'n'}" id="pFb">${d.platforms.fb ? '✓ ' : ''}Facebook</button>${gOnP() || d.platforms.gg ? `<button class="pill big ${d.platforms.gg ? 'ok' : 'n'}" id="pGg">${d.platforms.gg ? '✓ ' : ''}Google</button>` : ''}<span class="sp"></span><button class="pill acc big" id="pPrev">${esc(t('seeIt'))}</button></div>
      ${d.platforms.gg && n > 1 ? `<div class="hint">${esc(t('gOne', n))}</div>` : ''}${gOnP() && d.private && !d.platforms.gg ? `<div class="hint">${esc(t('gLocked'))}</div>` : ''}
      <div class="row"><button class="pill big priv ${d.private ? 'on' : 'n'}" id="pPriv" title="${esc(t('privateTip'))}">${esc(t('privateLbl'))}</button></div>
      <div class="seg"><button class="${d.manual ? '' : 'on'}" data-when="auto">${esc(t('nextSlot'))}</button><button class="${d.manual ? 'on' : ''}" data-when="manual">${esc(t('myTime'))}</button></div>
      ${d.manual ? `<input type="datetime-local" id="mt" value="${esc(localInput(d.time || nextIso))}">` : `<div class="field row"><span class="hint" style="font-size:15px">${esc(t('when'))}</span><span class="sp"></span><b>${esc(fmtTime(nextIso))}</b></div>`}
      ${P.busy.q ? progHtml() : ''}
      <button class="link" id="bDiscard" style="color:var(--bad);font-size:15px">${esc(t('discard'))}</button><div style="height:6px"></div>`;
  }
  const pickers = `<input type="file" id="fCam" accept="image/*" capture="environment" hidden><input type="file" id="fLib" accept="image/*" multiple hidden>`;
  main.innerHTML = `${pickers}<div class="cmp t-${tab}"><div class="cph" id="stage"><canvas id="cvEd"></canvas><span class="n">${P.cur + 1} / ${n}</span>${cropping ? '' : `<span class="ba" id="ba">${esc(t('baAfter'))}</span>`}
      ${tab === 'text' || tab === 'check' ? '' : `<span class="tip">${esc(cropping ? t('cropMove') : t('tapFull'))}</span>`}
      ${cropping && n > 1 ? `<button class="ear l" id="ePrev" ${P.cur === 0 ? 'disabled' : ''} aria-label="‹">‹</button><button class="ear r" id="eNext" ${P.cur === n - 1 ? 'disabled' : ''} aria-label="›">›</button>` : ''}</div>
    <div class="clow">${strip}${tabs}${P.prog ? progHtml() : ''}<div class="cpanel" id="cpanel">${panel}</div></div></div>`;
  renderTabs();
  bindCompose(ph);
}
function glossHtml(d) {
  const f = TX.glossaryMatches($('#note') ? $('#note').value : d.note, P.shared?.glossary || []);
  return f.length ? `<span>${esc(t('gloss'))}</span>${f.map(x => `<span class="t">${esc(x.mine)} → ${esc([x.en, d.bilingual ? x.el : ''].filter(Boolean).join(' · '))}</span>`).join('')}` : '';
}
function bindCompose(ph) {
  const d = P.d, tab = d.tab, cropping = tab === 'crop';
  const cv = $('#cvEd'), stage = $('#stage');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const margin = cropping ? 0.08 : 0, ar = I.aspectRatio(d.aspect), k = 1 + 2 * margin;
  const sw = stage.clientWidth - 4, sh = stage.clientHeight - 4;
  const cw = Math.max(40, Math.min(sw / k, (sh / k) * ar)), chh = cw / ar;
  cv.style.width = Math.round(cw * k) + 'px'; cv.style.height = Math.round(chh * k) + 'px';
  cv.width = Math.round(cw * k * dpr); cv.height = Math.round(chh * k * dpr);
  let before = false, raf = 0;
  const draw = quick => {
    drawTo(cv, ph, !before, margin, quick); if (cropping) overlay(cv, margin, !!P.gesture?.rot);
    const ba = $('#ba'); if (ba) { ba.textContent = before ? t('baBefore') : t('baAfter'); ba.classList.toggle('pre', before); }
  };
  const later = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; draw(true); }); };
  draw();
  const goPhoto = i => { if (i < 0 || i >= d.photos.length || i === P.cur) return; saveDraft(); P.cur = i; render(); };
  const showAll = () => viewPhotos(d.photos.map(p => () => fullUrl(p)), P.cur, { before: d.photos.map(p => () => fullUrl(p, true)), onClose: i => { if (P.d && i !== P.cur) { P.cur = i; render(); } } });
  // the iPhone must not select the photo or open its menu when the finger stays on it (that is «before»)
  stage.addEventListener('contextmenu', ev => ev.preventDefault());
  stage.addEventListener('touchstart', ev => { if (!ev.target.closest('.ear')) ev.preventDefault(); }, { passive: false });
  bindPickers();
  $('#bBack').onclick = () => { saveDraft(); P.tab = 'queue'; P.qList = 'wait'; render(); };
  if ($('#bCheck')) $('#bCheck').onclick = () => { d.tab = 'check'; saveDraft(); render(); };
  if ($('#bQ')) $('#bQ').onclick = sendToQueue;
  $('#cDel').onclick = () => deletePhoto(P.cur);
  document.querySelectorAll('[data-ctab]').forEach(b => b.onclick = () => { d.tab = b.dataset.ctab; saveDraft(); render(); $('#cpanel').scrollTop = 0; });
  document.querySelectorAll('.cstrip .th[data-i]').forEach(b => b.onclick = () => { if (Date.now() - (P.dragged || 0) < 400) return; goPhoto(+b.dataset.i); });
  { const on = $('.cstrip .th.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' }); }
  dragStrip($('#strip'));
  if ($('#ePrev')) $('#ePrev').onclick = () => goPhoto(P.cur - 1);
  if ($('#eNext')) $('#eNext').onclick = () => goPhoto(P.cur + 1);
  if ($('#cAuto')) $('#cAuto').onclick = () => {
    const b4 = { ...ph.adj }, on = !ph.adj.autoV;
    setAuto(ph, on); saveDraft(); render();
    toast(on ? t('autoDone') : t('autoRemoved'), { undo: () => { ph.adj = b4; saveDraft(); render(); } });
  };
  // colours: one tool at a time, one slider
  document.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { P.ctool = b.dataset.tool; render(); });
  document.querySelectorAll('[data-ctool]').forEach(b => b.onclick = () => { P.cropTool = b.dataset.ctool; render(); });
  if ($('#cZero')) $('#cZero').onclick = () => { const ck = COL_K.includes(P.ctool) ? P.ctool : 'bright'; ph.adj[ck] = 0; saveDraft(); render(); };
  if ($('#cAll')) $('#cAll').onclick = () => {
    const b4 = d.photos.map(p => ({ ...p.adj }));
    d.photos.forEach(p => { if (p === ph) return; COL_K.forEach(k2 => { p.adj[k2] = ph.adj[k2]; }); p.adj.autoV = ph.adj.autoV; });
    saveDraft(); render(); toast('✓ ' + t('toAllDone'), { undo: () => { d.photos.forEach((p, i) => { p.adj = b4[i]; }); saveDraft(); render(); } });
  };
  document.querySelectorAll('.cpanel input[type=range][data-k]').forEach(inp => {
    inp.oninput = () => {
      const k2 = inp.dataset.k, v = +inp.value;
      if (k2 === 'straighten') { ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, angle: Math.round(v * 10) / 10 }); $('#v_straighten').textContent = v.toFixed(1) + '°'; P.gesture = { rot: true }; }
      else if (k2 === 'zoom') { ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, zoom: v }); $('#v_zoom').textContent = v.toFixed(2) + '×'; }
      else { ph.adj[k2] = v; $('#v_' + k2).textContent = k2 === 'sharp' ? v : sign(v); }
      later();
    };
    inp.onchange = () => { P.gesture = null; saveDraft(); render(); };
  });
  // crop
  if ($('#cRot')) $('#cRot').onclick = () => rotate90(ph);
  if ($('#cCentre')) $('#cCentre').onclick = () => { ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, cx: 0.5, cy: 0.5 }); saveDraft(); draw(); };
  if ($('#sameCrop')) $('#sameCrop').onclick = () => {
    const b4 = d.photos.map(p => p.crop);
    d.photos.forEach(p => { if (p !== ph) p.crop = I.clampCrop(p.w, p.h, { ...ph.crop }); }); saveDraft();
    toast('✓ ' + t('sameCrop'), { undo: () => { d.photos.forEach((p, i) => { p.crop = b4[i]; }); saveDraft(); render(); } });
  };
  document.querySelectorAll('.cpanel [data-aspect]').forEach(b => b.onclick = () => {
    d.aspect = b.dataset.aspect; d.photos.forEach(p => { p.crop = I.clampCrop(p.w, p.h, { ...p.crop, aspect: d.aspect }); }); saveDraft(); render();
  });
  // text
  if (tab === 'text') {
    const bind = (id, k2) => { const el = $(id); if (el) el.oninput = () => { d[k2] = el.value; saveDraft(); }; };
    bind('#cap', 'caption'); bind('#capEl', 'captionEl'); bind('#tags', 'hashtags');
    $('#note').oninput = () => { d.note = $('#note').value; $('#gl').innerHTML = glossHtml(d); saveDraft(); };
    $('#note').onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); $('#note').blur(); writeCaption(); } };
    document.querySelectorAll('[data-alt]').forEach(a => a.oninput = () => { d.alts[+a.dataset.alt] = a.value; saveDraft(); });
    $('#bAi').onclick = writeCaption;
    $('#bEl').onclick = () => { d.bilingual = !d.bilingual; saveDraft(); render(); };
    if ($('#tBox')) $('#tBox').onclick = editTitle;
    if ($('#bRules')) $('#bRules').onclick = openRules;
    if ($('#fixIn')) {
      const go = () => fixCaption($('#fixIn').value, !!P.fixRem);
      $('#fixIn').oninput = () => { P.fixText = $('#fixIn').value; };
      $('#fixIn').onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); go(); } };
      $('#fixGo').onclick = go;
      document.querySelectorAll('[data-sug]').forEach(b => b.onclick = () => { P.fixText = b.dataset.sug; $('#fixIn').value = P.fixText; });
      $('#fixRem').onclick = () => { P.fixRem = !P.fixRem; $('#fixRem').classList.toggle('on', P.fixRem); };
    }
  }
  // check
  if (tab === 'check') {
    document.querySelectorAll('.ckrow[data-go]').forEach(b => b.onclick = () => {
      d.tab = b.dataset.go;
      if (d.tab === 'colours') { const u = d.photos.findIndex(p => !p.seen); if (u >= 0) P.cur = u; }
      saveDraft(); render();
    });
    $('#pIg').onclick = () => { d.platforms.ig = !d.platforms.ig; saveDraft(); render(); };
    $('#pFb').onclick = () => { d.platforms.fb = !d.platforms.fb; saveDraft(); render(); };
    if ($('#pGg')) $('#pGg').onclick = () => { d.platforms.gg = !d.platforms.gg; saveDraft(); render(); };
    $('#pPrev').onclick = preview;
    $('#pPriv').onclick = () => { d.private = !d.private; if (gOnP()) d.platforms.gg = !d.private; saveDraft(); render(); };   // 🔒 keeps it off Google too
    document.querySelectorAll('[data-when]').forEach(b => b.onclick = () => { d.manual = b.dataset.when === 'manual'; if (d.manual && !d.time) d.time = nextSlotIso(); saveDraft(); render(); });
    if ($('#mt')) $('#mt').onchange = () => { const v = new Date($('#mt').value); if (!isNaN(v)) { d.time = v.toISOString(); saveDraft(); render(); } if (v <= new Date()) toast(t('pastTime'), { bad: true }); };
    $('#bDiscard').onclick = () => openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('discardQ'))}</div>
      <button class="big danger" id="yesD">${esc(t('yesDiscard'))}</button><button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
      $('#yesD').onclick = async () => { closeSheet(); await discardDraft(); render(); };
    });
  }
  // fingers on the photo
  const pts = new Map();
  let g0 = null, holdT = 0, sw0 = null;
  const two = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(b.x - a.x, b.y - a.y), a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  const start = () => {
    const c = ph.crop;
    g0 = { cx: c.cx, cy: c.cy, zoom: c.zoom || 1, angle: c.angle || 0, n: pts.size };
    if (pts.size === 1) { const p = [...pts.values()][0]; g0.x = p.x; g0.y = p.y; }
    if (pts.size >= 2) Object.assign(g0, two());
  };
  stage.onpointerdown = ev => {
    if (ev.target.closest('.ear')) return;
    try { stage.setPointerCapture(ev.pointerId); } catch { /* not capturable: fine */ }
    pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (!cropping) {
      if (pts.size >= 2) { clearTimeout(holdT); sw0 = null; if (before) { before = false; draw(); } pts.clear(); showAll(); return; }   // two fingers = the whole screen with zoom
      sw0 = ev.clientX > 28 ? { x: ev.clientX, y: ev.clientY, t: Date.now() } : null;
      holdT = setTimeout(() => { if (sw0 && sw0.moved) return; before = true; draw(true); }, 300); return;
    }
    start();
  };
  stage.onpointermove = ev => {
    if (!pts.has(ev.pointerId)) return;
    pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (!cropping) {
      if (sw0 && !before && Math.hypot(ev.clientX - sw0.x, ev.clientY - sw0.y) > 12) { sw0.moved = true; clearTimeout(holdT); cv.style.transform = `translateX(${Math.round(ev.clientX - sw0.x)}px)`; }
      return;
    }
    if (!g0) return;
    const r0 = I.cropRect(ph.w, ph.h, ph.crop);
    const perPx = r0.w / (cv.clientWidth / (1 + 2 * margin));
    if (pts.size === 1 && g0.n === 1) {
      const p = [...pts.values()][0];
      ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, cx: g0.cx - (p.x - g0.x) * perPx / ph.w, cy: g0.cy - (p.y - g0.y) * perPx / ph.h });
    } else if (pts.size >= 2 && g0.n >= 2) {
      const nn = two();
      const zoom = clamp(g0.zoom * nn.d / g0.d, 1, 4);
      const angle = clamp(Math.round((g0.angle + (nn.a - g0.a) * 180 / Math.PI) * 10) / 10, -15, 15);
      P.gesture = { rot: Math.abs(angle - g0.angle) > 0.3 };
      ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, zoom, angle });
    }
    later();
  };
  const end = ev => {
    if (!pts.has(ev.pointerId)) return;
    pts.delete(ev.pointerId); clearTimeout(holdT);
    if (!cropping) {
      cv.style.transform = '';
      if (before) { before = false; sw0 = null; draw(); return; }
      if (!sw0) return;
      const dx = ev.clientX - sw0.x, dy = ev.clientY - sw0.y, s0 = sw0; sw0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - s0.t < 900) { goPhoto(P.cur + (dx < 0 ? 1 : -1)); return; }
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - s0.t < 300) showAll();   // a tap = the whole screen
      return;
    }
    if (pts.size) start(); else { g0 = null; P.gesture = null; draw(); saveDraft(); const a = $('[data-k=straighten]'), z = $('[data-k=zoom]');
      if (a) { a.value = ph.crop.angle || 0; $('#v_straighten').textContent = (ph.crop.angle || 0).toFixed(1) + '°'; }
      if (z) { z.value = ph.crop.zoom || 1; $('#v_zoom').textContent = (ph.crop.zoom || 1).toFixed(2) + '×'; } }
  };
  stage.onpointerup = stage.onpointercancel = end;
}

/* ---------- the owner's corrections of the caption («Κάτι λάθος;») and the rules the AI keeps ---------- */
const ruleTexts = () => (P.rules || []).map(r => r.text).filter(Boolean);
async function fixCaption(fix, remember) {
  const d = P.d; fix = String(fix || '').trim();
  if (!d || !fix || P.busy.fix) return;
  if (!P.cfg.geminiKey) { toast(t('noKey'), { bad: true }); return; }
  P.busy.fix = true; render();
  const before = { caption: d.caption, captionEl: d.captionEl, hashtags: d.hashtags, title: d.title };
  try {
    const model = await pickModel();
    const out = TX.parseFix(await gemini(model, TX.fixPrompt(before, fix, { greek: d.bilingual, rules: ruleTexts() }), []));
    if (!out) throw new Error('empty answer');
    d.caption = out.caption; if (d.bilingual && out.captionEl) d.captionEl = out.captionEl;
    if (out.hashtags) d.hashtags = out.hashtags; if (out.title && !d.titleManual) d.title = out.title;
    saveDraft();
    let kept = false;
    if (remember && ready()) { try { await addRule(fix); kept = true; } catch { /* the fix stays; the rule did not reach the cloud */ } }
    P.fixText = ''; P.fixRem = false; P.busy.fix = false; render();
    toast(t('fixed', kept), { undo: () => { Object.assign(d, before); saveDraft(); render(); } });
  } catch (e) {
    P.busy.fix = false; render();
    toast(e.status === 429 || /quota|exhausted|rate/i.test(e.message) ? t('aiLimit') : t('aiErr') + e.message, { bad: true });
  }
}
/* rules.json in the queue repo: { list: [{ id, text, at, by }] } – the phone and the computer both read and write it */
async function updateRules(fn) {
  for (let i = 0; ; i++) {
    const old = await getFile(qRepo(), 'rules.json');
    let m = { list: [] };
    try { const s2 = await readText(qRepo(), 'rules.json', old); if (s2) m = JSON.parse(s2); } catch { /* broken: start again */ }
    const list = fn(Array.isArray(m.list) ? m.list : []);
    const text = JSON.stringify({ list }, null, 2);
    try {
      await gh(`/repos/${qRepo()}/contents/rules.json`, { method: 'PUT', body: JSON.stringify({ message: 'SocialPost caption rules (phone)', content: b64e(text), sha: old?.sha }) });
      P.rules = list; cacheCloud(); return list;
    } catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
const addRule = text => updateRules(l => l.some(r => r.text.toLowerCase() === text.toLowerCase()) ? l : l.concat({ id: uid('r'), text, at: new Date().toISOString(), by: 'phone' }));
async function deleteRule(id) {
  const r = (P.rules || []).find(x => x.id === id); if (!r) return;
  try {
    await updateRules(l => l.filter(x => x.id !== id));
    toast(t('ruleDel'), { undo: () => updateRules(l => l.some(x => x.id === id) ? l : l.concat(r)).then(() => { if (sheetOpen()) openRules(); else render(); }).catch(() => null) });
  } catch (e) { toast(t('refreshFail') + e.message, { bad: true }); }
}
function openRules() {
  const list = P.rules || [];
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('rulesTitle'))}</div>
    ${list.length ? `<div class="card rules">${list.map(r => `<div class="rrow"><span>${esc(r.text)}</span><button class="iconb" data-rdel="${esc(r.id)}" aria-label="${esc(t('delTip'))}">${ico('trash')}</button></div>`).join('')}</div>` : `<div class="hint">${esc(t('rulesNone'))}</div>`}
    <button class="big" data-close>${esc(t('close'))}</button>`, () => {
    document.querySelectorAll('[data-rdel]').forEach(b => b.onclick = async () => { await deleteRule(b.dataset.rdel); openRules(); });
  });
}
/* New post, before any photo: the 3 steps, where it will go (the week of the next free slot) and the last ones that went up */
function pickInfo() {
  const posts = P.queue.posts || [];
  const steps = `<div class="card pk-steps">${[['pkS1', 'pkS1h'], ['pkS2', 'pkS2h'], ['pkS3', 'pkS3h']].map(([a, b], i) => `${i ? '<span class="ln"></span>' : ''}<div class="s ${i ? '' : 'on'}"><i>${i + 1}</i><b>${esc(t(a))}</b><small>${esc(t(b))}</small></div>`).join('')}</div>`;
  let when = '';
  if (ready()) {
    const iso = nextSlotIso(), nx = iso ? new Date(iso) : null;
    if (nx) {
      const st = new Date(nx.getFullYear(), nx.getMonth(), nx.getDate()); st.setDate(st.getDate() - ((st.getDay() + 6) % 7));
      const taken = new Set(posts.map(p => new Date(p.time).getTime()));
      const free = S.slotTimes(slots(), new Date(), 3).filter(x => !taken.has(x.getTime()));
      const days = [...Array(7)].map((_, i) => {
        const d = new Date(st.getFullYear(), st.getMonth(), st.getDate() + i);
        const ps = posts.filter(p => p.time && sameDay(postDay(p), d));
        const isNext = sameDay(d, nx), fr = free.some(x => sameDay(x, d));
        return `<div class="pd ${isNext ? 'nx' : ''}"><span>${esc(t('dShort')[d.getDay()])}</span><b>${d.getDate()}</b><span class="dots">${ps.slice(0, 2).map(p => `<i class="dot ${isDone(p) ? 'ok' : isFailed(p) ? 'bad' : 'wait'}"></i>`).join('')}${isNext ? '<i class="dot me"></i>' : !ps.length && fr ? '<i class="dot free"></i>' : ''}</span></div>`;
      }).join('');
      when = `<div class="card pk-when"><span class="lbl2">${esc(t('pkWillGo'))}</span><b class="pk-t">${esc(fmtTime(iso))}</b><div class="pk-wk">${days}</div></div>`;
    }
  }
  const rec = posts.filter(isDone).sort((a, b) => new Date(postedAt(b)) - new Date(postedAt(a))).slice(0, 6);
  const recHtml = rec.length ? `<div class="lbl2">${esc(t('recentUp'))}</div><div class="pk-rec">${rec.map(p => `<button data-post="${esc(p.id)}" ${coverSm(p)}><small>${esc(p.title || pname(p))}</small></button>`).join('')}</div>` : '';
  return `${steps}${when}${recHtml}`;
}
function bindPickers() {
  const pick = id => { const f = $(id); f.value = ''; f.click(); };
  if ($('#bCam')) $('#bCam').onclick = () => pick('#fCam');
  if ($('#bLib')) $('#bLib').onclick = () => pick('#fLib');
  if ($('#bAdd')) $('#bAdd').onclick = () => pick('#fLib');
  ['#fCam', '#fLib'].forEach(id => { $(id).onchange = ev => addFiles(ev.target.files); });
}
function progHtml() {
  const p = P.prog;
  if (p) return `<div class="prog" id="prog"><div class="row" style="justify-content:space-between"><b>${esc(t('loading'))}</b><span>${p.done} / ${p.total}</span></div><div class="bar"><i style="width:${Math.round(100 * p.done / p.total)}%"></i></div><div class="hint ell">${esc(p.name)}</div></div>`;
  const q = P.busy.q; if (!q) return '';
  const pct = Math.round(100 * Math.min(1, q.done / q.total));
  const label = q.phase === 'prep' ? t('preparing') : '☁ ' + t('uploading');
  const hint = q.phase === 'prep' ? '' : q.done < q.photos ? t('upPhoto', q.done + 1, q.photos) : t('upQueue');
  return `<div class="prog" id="prog"><div class="row" style="justify-content:space-between"><b>${esc(label)}</b><span>${q.phase === 'prep' ? `${q.done} / ${q.total}` : `${Math.min(q.done, q.photos)} / ${q.photos}`}</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>${hint ? `<div class="hint">${esc(hint)}</div>` : ''}</div>`;
}
function updProg() { const el = $('#prog'); if (el) el.outerHTML = progHtml(); else if (P.prog || P.busy.q) render(); }

/* ↻ 90°: the photo itself is turned (working copy + the kept one); the original file is turned the same way when posted */
function rotCanvas(src, w, h, deg) {
  const q = ((deg % 360) + 360) % 360, side = q === 90 || q === 270;
  const c = canvasOf(side ? h : w, side ? w : h), x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.translate(c.width / 2, c.height / 2); x.rotate(q * Math.PI / 180); x.drawImage(src, -w / 2, -h / 2, w, h);
  return c;
}
let rotBusy = false;
async function rotate90(ph) {
  if (rotBusy || !P.d) return; rotBusy = true;
  try {
    const before = { img: ph.img, crop: ph.crop, rot: ph.rot || 0 };
    const c = rotCanvas(ph.img, ph.w, ph.h, 90);
    setImages(ph, c); ph.rot = ((ph.rot || 0) + 90) % 360;
    ph.crop = I.clampCrop(ph.w, ph.h, { ...I.defaultCrop(P.d.aspect), aspect: P.d.aspect, angle: 0 });
    render();
    await DB.put('ph:' + ph.id, await toBlob(c, 0.92)); saveDraft();
    toast(t('rotated'), { undo: async () => { setImages(ph, before.img); ph.rot = before.rot; ph.crop = before.crop; render(); await DB.put('ph:' + ph.id, await toBlob(before.img, 0.92)); saveDraft(); } });
  } finally { rotBusy = false; }
}
/* crop frame: darker outside, thirds (fine grid while turning) */
function overlay(cv, m, fine) {
  const x = cv.getContext('2d'), W2 = cv.width, H2 = cv.height;
  const fx = W2 * m / (1 + 2 * m), fy = H2 * m / (1 + 2 * m), fw = W2 - 2 * fx, fh = H2 - 2 * fy;
  x.save();
  x.fillStyle = 'rgba(0,0,0,.5)';
  x.fillRect(0, 0, W2, fy); x.fillRect(0, fy + fh, W2, H2 - fy - fh); x.fillRect(0, fy, fx, fh); x.fillRect(fx + fw, fy, W2 - fx - fw, fh);
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = Math.max(2, W2 / 300); x.strokeRect(fx, fy, fw, fh);
  const n = fine ? 8 : 3;
  x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 1;
  for (let i = 1; i < n; i++) {
    x.beginPath(); x.moveTo(fx + fw * i / n, fy); x.lineTo(fx + fw * i / n, fy + fh); x.stroke();
    x.beginPath(); x.moveTo(fx, fy + fh * i / n); x.lineTo(fx + fw, fy + fh * i / n); x.stroke();
  }
  x.restore();
}

function localInput(iso) { const d = new Date(iso || Date.now()); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; }
function editTitle() {
  const d = P.d;
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('titleEdit'))}</div>
    <input type="text" id="eClient" placeholder="${esc(t('clientPh'))}" value="${esc(d.client)}" style="text-transform:uppercase;color:var(--gold);font-weight:700">
    <input type="text" id="eTitle" placeholder="${esc(t('titlePh'))}" value="${esc(d.title)}">
    <div class="row"><button class="big" data-close>${esc(t('cancel'))}</button><button class="big primary" id="eOk">${esc(t('ok'))}</button></div>`, () => {
    $('#eOk').onclick = () => { d.client = $('#eClient').value.trim(); d.title = $('#eTitle').value.trim(); d.titleManual = !!d.title; saveDraft(); closeSheet(); render(); };
  });
}
/* how it looks on Instagram (phone) */
function preview() {
  const d = P.d; let i = 0;
  const text = postText(d);
  const fc = TX.feedCut(text, 125), cut = fc.cut;   // like the real feed: the first line (the headline), then "… more"
  const fmt = s => esc(s).replace(/(#[\p{L}\p{N}_]+)/gu, '<span class="tg">$1</span>');
  openSheet(`<button class="grab" data-close></button>
    <div class="ig"><div class="hd"><span class="av"></span>cyprus_graphics_prints</div>
      <div class="car"><canvas id="pvc"></canvas><button class="vw-open" id="pvBig" aria-label="zoom">⤢</button></div>
      <div class="dots">${d.photos.slice(0, 10).map((_, k) => `<i class="${k === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tx" id="pvt"><b>cyprus_graphics_prints</b> ${cut ? fmt(fc.short) + '<span class="more"> … ' + (lang() === 'en' ? 'more' : 'περισσότερα') + '</span>' : fmt(text)}</div></div>
    <button class="big" data-close>${esc(t('close'))}</button>`, () => {
    const cv = $('#pvc'), w = $('.ig').clientWidth, dpr = Math.min(2, window.devicePixelRatio || 1);
    const show = () => { cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr / I.aspectRatio(d.aspect)); drawTo(cv, d.photos[i], true); document.querySelectorAll('.dots i').forEach((x, k) => x.classList.toggle('on', k === i)); };
    show();
    cv.onclick = ev => { const r = cv.getBoundingClientRect(); i = clamp(i + (ev.clientX - r.left > r.width / 2 ? 1 : -1), 0, Math.min(10, d.photos.length) - 1); show(); };
    // two fingers on the photo (or ⤢) = full screen with zoom
    const big = () => viewPhotos(d.photos.slice(0, 10).map(ph => thumbUrl(ph, 1080)), i);
    cv.addEventListener('touchstart', ev => { if (ev.touches.length >= 2) { ev.preventDefault(); big(); } }, { passive: false });
    $('#pvBig').onclick = big;
    if ($('.more')) $('.more').onclick = () => { $('#pvt').innerHTML = `<b>cyprus_graphics_prints</b> ${fmt(text)}`; };
  });
}

/* ---------- posted ---------- */
/* "Posted": every post that went up, by month, with search (a view of the calendar) */
function drawPosted(box) {
  const all = (P.queue.posts || []).filter(isDone).sort((a, b) => new Date(postedAt(b)) - new Date(postedAt(a)));
  box.innerHTML = `${all.length ? `<div class="row"><input type="text" class="search" id="pSearch" placeholder="${esc(t('searchPh'))}" value="${esc(P.search)}"><span class="pill n">${esc(t('postsN', all.length))}</span></div>` : ''}<div id="pgrid"></div>`;
  const norm = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ms = mstate();
  const draw = () => {
    const q = norm(P.search).trim();
    const list = q ? all.filter(p => norm([p.title, p.client, p.text, p.textEl, p.hashtags, p.caption].join(' ')).includes(q)) : all;
    const months = [];
    list.forEach(p => { const dt = new Date(postedAt(p)), key = dt.getFullYear() * 12 + dt.getMonth(); let m = months.find(x => x.key === key); if (!m) months.push(m = { key, name: dt.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }), items: [] }); m.items.push(p); });
    $('#pgrid').innerHTML = !all.length ? `<div class="empty-msg">${esc(t('noPosted'))}</div>` : !list.length ? `<div class="empty-msg">${esc(t('noMatch'))}</div>`
      : months.map(m => `<div class="mon">${esc(m.name)}</div><div class="pg" style="margin-top:8px">${m.items.map(p => { const dn = CM.isDown(P.results, p, ms[p.id]); return `<button class="pc ${dn ? 'down' : ''}" data-post="${esc(p.id)}"><div class="im" ${coverSm(p)}>${p.kind === 'reel' ? '<span class="n">▶ Reel</span>' : (p.images || []).length > 1 ? `<span class="n">⧉ ${p.images.length}</span>` : ''}${p.private ? '<span class="lk">🔒</span>' : ''}</div>
        <div class="in">${gcl(p)}<b>${esc(pname(p))}</b>${dn ? `<span class="hint">${esc(t('downMark', fmtTime(ms[p.id].downAt)))}</span>` : `<span class="when">${esc(fmtTime(postedAt(p)))} ✓${ms[p.id] && (ms[p.id].ig === 'pending' || ms[p.id].fb === 'pending') ? ' · ' + esc(t('downPending')) : ''}</span>`}</div></button>`; }).join('')}</div>`).join('');
    document.querySelectorAll('.pc[data-post]').forEach(b => b.onclick = () => openPost(all.find(p => p.id === b.dataset.post)));
  };
  draw();
  if ($('#pSearch')) $('#pSearch').oninput = ev => { P.search = ev.target.value; draw(); };
}

/* ---------- settings ---------- */
/* ================= music for Reels: the app's songs and my MP3s from the computer (kept on the phone) ================= */
const MLIB = [1, 2, 3, 4].map(n => ({ id: 'lib:xaroumeno-' + n, kind: 'happy', n, file: `music/xaroumeno-${n}.mp3`, d: 'trh' + n }))
  .concat([1, 2, 3, 4].map(n => ({ id: 'lib:epaggelmatiko-' + n, kind: 'pro', n, file: `music/epaggelmatiko-${n}.mp3`, d: 'trp' + n })));
const mpKey = id => 'mp3:' + id;
const mpHave = () => { try { return new Set(JSON.parse(localStorage.getItem('sp.mp3s')) || []); } catch { return new Set(); } };
const mpSave = set => { try { localStorage.setItem('sp.mp3s', JSON.stringify([...set])); } catch { /* */ } };
/* MP3s added on the computer (music.json in the private repo) come down by themselves; removed ones go. */
async function syncMusic() {
  if (P.mBusy || !ready()) return;
  P.mBusy = true; P.mFail = P.mFail || {};
  try {
    const have = mpHave(), want = new Set((P.music || []).map(x => x.id));
    for (const id of [...have]) if (!want.has(id)) { await DB.del(mpKey(id)); have.delete(id); }
    mpSave(have);
    for (const m of P.music || []) {
      if (have.has(m.id)) continue;
      delete P.mFail[m.id];
      try {
        const r = await fetch(`https://api.github.com/repos/${qRepo()}/contents/${m.path}`, { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw+json', Authorization: 'Bearer ' + P.cfg.token, 'X-GitHub-Api-Version': '2022-11-28' } });
        if (!r.ok) throw new Error('GitHub ' + r.status);
        await DB.put(mpKey(m.id), await r.blob()); have.add(m.id); mpSave(have);
      } catch (e) { P.mFail[m.id] = e.message; }
      drawMusic();
    }
  } finally { P.mBusy = false; drawMusic(); }
}
function drawMusic() {
  const box = $('#mus'); if (!box) return;
  const tab = P.mTab || 'mine', have = mpHave();
  const rows = tab === 'mine'
    ? (P.music || []).map(m => ({ id: m.id, name: m.name, sub: m.src || 'MP3', ok: have.has(m.id), st: have.has(m.id) ? `${CLOUD_OK} ${esc(t('mOnPhone'))}` : esc(P.mFail && P.mFail[m.id] ? t('mDlFail') : t('mDl')) }))
    : MLIB.filter(x => x.kind === tab).map(x => ({ id: x.id, name: TX.t(lang(), x.kind === 'happy' ? 'mHappyN' : 'mProN', x.n), sub: TX.t(lang(), x.d), lib: true }));
  box.innerHTML = `<div class="seg2">${[['happy', t('mHappy')], ['pro', t('mPro')], ['mine', t('mMine', (P.music || []).length)]].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-mtab="${k}">${esc(l)}</button>`).join('')}</div>
    ${rows.map(r => r.lib ? `<div class="mr"><button class="pl" data-mplay="${esc(r.id)}">${playIco(P.mPlaying === r.id)}</button><span class="tx"><b>${esc(r.name)}</b><small>${esc(r.sub)}</small></span></div>`
      : `<div class="mr mine" data-mid="${esc(r.id)}"><button class="mdel" data-mdel="${esc(r.id)}" aria-label="${esc(t('mDel'))}">${ico('trash')}<small>${esc(t('mDelShort'))}</small></button><div class="mi"><button class="pl" data-mplay="${esc(r.id)}" ${!r.ok ? 'disabled' : ''}>${playIco(P.mPlaying === r.id)}</button><span class="tx"><b>${esc(r.name)}</b><small>${esc(r.sub)}</small></span><span class="st ${r.ok ? '' : 'wait'}">${r.st}</span></div></div>`).join('')
      || (tab === 'mine' ? `<div class="hint">${esc(t('mNoMine'))}</div>` : '')}
    <div class="hint">${esc(tab === 'mine' && (P.music || []).length ? t('mHowTo') : '')} ${esc(t('mHint'))}</div>`;
  box.querySelectorAll('[data-mtab]').forEach(b => b.onclick = () => { P.mTab = b.dataset.mtab; stopMusic(); drawMusic(); });
  box.querySelectorAll('[data-mplay]').forEach(b => b.onclick = () => playMusic(b.dataset.mplay));
  box.querySelectorAll('[data-mdel]').forEach(b => b.onclick = () => deleteMusic(b.dataset.mdel));
  touchMusic(box);
  paintPlay(); prepMusic();
}
/* My MP3s: swipe a song left = the red 🗑 Διαγραφή shows; hold it ½ second and drag up / down = new order (also on the computer). */
function touchMusic(box) {
  const rows = () => [...box.querySelectorAll('.mr.mine')];
  const closeAll = except => rows().forEach(r => { if (r !== except) { r.classList.remove('open'); r.querySelector('.mi').style.transform = ''; } });
  rows().forEach(row => {
    const mi = row.querySelector('.mi');
    let st = null;
    row.addEventListener('touchstart', ev => {
      if (ev.touches.length !== 1 || ev.target.closest('.mdel')) return;
      const tc = ev.touches[0];
      st = { x: tc.clientX, y: tc.clientY, mode: '', base: row.classList.contains('open') ? -84 : 0 };
      st.timer = setTimeout(() => { if (!st || st.mode) return; st.mode = 'drag'; closeAll(); row.classList.add('lift'); if (navigator.vibrate) navigator.vibrate(15); }, 450);
    }, { passive: true });
    row.addEventListener('touchmove', ev => {
      if (!st) return;
      const tc = ev.touches[0], dx = tc.clientX - st.x, dy = tc.clientY - st.y;
      if (st.mode === 'drag') {
        ev.preventDefault();
        row.style.transform = `translateY(${dy}px)`;
        const el = document.elementFromPoint(tc.clientX, tc.clientY), over = el && el.closest && el.closest('.mr.mine');
        rows().forEach(r => r.classList.toggle('drop', r === over && r !== row));
        st.over = over && over !== row ? over : null;
        return;
      }
      if (!st.mode && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) { clearTimeout(st.timer); st.mode = Math.abs(dx) > Math.abs(dy) ? 'swipe' : 'scroll'; if (st.mode === 'swipe') closeAll(row); }
      if (st.mode === 'swipe') { mi.style.transition = 'none'; mi.style.transform = `translateX(${Math.max(-110, Math.min(0, st.base + dx))}px)`; }
    }, { passive: false });
    const end = ev => {
      if (!st) return;
      clearTimeout(st.timer);
      const tc = ev.changedTouches && ev.changedTouches[0], dx = tc ? tc.clientX - st.x : 0;
      if (st.mode === 'drag') {
        row.classList.remove('lift'); row.style.transform = ''; rows().forEach(r => r.classList.remove('drop'));
        if (st.over) { const ids = rows().map(r => r.dataset.mid), from = ids.indexOf(row.dataset.mid), to = ids.indexOf(st.over.dataset.mid); ids.splice(to, 0, ids.splice(from, 1)[0]); reorderMusic(ids); }
      } else if (st.mode === 'swipe') {
        mi.style.transition = ''; const open = st.base + dx < -40;
        row.classList.toggle('open', open); mi.style.transform = open ? 'translateX(-84px)' : '';
      } else if (!st.mode && row.classList.contains('open') && !ev.target.closest('[data-mplay]')) { row.classList.remove('open'); mi.style.transform = ''; }
      st = null;
    };
    row.addEventListener('touchend', end); row.addEventListener('touchcancel', end);
  });
}
/* New order of my MP3s: in music.json at once (the computer takes it at its next upload), with Undo */
async function reorderMusic(ids) {
  const before = (P.music || []).map(x => x.id);
  if (before.join() === ids.join()) return;
  const apply = async order => {
    P.music = order.map(id => P.music.find(x => x.id === id)).filter(Boolean).concat(P.music.filter(x => !order.includes(x.id))); drawMusic();
    await updateMusic(m => { const list = m.list || []; return { list: order.map(id => list.find(x => x.id === id)).filter(Boolean).concat(list.filter(x => !order.includes(x.id))), removed: m.removed, order, orderAt: new Date().toISOString() }; });
  };
  try { await apply(ids); toast(t('mOrderDone'), { undo: () => apply(before).catch(() => toast(t('mDelFail'), { bad: true })) }); }
  catch (e) { toast(t('mDelFail'), { bad: true }); }
}
/* music.json: read, change with fn ({list, removed}), write; again if the computer wrote at the same moment */
async function updateMusic(fn) {
  for (let i = 0; ; i++) {
    const old = await getFile(qRepo(), 'music.json');
    let m = { list: [] };
    try { const s2 = await readText(qRepo(), 'music.json', old); if (s2) m = JSON.parse(s2); } catch { /* broken: start again */ }
    const next = fn(m); if (!next) return m;
    const out = { list: next.list };
    if (next.removed && next.removed.length) out.removed = next.removed;
    if (next.order) { out.order = next.order; out.orderAt = next.orderAt; } else if (m.order && !next.dropOrder) { out.order = m.order; out.orderAt = m.orderAt; }   // a new order not yet taken by the computer stays
    const text = JSON.stringify(out, null, 2);
    try {
      await gh(`/repos/${qRepo()}/contents/music.json`, { method: 'PUT', body: JSON.stringify({ message: 'SocialPost music (phone)', content: b64e(text), sha: old?.sha }) });
      P.music = next.list; cacheCloud(); return next;
    } catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
/* My MP3 deleted on the phone: out of the list at once; the computer takes it out of the app and deletes the file at its next upload.
   Undo puts it back, as long as the computer has not taken it out yet. */
async function deleteMusic(id) {
  const it = (P.music || []).find(x => x.id === id); if (!it) return;
  if (P.mPlaying === id) stopMusic();
  const before = P.music;
  P.music = P.music.filter(x => x.id !== id); drawMusic();
  try {
    await updateMusic(m => ({ list: (m.list || []).filter(x => x.id !== id), removed: (m.removed || []).filter(r => r.id !== id).concat({ ...((m.list || []).find(x => x.id === id) || it), by: 'phone', at: new Date().toISOString() }) }));
  } catch (e) { P.music = before; drawMusic(); toast(t('mDelFail'), { bad: true }); return; }
  syncMusic();
  toast(t('mDeleted', it.name), { undo: async () => {
    try {
      let late = false;
      await updateMusic(m => {
        const r = (m.removed || []).find(x => x.id === id);
        if (!r || r.taken) { late = true; return null; }
        const { by, at, ...back } = r;
        return { list: (m.list || []).filter(x => x.id !== id).concat(back), removed: (m.removed || []).filter(x => x.id !== id) };
      });
      if (late) toast(t('mUndoLate'), { bad: true });
      drawMusic(); syncMusic();
    } catch (e) { toast(t('mDelFail'), { bad: true }); }
  } });
}
function stopMusic() { if (P.mAudio) P.mAudio.pause(); P.mAudio = null; P.mPlaying = null; }
/* ▶ / ❚❚ change only the buttons: the list stays where it is */
/* iPhone plays sound only when play() runs straight from the tap, so my MP3s are made ready (from the phone's storage) before the tap */
async function prepMusic() {
  P.mUrls = P.mUrls || {};
  const have = mpHave();
  // a fresh copy in memory: a link straight to the stored file does not play everywhere (Safari, some Chrome)
  for (const id of have) if (!P.mUrls[id]) {
    const b = await DB.get(mpKey(id)).catch(() => null);
    if (b && !P.mUrls[id]) { const copy = new Blob([await b.arrayBuffer()], { type: 'audio/mpeg' }); if (!P.mUrls[id]) P.mUrls[id] = URL.createObjectURL(copy); }
  }
  for (const id of Object.keys(P.mUrls)) if (!have.has(id)) { URL.revokeObjectURL(P.mUrls[id]); delete P.mUrls[id]; }
  document.querySelectorAll('[data-mplay]').forEach(b => { if (!MLIB.find(x => x.id === b.dataset.mplay)) b.disabled = !P.mUrls[b.dataset.mplay]; });
}
function playMusic(id) {
  const again = P.mPlaying === id;
  stopMusic();
  if (!again) {
    const lib = MLIB.find(x => x.id === id);
    const url = lib ? lib.file : (P.mUrls || {})[id];
    if (!url) { paintPlay(); return; }
    P.mAudio = new Audio(url); P.mPlaying = id;
    P.mAudio.onended = () => { P.mPlaying = null; paintPlay(); };
    P.mAudio.play().catch(() => { P.mPlaying = null; paintPlay(); });
  }
  paintPlay();
}
const playIco = on => `${ico(on ? 'pause' : 'play')}<span class="sr">${on ? '❚❚' : '▶'}</span>`;
function paintPlay() { document.querySelectorAll('[data-mplay]').forEach(b => { const on = P.mPlaying === b.dataset.mplay; if (b.querySelector('.sr')?.textContent !== (on ? '❚❚' : '▶')) b.innerHTML = playIco(on); b.classList.toggle('on', on); }); }

/* Settings: a list of categories; each opens its own page (‹ Settings, the edge swipe or Android's back = back).
   On top what changes often (music, schedule, language); under it the one-time connection (GitHub, Gemini, check), ✓ when ready. */
function renderSettings() {
  const pg = P.setPage || '', c = P.cfg;
  const head = k => { setTop(`<button class="link" id="setBk">‹ ${esc(t('setBack'))}</button><span class="sp"></span>`); return `<div class="ttl setttl">${esc(t(k))}</div>`; };
  const bindBk = () => { if ($('#setBk')) $('#setBk').onclick = () => { P.setPage = ''; render(); }; queueMicrotask(() => { if ($('#setBk2')) $('#setBk2').onclick = () => { P.setPage = ''; render(); }; }); };
  const main = $('#main');
  const store = () => {
    if ($('#sOwner')) { c.owner = $('#sOwner').value.trim(); c.queueRepo = $('#sQ').value.trim() || 'socialpost-queue'; c.imagesRepo = $('#sI').value.trim() || 'socialpost-images'; }
    if ($('#sToken') && $('#sToken').value.trim()) c.token = $('#sToken').value.trim();
    if ($('#sGem') && $('#sGem').value.trim()) c.geminiKey = $('#sGem').value.trim();
    saveCfg();
  };
  if (pg === 'music') {
    main.innerHTML = `<div class="set">${head('setMusic')}<div class="card mus" id="mus"></div></div>`; bindBk();
    drawMusic(); syncMusic(); return;
  }
  if (pg === 'lang') {
    main.innerHTML = `<div class="set">${head('setLang')}<div class="card setlist">${[['el', 'Ελληνικά'], ['en', 'English']].map(([k, l]) => `<button class="srow" data-lang="${k}"><span class="x">${l}</span>${lang() === k ? '<span class="ok">✓</span>' : ''}</button>`).join('')}</div></div>`; bindBk();
    document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { c.lang = b.dataset.lang; saveCfg(); render(); });
    return;
  }
  if (pg === 'gh') {
    main.innerHTML = `<div class="set">${head('setGh')}
      <label class="lbl">${esc(t('ghUser'))}</label><input type="text" id="sOwner" value="${esc(c.owner)}" autocapitalize="off" autocorrect="off" spellcheck="false">
      <label class="lbl">${esc(t('ghToken'))}</label><input type="password" id="sToken" placeholder="${c.token ? esc(t('saved')) : 'github_pat_…'}" autocomplete="off">
      <div class="hint">${esc(t('ghTokenHint'))}</div>
      <label class="lbl">${esc(t('qRepo'))}</label><input type="text" id="sQ" value="${esc(c.queueRepo)}" autocapitalize="off" autocorrect="off" spellcheck="false">
      <label class="lbl">${esc(t('iRepo'))}</label><input type="text" id="sI" value="${esc(c.imagesRepo)}" autocapitalize="off" autocorrect="off" spellcheck="false">
      <div class="hint">${esc(t('keysHere'))}</div>
      <button class="big danger" id="sForget">${esc(t('forget'))}</button></div>`; bindBk();
    setAct(`<button class="big" id="setBk2">${esc(t('backShort'))}</button><button class="big primary" id="sSave">${esc(t('saveBtn'))}</button>`);
    $('#sSave').onclick = () => { store(); toast(t('savedOk')); P.setPage = ''; render(); loadCloud(true); };
    $('#sForget').onclick = () => { c.token = ''; c.geminiKey = ''; saveCfg(); P.setPage = ''; render(); };
    return;
  }
  if (pg === 'gem') {
    main.innerHTML = `<div class="set">${head('setGem')}
      <label class="lbl">${esc(t('gemKey'))}</label><input type="password" id="sGem" placeholder="${c.geminiKey ? esc(t('saved')) : 'AIza…'}" autocomplete="off">
      <div class="hint">${esc(t('keysHere'))}</div>
      <button class="big" id="sRules" style="margin-top:14px">${esc(t('setRules'))} · ${(P.rules || []).length}</button></div>`; bindBk();
    setAct(`<button class="big" id="setBk2">${esc(t('backShort'))}</button><button class="big primary" id="sSave">${esc(t('saveBtn'))}</button>`);
    $('#sRules').onclick = openRules;
    $('#sSave').onclick = () => { store(); toast(t('savedOk')); P.setPage = ''; render(); };
    return;
  }
  if (pg === 'chk') {
    main.innerHTML = `<div class="set">${head('setChk')}<div id="sOut" class="field" ${P.checkOut ? '' : 'hidden'}>${P.checkOut || ''}</div>
      </div>`; bindBk();
    setAct(`<button class="big" id="setBk2">${esc(t('backShort'))}</button><button class="big primary" id="sCheck">${esc(t('checkAgain'))}</button>`);
    $('#sCheck').onclick = async () => {
      const out = $('#sOut'); out.hidden = false; out.innerHTML = '…'; P.checkOut = '';
      const line = (k, ok, msg) => `<div>${ok ? '<span class="status-ok">✓</span>' : '<span class="hint bad">✗</span>'} ${esc(t(k))}${msg ? ' – ' + esc(msg) : ''}</div>`;
      const rows = [];
      try { await gh(`/repos/${qRepo()}`); rows.push(line('chkQueue', true)); } catch (e) { rows.push(line('chkQueue', false, e.message)); }
      try { await gh(`/repos/${iRepo()}`); rows.push(line('chkImages', true)); } catch (e) { rows.push(line('chkImages', false, e.message)); }
      try { const sh = await getJson(qRepo(), 'shared.json', null); rows.push(line('chkShared', !!sh, sh ? '' : t('noShared'))); if (sh) P.shared = sh; } catch (e) { rows.push(line('chkShared', false, e.message)); }
      if (c.geminiKey) {
        try {
          const r = await fetch(`${GEM}/models?pageSize=1&key=${encodeURIComponent(c.geminiKey)}`); const j = await r.json().catch(() => ({}));
          if (!r.ok) throw new Error(j.error?.message || ('Gemini ' + r.status));
          rows.push(line('chkGem', true, P.shared?.settings?.model || ''));
        } catch (e) { rows.push(line('chkGem', false, e.message)); }
      }
      else rows.push(line('chkGem', false, t('noKey')));
      P.checkOut = rows.join('');
      await loadCloud(false);   // draws the screen again, with the results
    };
    if (!P.checkOut) $('#sCheck').click();
    return;
  }
  // the list
  P.setPage = '';
  setTop(`<span class="ttl">${esc(t('setTitle'))}</span>`);
  const row = (k, ic, label, val, ok) => `<button class="srow" data-set="${k}"><span class="ic">${ico(ic)}</span><span class="x">${esc(label)}</span>${val ? `<span class="v">${esc(val)}</span>` : ''}${ok ? '<span class="ok">✓</span>' : ''}<span class="go">${ico('chevron')}</span></button>`;
  main.innerHTML = `<div class="set">
    ${ready() ? `<div class="card setlist">${row('music', 'music', t('setMusic'), String((P.music || []).length + MLIB.length))}${row('sched', 'calendar', t('setSched'), schedText())}${row('lang', 'world', t('setLang'), lang() === 'en' ? 'English' : 'Ελληνικά')}</div>`
      : `<div class="hint">${esc(t('setNeed'))}</div><div class="card setlist">${row('lang', 'world', t('setLang'), lang() === 'en' ? 'English' : 'Ελληνικά')}</div>`}
    <div class="setcap">${esc(t('setConn'))}</div>
    <div class="card setlist">${row('gh', 'github', t('setGh'), '', !!(c.owner && c.token))}${row('gem', 'sparkles', t('setGem'), '', !!c.geminiKey)}${ready() ? row('chk', 'plug', t('setChk')) : ''}</div>
    <div class="hint" style="text-align:center">${esc(t('install'))}</div>
    <div class="hint buildno" style="text-align:center">SocialPost phone 1.0.0 · build ${BUILD.n} · ${esc(new Date(BUILD.at).toLocaleString(locale(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }))}</div></div>`;
  main.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
    if (b.dataset.set === 'sched') { openSchedule(); return; }
    P.setPage = b.dataset.set; if (P.setPage === 'chk') P.checkOut = ''; render(); main.scrollTop = 0;
  });
}

/* ================= sheet and messages ================= */
function openSheet(html, bind) {
  const w = $('#sheet'); w.hidden = false;
  w.innerHTML = `<div class="sheet" id="sheetIn">${html}</div>`;
  w.onclick = ev => { if (ev.target === w) closeSheet(); };
  w.querySelectorAll('[data-close]').forEach(b => b.onclick = closeSheet);
  if (bind) bind();
  armBack();
}
function closeSheet() { const w = $('#sheet'); w.hidden = true; w.innerHTML = ''; }
let toastTimer = null;
/* a message sits above the thumb bar (or the tabs) — never on top of their buttons; again after every screen change */
function placeToast() {
  const el = $('#toast'); if (!el || el.hidden) return;
  const low = [$('#act'), $('#tabs')].find(x => x && !x.hidden && x.getBoundingClientRect().height);
  el.style.bottom = low ? `${Math.round(innerHeight - low.getBoundingClientRect().top + 10)}px` : '';
}
function toast(msg, o = {}) {
  const el = $('#toast'); el.hidden = false; el.className = 'toast' + (o.bad ? ' bad' : o.ok ? ' ok' : '');
  placeToast();
  el.innerHTML = `<span style="flex:1">${esc(msg)}</span>${o.undo ? `<button id="tUndo">${esc(t('undo'))}</button>` : ''}`;
  if (o.undo) $('#tUndo').onclick = () => { el.hidden = true; o.undo(); };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, o.ms || (o.undo ? 7000 : 3500));
}

/* ================= touch navigation (Android + iPhone) =================
   - swipe left / right on a main screen = next / previous tab
   - swipe in from the left edge = back (also Android's back button / gesture)
   - photos open full screen: pinch = zoom, drag = move, double tap = zoom in/out, swipe = next photo, swipe down = close */
const TAB_ORDER = ['queue', 'new', 'settings'];
const viewerOpen = () => !$('#viewer').hidden;
const sheetOpen = () => !$('#sheet').hidden;
// the very start: this week of the calendar, no day picked, nothing open (Back from here leaves the app)
const atRoot = () => P.tab === 'queue' && (P.qList || 'wait') === 'wait' && !P.qOff && !P.qDay && !sheetOpen() && !viewerOpen();
/* One step back; false when already at the start (the queue). */
function goBack() {
  if (viewerOpen()) { closeViewer(); return true; }
  if (sheetOpen()) { closeSheet(); return true; }
  if (P.tab === 'new' && P.d) saveDraft();   // back from the new post = the calendar; the post waits under «Συνέχισε»
  if (P.tab === 'settings' && P.setPage) { P.setPage = ''; render(); return true; }
  // the calendar: a picked day → all days; another week / month → this one; Month or Posted → Week
  if (P.tab === 'queue' && P.qDay) { P.qDay = null; render(); return true; }
  if (P.tab === 'queue' && P.qOff) { P.qOff = 0; render(); return true; }
  if (P.tab === 'queue' && (P.qList || 'wait') !== 'wait') { P.qList = 'wait'; render(); $('#main').scrollTop = 0; return true; }
  if (P.tab !== 'queue') { P.tab = 'queue'; P.qList = 'wait'; P.qOff = 0; P.qDay = null; P.setPage = ''; P.checkOut = ''; render(); $('#main').scrollTop = 0; return true; }
  return false;
}
let histArmed = false;
/* Android: its Back button / gesture needs a step in the browser's history. iPhone: no history steps at all — its own
   swipe-back would show an old picture of an earlier screen for a moment (the start screen, then Settings); the app's
   own swipe in from the left edge does the back there, one clean step. */
const BUILD = { n: 21, at: '2026-12-11T07:30' };   // shown at the bottom of Settings: raise with every phone update (sw.js cache = v<n>)
let IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function armBack() { if (!IOS && !atRoot() && !histArmed) { try { history.pushState({ sp: 1 }, ''); histArmed = true; } catch { /* not allowed */ } } }
/* One swipe in from the edge = ONE step back. The iPhone may also go back by itself with the same swipe, before or after
   the app's own back: whichever comes second within 0.9 s is the same swipe and is ignored. */
let lastBack = 0, lastPop = 0;
window.addEventListener('popstate', () => { histArmed = false; if (Date.now() - lastBack < 900) { armBack(); return; } lastPop = Date.now(); if (goBack()) armBack(); });
function swipeTab(dir) {
  const i = TAB_ORDER.indexOf(P.tab), n = TAB_ORDER[i + dir];
  if (!n) return false;
  P.tab = n; P.edit = null; P.checkOut = ''; P.setPage = '';
  render();
  const m = $('#main'); m.scrollTop = 0;
  m.classList.remove('in-l', 'in-r'); void m.offsetWidth; m.classList.add(dir > 0 ? 'in-r' : 'in-l');
  return true;
}
/* Main screens only: not while editing a photo or writing the text, not on sliders, fields or strips that scroll sideways. */
const noSwipe = el => !!(el && el.closest && el.closest('input, textarea, select, canvas, .stripv, .strip, .seg, .cal, .mr, #bigPhoto, .bigph, [data-noswipe], .sheet-wrap, #viewer'));
const swipeScreen = () => !(P.tab === 'new' && P.d?.photos?.length) && !(P.tab === 'settings' && P.setPage);
(function touchNav() {
  let s = null;
  document.addEventListener('touchstart', ev => {
    if (ev.touches.length !== 1) { s = null; return; }
    const tc = ev.touches[0];
    const edge = tc.clientX < 28 && !(P.tab === 'new' && ev.target.closest && ev.target.closest('#stage'));
    s = { x: tc.clientX, y: tc.clientY, t: Date.now(), edge, tab: !edge && swipeScreen() && !noSwipe(ev.target) && !viewerOpen() && !sheetOpen(),
      cal: !edge && P.tab === 'queue' && !!(ev.target.closest && ev.target.closest('.cal')) && !viewerOpen() && !sheetOpen() };
  }, { passive: true });
  document.addEventListener('touchmove', ev => {
    if (!s || ev.touches.length !== 1) return;
    const dx = ev.touches[0].clientX - s.x, dy = ev.touches[0].clientY - s.y;
    if (s.tab && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const m = $('#main'); m.style.transition = 'none'; m.style.transform = `translateX(${dx * 0.35}px)`; m.style.opacity = String(1 - Math.min(0.35, Math.abs(dx) / 900));
    }
  }, { passive: true });
  document.addEventListener('touchend', ev => {
    if (!s) return;
    const tc = ev.changedTouches[0], dx = tc.clientX - s.x, dy = tc.clientY - s.y, fast = Date.now() - s.t < 700;
    const m = $('#main'); m.style.transition = ''; m.style.transform = ''; m.style.opacity = '';
    const horiz = Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && fast;
    if (s.edge && horiz && dx > 0) { if (Date.now() - lastPop > 900) { lastBack = Date.now(); goBack(); armBack(); } }
    else if (s.tab && horiz) swipeTab(dx < 0 ? 1 : -1);
    else if (s.cal && horiz) { P.qOff = (P.qOff || 0) + (dx < 0 ? 1 : -1); render(); }
    s = null;
  }, { passive: true });
  document.addEventListener('touchcancel', () => { s = null; const m = $('#main'); m.style.transform = ''; m.style.opacity = ''; }, { passive: true });
})();

/* ---------- full-screen photos with pinch zoom ---------- */
let vwDone = null;
function viewPhotos(urls, start, o = {}) {
  if (!urls || !urls.length) return;
  const v = $('#viewer'); v.hidden = false;
  let i = clamp(start || 0, 0, urls.length - 1), z = 1, tx = 0, ty = 0;
  v.innerHTML = `<div class="vw-top"><span id="vwN"></span>${o.before ? `<span class="ba" id="vwBa">${esc(t('baAfter'))}</span>` : ''}<span class="sp"></span><button class="vw-x" id="vwX" aria-label="${esc(t('close'))}">✕</button></div>
    <div class="vw-stage" id="vwS"><img id="vwI" alt="" draggable="false"></div>
    <div class="vw-dots">${urls.length > 1 ? urls.map((_, k) => `<i data-k="${k}"></i>`).join('') : ''}</div>`;
  const img = $('#vwI'), stage = $('#vwS');
  const apply = anim => { img.style.transition = anim ? 'transform .2s' : 'none'; img.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`; };
  const limit = () => { const r = stage.getBoundingClientRect(); const mx = (r.width * (z - 1)) / 2, my = (r.height * (z - 1)) / 2; tx = clamp(tx, -mx, mx); ty = clamp(ty, -my, my); };
  const show = () => {
    z = 1; tx = 0; ty = 0; apply(false); if (typeof urls[i] === 'function') urls[i] = urls[i](); img.src = urls[i];
    vwDone = o.onClose ? (k => () => o.onClose(k))(i) : null;
    $('#vwN').textContent = urls.length > 1 ? `${i + 1} / ${urls.length}` : '';
    v.querySelectorAll('.vw-dots i').forEach((d, k) => d.classList.toggle('on', k === i));
  };
  show();
  $('#vwX').onclick = closeViewer;
  let g = null, lastTap = 0, holdV = 0;
  const pts = ev => [...ev.touches].map(x => ({ x: x.clientX, y: x.clientY }));
  // hold = «ΠΡΙΝ» (the photo without the colours), let go = «ΜΕΤΑ»
  const ba = pre => { if (!o.before) return; if (pre && typeof o.before[i] === 'function') o.before[i] = o.before[i](); img.src = pre ? o.before[i] : urls[i]; const b = $('#vwBa'); if (b) { b.textContent = pre ? t('baBefore') : t('baAfter'); b.classList.toggle('pre', pre); } };
  stage.oncontextmenu = ev => ev.preventDefault();
  stage.ontouchstart = ev => {
    ev.preventDefault();
    clearTimeout(holdV);
    const p = pts(ev);
    if (p.length === 1 && o.before) holdV = setTimeout(() => { if (g && !g.pinch && !g.moved) { g.held = true; ba(true); } }, 350);
    if (p.length >= 2) {
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      g = { pinch: true, d, z0: z, tx0: tx, ty0: ty, cx: (p[0].x + p[1].x) / 2, cy: (p[0].y + p[1].y) / 2 };
    } else {
      g = { pinch: false, x: p[0].x, y: p[0].y, tx0: tx, ty0: ty, t: Date.now(), moved: false };
    }
  };
  stage.ontouchmove = ev => {
    ev.preventDefault(); if (!g) return;
    const p = pts(ev);
    if (g.pinch && p.length >= 2) {
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      z = clamp(g.z0 * d / g.d, 1, 5);
      const cx = (p[0].x + p[1].x) / 2, cy = (p[0].y + p[1].y) / 2;
      tx = g.tx0 + (cx - g.cx); ty = g.ty0 + (cy - g.cy); limit(); apply(false);
    } else if (!g.pinch && p.length === 1) {
      const dx = p[0].x - g.x, dy = p[0].y - g.y;
      if (Math.abs(dx) + Math.abs(dy) > 8) { g.moved = true; clearTimeout(holdV); }
      if (z > 1) { tx = g.tx0 + dx; ty = g.ty0 + dy; limit(); apply(false); }
      else { img.style.transition = 'none'; img.style.transform = Math.abs(dy) > Math.abs(dx) ? `translateY(${Math.max(0, dy)}px)` : `translateX(${dx}px)`; }
    }
  };
  stage.ontouchend = ev => {
    ev.preventDefault(); clearTimeout(holdV); if (!g) return;
    if (g.held) { ba(false); g = null; return; }
    if (g.pinch) { if (ev.touches.length === 0) { if (z < 1.05) { z = 1; tx = 0; ty = 0; } apply(true); g = null; } return; }
    const tc = ev.changedTouches[0], dx = tc.clientX - g.x, dy = tc.clientY - g.y;
    if (!g.moved) {
      if (Date.now() - lastTap < 300) { if (z > 1) { z = 1; tx = 0; ty = 0; } else { const r = stage.getBoundingClientRect(); z = 2.5; tx = (r.width / 2 - (tc.clientX - r.left)) * 1.5; ty = (r.height / 2 - (tc.clientY - r.top)) * 1.5; limit(); } apply(true); lastTap = 0; }
      else lastTap = Date.now();
    } else if (z === 1) {
      if (dy > 110 && Math.abs(dy) > Math.abs(dx)) { closeViewer(); g = null; return; }
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { const n = clamp(i + (dx < 0 ? 1 : -1), 0, urls.length - 1); if (n !== i) { i = n; show(); g = null; return; } }
      apply(true);
    }
    g = null;
  };
  armBack();
}
function closeViewer() { const v = $('#viewer'); v.hidden = true; v.innerHTML = ''; const f = vwDone; vwDone = null; if (f) f(); }

/* ================= start ================= */
(async function start() {
  await restoreDraft();
  render();
  loadCloud(false);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - P.loadedAt > 60000) loadCloud(false); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => null);
})();
