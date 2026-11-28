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
      igPost: 'Instagram', igProfile: 'Instagram προφίλ', fbPost: 'Facebook', all: 'Όλα', more: 'περισσότερα', seeMore: 'Δες περισσότερα',
      like: 'Μου αρέσει', comment: 'Σχόλιο', share: 'Κοινοποίηση', newBadge: 'ΝΕΟ', previewNote: 'Κοντινή απομίμηση, όχι το ίδιο το Instagram/Facebook.',
      greekLine: 'Ελληνική γραμμή', altText: 'Alt text (κρυφή περιγραφή για SEO)', keywords: 'Υπηρεσίες / λέξεις-κλειδιά', city: 'Πόλη (αγγλικά / ελληνικά)',
      greekDefault: 'Ελληνική γραμμή από προεπιλογή',
      renameTip: 'Διπλό κλικ για να αλλάξεις τον τίτλο (Enter = OK, Esc = άκυρο)', clientTip: 'Ο πελάτης από το λογότυπο · μόνο μέσα στην εφαρμογή, ποτέ στο post · διπλό κλικ για αλλαγή', clientPh: 'Πελάτης',
      clientInPost: c => `Προσοχή: το όνομα του πελάτη (${c}) υπάρχει ακόμα στο κείμενο. Σβήσ' το πριν το βάλεις στην ουρά.`, fromPhone: 'από το κινητό', fromPhoneTip: 'Μπήκε στην ουρά από το κινητό · αλλάζει μόνο από εκεί',
      tabPosted: 'Ανέβηκαν', postedCount: n => `${n} post${n === 1 ? '' : 's'} · το πιο πρόσφατο πρώτο`, searchPh: 'Αναζήτηση (π.χ. JET24, stickers)', noPosted: 'Δεν έχει ανέβει τίποτα ακόμα. Ό,τι ανεβαίνει έρχεται εδώ, με την ημερομηνία και την ώρα του.',
      noMatch: 'Δεν βρέθηκε τίποτα.', postedOn: d => `Ανέβηκε ${d}`, textWord: 'Κείμενο', openIg: 'Άνοιξε στο Instagram ↗', openFb: 'Άνοιξε στο Facebook ↗',
      linkErr: 'Δεν βρέθηκε ο σύνδεσμος του post· άνοιξε η σελίδα του λογαριασμού.', loadingN: 'Φορτώνει', uploading: 'Ανεβαίνει στο cloud',
      upPhoto: (a, b) => `Φωτογραφία ${a} από ${b} · μην κλείσεις τον υπολογιστή ακόμα`, upQueue: 'Ουρά και πρόγραμμα · σχεδόν τελείωσε', preparing: 'Ετοιμάζει φωτογραφίες',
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
      tabPhotos: 'Φωτογραφίες', tabQueue: 'Ουρά αναρτήσεων', tabSettings: 'Ρυθμίσεις',
      cloudOn: 'Cloud ουρά ενεργή', cloudOff: 'Cloud δεν έχει ρυθμιστεί', cloudPending: 'Αλλαγές για ανέβασμα',
      undo: 'Αναίρεση (Cmd/Ctrl+Z)', redo: 'Επανάληψη (Shift+Cmd/Ctrl+Z)',
      addPhotos: 'Πρόσθεσε φωτογραφίες', groupsHint: 'Ομάδες (1 ομάδα = 1 post)', ungrouped: 'Χωρίς ομάδα',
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
      cropTitle: 'Κοπή', zoom: 'Μεγέθυνση', done: 'Έτοιμο', resetCrop: 'Κέντρο',
      cropHint: 'Σύρε πάνω στη φωτογραφία για να μετακινήσεις το πλαίσιο. Ό,τι είναι μέσα στο πλαίσιο ανεβαίνει.',
      // queue
      weekThis: 'Αυτή την εβδομάδα', weekNext: 'Την άλλη εβδομάδα', emptySlot: 'κενή θέση',
      waiting: 'Επόμενες σε αναμονή', posted: 'ανέβηκε', failed: 'απέτυχε', queuedLocal: 'τοπικά', queuedCloud: 'στο cloud',
      edit: 'Επεξεργασία', unqueue: 'Βγάλε από την ουρά', retry: 'Ξαναδοκίμασε', syncNow: 'Ανέβασε στο cloud', syncing: 'Ανεβαίνει…',
      refresh: 'Έλεγξε τι ανέβηκε', autoSchedule: 'Αυτόματο πρόγραμμα', perWeek: n => `${n} αναρτήσεις / εβδομάδα`,
      addSlot: 'Πρόσθεσε ώρα', dupCheck: 'Έλεγχος για διπλά', dupWarn: 'Προειδοποίηση για φωτογραφίες που ανέβηκαν ήδη',
      historyN: n => `Ιστορικό: ${n} φωτογραφίες`, fetchIg: 'Φέρε τις παλιές από Instagram', fetching: 'Φέρνει…',
      days: ['Κυρ', 'Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ'],
      noQueue: 'Η ουρά είναι άδεια. Φτιάξε μια ομάδα στις Φωτογραφίες και πάτα «Στην ουρά».',
      // settings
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
      missingFile: 'Λείπει το αρχείο', loadingPhotos: 'Φορτώνει φωτογραφίες…', confirmUnqueue: 'Να βγει από την ουρά;',
      noPlatforms: 'Διάλεξε Instagram ή Facebook.', noCaption: 'Γράψε caption πρώτα.', groupFull: 'Μέχρι 10 φωτογραφίες ανά ανάρτηση.',
      historyAdded: n => `Μπήκαν ${n} φωτογραφίες στο ιστορικό.`, bigFile: 'Η φωτογραφία είναι πολύ μικρή για καλή ποιότητα (κάτω από 1080 px).',
      postedAt: 'Ανέβηκε', schedFor: 'Για', groupName: n => `Ομάδα ${n}`
    },
    en: {
      done: 'Done', revert: 'Revert', revertHint: 'As it was when you opened it', zoomIn: 'Zoom in', zoomOut: 'Zoom out', actual: '100%',
      pinchHint: 'Pinch on the trackpad = zoom · two fingers = move · double-click = Fit ↔ 100%',
      straighten: 'Straighten', sameCropGroup: 'Same crop for the whole group', cropGroupHint: 'Same size for the whole group (carousel).',
      tileSize: 'Size', photosWord: 'Photos', preview: 'Preview', mobile: 'Mobile', desktop: 'Computer',
      igPost: 'Instagram', igProfile: 'Instagram profile', fbPost: 'Facebook', all: 'All', more: 'more', seeMore: 'See more',
      like: 'Like', comment: 'Comment', share: 'Share', newBadge: 'NEW', previewNote: 'A close imitation, not Instagram/Facebook itself.',
      greekLine: 'Greek line', altText: 'Alt text (hidden description for SEO)', keywords: 'Services / keywords', city: 'City (English / Greek)',
      greekDefault: 'Greek line by default',
      renameTip: 'Double-click to change the title (Enter = OK, Esc = cancel)', clientTip: 'The client from the logo · only inside the app, never in the post · double-click to change', clientPh: 'Client',
      clientInPost: c => `Careful: the client's name (${c}) is still in the text. Delete it before you queue the post.`, fromPhone: 'from the phone', fromPhoneTip: 'Queued from the phone · can only be changed there',
      tabPosted: 'Posted', postedCount: n => `${n} post${n === 1 ? '' : 's'} · newest first`, searchPh: 'Search (e.g. JET24, stickers)', noPosted: 'Nothing posted yet. What gets posted comes here, with its date and time.',
      noMatch: 'Nothing found.', postedOn: d => `Posted ${d}`, textWord: 'Text', openIg: 'Open on Instagram ↗', openFb: 'Open on Facebook ↗',
      linkErr: 'The post link was not found; the account page was opened.', loadingN: 'Loading', uploading: 'Uploading to the cloud',
      upPhoto: (a, b) => `Photo ${a} of ${b} · don't turn the computer off yet`, upQueue: 'Queue and schedule · almost done', preparing: 'Preparing photos',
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
      tabPhotos: 'Photos', tabQueue: 'Post queue', tabSettings: 'Settings',
      cloudOn: 'Cloud queue on', cloudOff: 'Cloud not set up', cloudPending: 'Changes to upload',
      undo: 'Undo (Cmd/Ctrl+Z)', redo: 'Redo (Shift+Cmd/Ctrl+Z)',
      addPhotos: 'Add photos', groupsHint: 'Groups (1 group = 1 post)', ungrouped: 'Not grouped',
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
      cropTitle: 'Crop', zoom: 'Zoom', done: 'Done', resetCrop: 'Centre',
      cropHint: 'Drag on the photo to move the frame. Whatever is inside the frame is posted.',
      weekThis: 'This week', weekNext: 'Next week', emptySlot: 'empty slot',
      waiting: 'Waiting next', posted: 'posted', failed: 'failed', queuedLocal: 'local', queuedCloud: 'in cloud',
      edit: 'Edit', unqueue: 'Take out of queue', retry: 'Try again', syncNow: 'Upload to cloud', syncing: 'Uploading…',
      refresh: 'Check what was posted', autoSchedule: 'Automatic schedule', perWeek: n => `${n} posts / week`,
      addSlot: 'Add time', dupCheck: 'Duplicate check', dupWarn: 'Warn about photos already posted',
      historyN: n => `History: ${n} photos`, fetchIg: 'Get older posts from Instagram', fetching: 'Fetching…',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      noQueue: 'The queue is empty. Make a group in Photos and press “Add to queue”.',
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
      missingFile: 'File missing', loadingPhotos: 'Loading photos…', confirmUnqueue: 'Take it out of the queue?',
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

  /* Where the client's name slipped into what is posted: ['caption', 'captionEl', 'hashtags', 'alts'] */
  const squash = x => norm(x).replace(/\s+/g, '');
  function clientLeaks(c, client) {
    const key = squash(client); if (!c || key.length < 2) return [];
    const has = x => squash(x).includes(key);
    const out = [];
    if (has(c.caption)) out.push('caption');
    if (has(c.captionEl)) out.push('captionEl');
    if ((c.hashtags || []).some(has)) out.push('hashtags');
    if ((c.altTexts || []).some(has)) out.push('alts');
    return out;
  }
  /* Hashtags without the client's name. */
  function dropClientTags(tags, client) {
    const key = squash(client); if (key.length < 2) return tags || [];
    return (tags || []).filter(x => !squash(x).includes(key));
  }

  /* The instructions sent to Gemini with the photos. The owner's note always wins.
     opts: { greek: bool, city: 'Limassol', cityEl: 'Λεμεσό', keywords: 'business cards, stickers…', images: n,
             glossary: [{mine: 'cut out', en: 'kiss-cut', el: 'χάραξη'}] } */
  function captionPrompt(note, opts) {
    if (typeof opts === 'boolean') opts = { greek: opts };
    opts = opts || {};
    const city = (opts.city || 'Limassol').trim(), cityEl = (opts.cityEl || 'Λεμεσό').trim();
    const n = Math.max(1, opts.images || 1);
    const terms = cleanGlossary(opts.glossary);
    const found = glossaryMatches(note, terms);
    const other = terms.filter(x => !found.includes(x));
    const say = x => [x.en ? `English: "${x.en}"` : '', opts.greek && x.el ? `Greek: "${x.el}"` : ''].filter(Boolean).join(', ');
    return [
      'You write captions for the Instagram and Facebook posts of a print shop, Cyprus Graphics, in ' + city + ', Cyprus.',
      'The photos show finished print work. The posts show off PRINTING TECHNIQUES, not clients.',
      'The shop website also reads these posts every week, so the text must be good for SEO (search engines) too.',
      'Rules for "caption" (English):',
      `- Sentence 1 is the title: max 120 characters, says the product and the technique and ends naturally with "in ${city}, Cyprus" (e.g. "Custom round stickers with gold foil, printed and kiss-cut in ${city}, Cyprus.").`,
      '- Always write exactly 3 sentences.',
      '- Sentence 2 (short, always there): one detail you can see or that the note says: material, finish, size or use.',
      '- Sentence 3: a short, friendly call to action, e.g. "Ask us for a quote." Not salesy.',
      '- Plain, simple English. No emojis. No prices. Use words people search for (e.g. "business cards", "custom stickers", "foil printing").',
      opts.keywords && opts.keywords.trim() ? `- When they fit what you see, use these words for the shop's services: ${opts.keywords.trim()}.` : '',
      '- NEVER mention client names, brand names, logos, or any words printed on the products. Describe the job generically.',
      '- Do not invent details you cannot see and that the note does not say.',
      '- Do not guess an occasion, season or holiday (Christmas, New Year, wedding, birthday…) unless the note says it.',
      note && note.trim()
        ? `- The owner's note is the most important source and is always right, even if it disagrees with what you see: "${note.trim()}"`
        : '- There is no note from the owner; rely on what you can see.',
      found.length ? 'SHOP TERMS – you MUST use these exact words. The owner wrote his own word in the note; never copy his word, write the correct one instead (in the caption, the Greek line, the title, the hashtags and the alt texts):' : '',
      ...found.filter(say).map(x => `- "${x.mine}" means ${say(x)}`),
      other.some(say) ? 'Shop vocabulary – only if you write about one of these, use these words:' : '',
      ...other.filter(say).map(x => `- ${say(x)} (the owner calls it "${x.mine}")`),
      opts.greek ? `"caption_el": ONE short line in natural Greek with the product, the technique and "${cityEl}" (e.g. "Αυτοκόλλητα με χρυσοτυπία – εκτύπωση και χάραξη στη ${cityEl}."). Not a full translation. It must say the SAME product and technique as the English sentence 1, in Greek. Add nothing that the English caption does not say: no occasion, season, holiday, colour or use of its own.` : '',
      '"hashtags": 3 to 5 hashtags about the technique and the product (lowercase, English, no client names, no city).',
      `"title": a short title for the owner's own list of jobs (it is NOT posted): 2 to 5 words in ${opts.titleLang === 'en' ? 'English' : 'Greek'} with the product and the technique (e.g. ${opts.titleLang === 'en' ? '"Round stickers with gold foil"' : '"Στρογγυλά αυτοκόλλητα με χρυσοτυπία"'}). No client name in it.`,
      `"client": the client's name or brand ONLY if it is clearly readable on the product or its logo (e.g. "JET24"), otherwise "". It is only for the owner's list: it must NEVER appear in caption${opts.greek ? ', caption_el' : ''}, hashtags or alt_texts.`,
      `"alt_texts": exactly ${n} short image descriptions (max 150 characters each), one per photo in order, saying plainly what the photo shows, for accessibility and SEO. No brand names.`,
      'Answer ONLY with JSON in this form:',
      `{"title": "…", "client": "…", "caption": "…", ${opts.greek ? '"caption_el": "…", ' : ''}"hashtags": ["#tag1", "#tag2"], "alt_texts": ["…"]}`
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
        .map(x => String(x).trim()).filter(Boolean)
        .map(x => (x.startsWith('#') ? x : '#' + x).toLowerCase().replace(/[^#\p{L}\p{N}_]/gu, ''))
        .filter(x => x.length > 1);
      const alts = (Array.isArray(j.alt_texts) ? j.alt_texts : []).map(x => String(x || '').trim().slice(0, 1000));
      let client = String(j.client || '').trim().slice(0, 40);
      if (/^(none|no|unknown|n\/?a|null|-+|κανένας|άγνωστο)$/i.test(client)) client = '';
      return { caption: String(j.caption || '').trim(), captionEl: String(j.caption_el || '').trim(), hashtags: tags, altTexts: alts,
        title: String(j.title || '').trim().replace(/[.。]+$/, '').slice(0, 80), client };
    } catch { return null; }
  }

  /* Final text that is posted: caption (+ Greek line) + hashtags, no duplicates, at most maxTags.
     The shop hashtags are always kept; the AI ones fill the rest. */
  function finalText(caption, captionEl, hashtags, shopTags, maxTags) {
    const max = maxTags || 8;
    const split = x => String(x || '').split(/\s+/).map(y => y.trim()).filter(y => y.startsWith('#') && y.length > 1);
    const shop = [];
    split(shopTags).forEach(x => { if (!shop.some(y => y.toLowerCase() === x.toLowerCase())) shop.push(x); });
    const ai = [];
    split(hashtags).forEach(x => { if (!shop.some(y => y.toLowerCase() === x.toLowerCase()) && !ai.some(y => y.toLowerCase() === x.toLowerCase())) ai.push(x); });
    const tags = ai.slice(0, Math.max(0, max - shop.length)).concat(shop);
    const body = [String(caption || '').trim(), String(captionEl || '').trim()].filter(Boolean).join('\n\n');
    return tags.length ? `${body}\n\n${tags.join(' ')}` : body;
  }

  return { L, t, captionPrompt, parseCaption, finalText, cleanGlossary, glossaryMatches, hasWord, missingTerms, clientLeaks, dropClientTags };
});
