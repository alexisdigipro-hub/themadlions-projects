/**
 * English for the whole tool without touching the Greek it is written in.
 * Every piece of text a person sees passes through here on its way to the screen: an observer translates text nodes
 * and the few attributes that show (placeholder, aria-label, title) as they appear. A string is looked up after its
 * numbers become # and a lone figure letter (A to D) becomes %, so "Πλάνο 2: κρατάει 1,1 s" needs one entry.
 * Greek stays the source: a new Greek string shows in Greek until it gets a line below.
 * `LANG2=en node previz/tools/strings.cjs <dir>` walks every screen and lists what is still Greek.
 */
export type Lang = 'el' | 'en'

function pick(): Lang {
  try {
    const s = localStorage.getItem('tml_previz_lang')
    if (s === 'el' || s === 'en') return s
  } catch {
    /* private mode */
  }
  return (navigator.language || 'en').toLowerCase().startsWith('el') ? 'el' : 'en'
}
export const lang: Lang = pick()
export function setLang(l: Lang): void {
  try {
    localStorage.setItem('tml_previz_lang', l)
  } catch {
    /* private mode */
  }
  location.reload()
}

const D: Record<string, string> = {
  // ----- top bar, panes, tools -----
  'για Seedance · MAGI-#': 'camera previz for AI video',
  'Αναίρεση': 'Undo',
  'Επανάληψη': 'Redo',
  'Ξανά': 'Redo',
  'Οδηγίες': 'Guide',
  'Δες το Shot': 'See the Shot',
  'ελεύθερη κάμερα': 'free camera',
  'μέσα από τον φακό · #mm': 'through the lens · #mm',
  'Φιγούρα': 'Figure',
  'Αντικείμενο': 'Object',
  'Κάμερα · #mm': 'Camera · #mm',
  'Κάδρο φακού': 'Lens frame',
  'Έτοιμα': 'Ready-made',
  'Σκηνή με AI': 'Scene with AI',
  'Έξοδος': 'Exit',
  'Πάνω': 'Up',
  'Κάτω': 'Down',
  'Ευθεία': 'Recenter',
  'Στοπ': 'Stop',
  'Κλείσιμο': 'Close',
  'Ρυθμίσεις': 'Settings',
  'Γλώσσα': 'Language',
  // ----- figure, object, keyframe and camera panels -----
  'Φιγούρα %': 'Figure %',
  'Στάση': 'Pose',
  'Όρθιος': 'Standing',
  'Καθιστός': 'Sitting',
  'Περπατάει': 'Walking',
  'Τρέχει': 'Running',
  'Γονατιστός': 'Kneeling',
  'Κρατάει': 'Holds',
  'Τίποτα': 'Nothing',
  'Μικρόφωνο': 'Microphone',
  'Κιθάρα': 'Guitar',
  'Περιστροφή': 'Rotation',
  '#° αριστερά': '#° left',
  '#° δεξιά': '#° right',
  'Ύψος': 'Height',
  'Κίνηση': 'Movement',
  'Να περπατήσει ως ένα σημείο': 'Walk to a point',
  'Περπάτημα': 'Walk',
  'Τρέξιμο': 'Run',
  'Σύρε τη σημαία στη Director για να ορίσεις πού φτάνει.': 'Drag the flag in the Director view to set where it arrives.',
  'Ξεκινά': 'Starts',
  'Φτάνει': 'Arrives',
  'Χωρίς κίνηση': 'No movement',
  'Κέντρο εδώ': 'Centre here',
  'Διαγραφή': 'Delete',
  'Κουτί': 'Box',
  'Τραπέζι': 'Table',
  'Καρέκλα': 'Chair',
  'Πόρτα': 'Door',
  'Τοίχος': 'Wall',
  'Καναπές': 'Sofa',
  'Κρεβάτι': 'Bed',
  'Μπαρ': 'Bar',
  'Αυτοκίνητο': 'Car',
  'Δέντρο': 'Tree',
  'Κολόνα': 'Column',
  'Πρόσθεσε αντικείμενο': 'Add an object',
  'Φακός (mm)': 'Lens (mm)',
  'Μετάβαση ως το επόμενο': 'Easing to the next one',
  'Γραμμικό': 'Linear',
  'Πώς φτάνει εδώ η κάμερα': 'How the camera gets here',
  'Με κίνηση': 'By moving',
  'Με cut (νέο πλάνο)': 'With a cut (new shot)',
  'Η κάμερα κοιτάει': 'The camera looks',
  'Ελεύθερα': 'Freely',
  'Κλειδωμένη στο %': 'Locked on %',
  'Δες από εδώ': 'View from here',
  'Ενημέρωσε από την τρέχουσα θέση': 'Update from the current view',
  'Κάμερα': 'Camera',
  'Φακός για νέο keyframe (mm)': 'Lens for a new keyframe (mm)',
  'Κάμερα στο χέρι: γράψε την κίνηση με το κινητό': 'Camera in hand: record the move with your phone',
  'κλειστό': 'off',
  '# · ελαφρύ': '# · subtle',
  '# · φυσικό': '# · natural',
  '# · έντονο': '# · strong',
  'Έτοιμες κινήσεις και σκηνές': 'Ready-made moves and scenes',
  'Στήσε τη Director view όπως θες το κάδρο, διάλεξε χρόνο στο timeline και πάτα Keyframe. Με το Κάδρο φακού βλέπεις ακριβώς ό,τι γράφει η κάμερα.':
    'Set the Director view to the framing you want, pick a time on the timeline and press Keyframe. Lens frame shows exactly what the camera records.',
  'Πρόσθεσε keyframe από την τρέχουσα θέση': 'Add a keyframe from the current view',
  'Το keyframe ενημερώθηκε': 'Keyframe updated',
  'Νέο keyframe': 'New keyframe',
  'Τα keyframes καθάρισαν': 'Keyframes cleared',
  // ----- ready-made: moves, edits, scenes -----
  'Κινήσεις κάμερας · #': 'Camera moves · #',
  'Μοντάζ με cuts · #': 'Edits with cuts · #',
  'Ολόκληρες σκηνές · #': 'Whole scenes · #',
  'Ή περιέγραψε τη σκηνή με λόγια και στήνεται μόνη της': 'Or describe the scene in words and it sets itself up',
  'Γύρω από': 'Around',
  'Πάνω σε': 'On',
  'Η κίνηση αντικαθιστά τα keyframes του πλάνου, με τον φακό και τη διάρκεια που έχεις ορίσει. Μετά τα πειράζεις όπως θες.':
    'The move replaces the keyframes of the shot, with the lens and the length you have set. Then adjust them as you like.',
  'Πολλά πλάνα με cut μέσα στην ίδια διάρκεια. Τα πλάνα διαλόγου παίρνουν και τη φιγούρα που είναι πιο κοντά. Αντικαθιστά τα keyframes.':
    'Several shots with cuts inside the same length. Dialogue shots also use the nearest other figure. Replaces the keyframes.',
  'Η σκηνή αντικαθιστά ό,τι έχεις στήσει: φιγούρες, χώρο και κίνηση κάμερας. Με την Αναίρεση γυρνάς πίσω.':
    'The scene replaces what you have set up: figures, space and camera move. Undo brings it back.',
  'πλησιάζει': 'moves closer',
  'απομακρύνεται': 'moves away',
  'Truck αριστερά': 'Truck left',
  'Truck δεξιά': 'Truck right',
  'πλάγια': 'sideways',
  'τόξο': 'an arc',
  'μισός κύκλος': 'half a circle',
  'πλήρης κύκλος': 'a full circle',
  'ανεβαίνει': 'rises',
  'κατεβαίνει': 'comes down',
  'Push-in με tilt up': 'Push-in with tilt up',
  'χαμηλά και κοντά': 'low and close',
  'αποκάλυψη': 'a reveal',
  'απότομο pan': 'a sudden pan',
  'δίπλα σε όποιον περπατάει': 'beside whoever walks',
  'κάθετα από πάνω': 'straight down from above',
  'από πίσω του καθώς περπατάει': 'behind them as they walk',
  'μπροστά του, πηγαίνει πίσω': 'ahead of them, moving backward',
  'από τον ώμο προς τον άλλον': 'over the shoulder onto the other',
  'orbit # που κλείνει': 'orbit # that closes in',
  'χαμηλά, αργό push': 'low, slow push',
  'απότομο zoom in': 'a sudden zoom in',
  'Αργό zoom in': 'Slow zoom in',
  'Αργό zoom out': 'Slow zoom out',
  '# σε #mm': '# to #mm',
  'Pan αποκάλυψη': 'Pan reveal',
  'αργό pan πάνω του': 'a slow pan onto them',
  'από τα πόδια στο πρόσωπο': 'from the feet to the face',
  'πλησιάζει και γέρνει': 'pushes in and tilts over',
  'από πάνω με περιστροφή': 'from above, spinning',
  'Σταθερό wide': 'Locked-off wide',
  'Σταθερό medium': 'Locked-off medium',
  'Σταθερό κοντινό': 'Locked-off close-up',
  'ακίνητη κάμερα': 'still camera',
  'Wide, medium, κοντινό': 'Wide, medium, close-up',
  '# πλάνα που κλείνουν': '# shots closing in',
  'Πλάνο και κόντρα πλάνο': 'Shot and reverse shot',
  'Κάλυψη διαλόγου': 'Dialogue coverage',
  'master, OTS, κοντινά': 'master, OTS, close-ups',
  '# γρήγορα πλάνα με κίνηση': '# quick shots with movement',
  '# πλάνα, γωνίες και μεγέθη': '# shots, angles and sizes',
  'Λεπτομέρεια σε wide': 'Detail to wide',
  'πολύ κοντινό, medium, γενικό': 'extreme close-up, medium, wide',
  'Γύρω γύρω': 'All round',
  '# πλευρές, ίδιο μέγεθος': '# sides, same size',
  'Ύψη κάμερας': 'Camera heights',
  'χαμηλά, μάτια, ψηλά, overhead': 'low, eye level, high, overhead',
  'Διάλογος στο τραπέζι': 'Dialogue at a table',
  'δύο καθιστοί, αργό τόξο': 'two seated, a slow arc',
  'δύο περπατάνε, η κάμερα μπροστά τους': 'two walk, the camera ahead of them',
  'Είσοδος από πόρτα': 'Entrance through a door',
  'μπαίνει και έρχεται προς εμάς': 'comes in and walks toward us',
  'Καταδίωξη': 'Chase',
  'δύο τρέχουν, tracking στο πλάι': 'two run, tracking from the side',
  'Αντιπαράθεση': 'Standoff',
  'πρόσωπο με πρόσωπο, από τον ώμο σε προφίλ': 'face to face, from the shoulder to profile',
  'Τραγουδιστής και μπάντα': 'Singer and band',
  'music video, χαμηλό orbit': 'music video, a low orbit',
  'Performance σόλο': 'Solo performance',
  'orbit # που ανεβαίνει': 'orbit # that rises',
  'Συνάντηση': 'Meeting',
  'ο ένας πλησιάζει, crane down σε δίπλανο': 'one walks up, crane down to a two-shot',
  'Δίπλα στο αυτοκίνητο': 'By the car',
  'κοντινό που ανοίγει και αποκαλύπτει': 'a close-up that opens up and reveals',
  'Μόνος στον χώρο': 'Alone in the room',
  'καθιστός, overhead που κατεβαίνει': 'seated, an overhead that descends',
  // ----- scene with AI, scene from a link, approved shot -----
  'Γράψε τη σκηνή όπως θα την έλεγες στον οπερατέρ: ποιοι είναι, πού στέκονται, τι κάνουν και πώς κινείται η κάμερα. Το Claude στήνει φιγούρες, χώρο και κίνηση, και μετά τα διορθώνεις με το χέρι.':
    'Write the scene the way you would tell your camera operator: who is there, where they stand, what they do and how the camera moves. Claude sets up figures, space and move, and you adjust by hand afterwards.',
  'Π.χ. Ο Νίκος μπαίνει από την πόρτα και περπατάει ως το τραπέζι όπου κάθεται η Μαρία. Η κάμερα τον ακολουθεί από πίσω και καταλήγει σε over the shoulder πάνω της. # δευτερόλεπτα, #mm.':
    'E.g. Nick comes in through the door and walks to the table where Maria sits. The camera follows him from behind and ends over his shoulder on her. # seconds, #mm.',
  'Κλειδί Claude API': 'Claude API key',
  'Μένει μόνο σε αυτή τη συσκευή. Το φτιάχνεις στο console.anthropic.com, στο API keys.': 'It stays on this device only. You create one at console.anthropic.com, under API keys.',
  'Άλλαξε κλειδί': 'Change key',
  'Στήσε τη σκηνή': 'Set up the scene',
  'Στήνω τη σκηνή, ως ένα λεπτό…': 'Setting up the scene, up to a minute…',
  'Γράψε πρώτα τη σκηνή.': 'Write the scene first.',
  'Βάλε το κλειδί Claude API.': 'Enter the Claude API key.',
  'Κάτι πήγε στραβά. Δοκίμασε ξανά.': 'Something went wrong. Try again.',
  'Η απάντηση δεν είχε φιγούρες ή κάμερα. Δοκίμασε να το περιγράψεις λίγο πιο αναλυτικά.': 'The answer had no figures or camera. Try describing it in a little more detail.',
  'Το Claude δεν απάντησε με σκηνή. Δοκίμασε ξανά.': 'Claude did not answer with a scene. Try again.',
  'Δεν υπάρχει σύνδεση με το Claude. Έλεγξε το internet και δοκίμασε ξανά.': 'No connection to Claude. Check the internet and try again.',
  'Το κλειδί δεν είναι σωστό. Έλεγξέ το και δοκίμασε ξανά.': 'The key is not right. Check it and try again.',
  'Πολλά αιτήματα ή τελείωσε το υπόλοιπο του κλειδιού. Δοκίμασε σε λίγο.': 'Too many requests, or the key has run out of credit. Try again in a moment.',
  'Το Claude είναι φορτωμένο αυτή τη στιγμή. Δοκίμασε ξανά σε λίγο.': 'Claude is busy right now. Try again in a moment.',
  'Το Claude αρνήθηκε αυτή την περιγραφή. Δοκίμασε να τη γράψεις αλλιώς.': 'Claude declined this description. Try wording it differently.',
  'Έτοιμη η σκηνή': 'The scene is ready',
  'Δεν σου κάνει; Πάτα Αναίρεση και γυρνάς εκεί που ήσουν.': 'Not right? Press Undo and you are back where you were.',
  "Γράψ' το αλλιώς": 'Write it differently',
  'Να το δω': 'Show me',
  'Νέα σκηνή': 'New scene',
  'Άνοιξε η σκηνή από το link.': 'The scene opened from the link.',
  'Θες αυτό που είχες πριν; Πάτα Αναίρεση.': 'Want what you had before? Press Undo.',
  'Το link της σκηνής δεν διαβάζεται': 'The scene link cannot be read',
  'Το link της σκηνής αντιγράφηκε': 'Scene link copied',
  'Σωστό πλάνο': 'Good shot',
  'Γράψε με δυο λόγια τι είναι το πλάνο και τι σου αρέσει σε αυτό. Αντιγράφεται μαζί με τη σκηνή, το επικολλάς στο Claude και γίνεται παράδειγμα για τις επόμενες σκηνές.':
    'Say in a few words what the shot is and what you like about it. It is copied with the scene; paste it to Claude and it becomes an example for later scenes.',
  'Π.χ. Έτσι θέλω το over the shoulder: #mm, κοντά στον ώμο, η κάμερα λίγο πιο χαμηλά από τα μάτια.': 'E.g. This is how I want an over the shoulder: #mm, close to the shoulder, the camera a little below eye level.',
  'Αντιγραφή για το Claude': 'Copy for Claude',
  'Αντιγράφηκε. Επικόλλησέ το στο Claude.': 'Copied. Paste it to Claude.',
  // ----- shot settings, music -----
  'Πλάνο': 'Shot',
  'Διάρκεια': 'Length',
  'Καρέ το δευτερόλεπτο': 'Frames per second',
  'Αλλάζοντας τη διάρκεια, τα keyframes απλώνονται ή μαζεύονται αναλογικά.': 'When the length changes, the keyframes spread out or close up in proportion.',
  'Δάπεδο': 'Floor',
  'Απλό': 'Plain',
  'Με σημάδια': 'With marks',
  'Τα σημάδια (σταυροί ανά # m και στύλοι στο βάθος) βοηθούν το μοντέλο να διαβάσει την κίνηση της κάμερας.': 'The marks (crosses every # m and poles in the distance) help the model read the camera move.',
  'Μουσική': 'Music',
  'Φόρτωσε τραγούδι για συγχρονισμό': 'Load a song to sync to',
  'Ξεκινά από': 'Starts at',
  'Cuts πάνω στα beats': 'Cuts onto the beats',
  'Χωρίς μουσική': 'No music',
  'Διαβάζω το τραγούδι…': 'Reading the song…',
  '# bpm. Τα beats φαίνονται στο timeline.': '# bpm. The beats show on the timeline.',
  'Αυτό το αρχείο ήχου δεν διαβάζεται': 'This audio file cannot be read',
  '# cuts πήγαν πάνω σε beat': '# cuts moved onto a beat',
  'Τα cuts ήταν ήδη πάνω στα beats, ή δεν υπάρχουν cuts': 'The cuts were already on the beats, or there are no cuts',
  'Απλό interface': 'Simple interface',
  'Link σκηνής': 'Scene link',
  'Κενό πλάνο': 'Empty shot',
  'Το παράδειγμα': 'The example',
  'Έτοιμο': 'Done',
  // ----- prompt -----
  'Σύντομο': 'Short',
  'Αναλυτικό': 'Detailed',
  'Όλο το μοντάζ': 'The whole edit',
  'Πλάνο #': 'Shot #',
  'Για όταν ανεβάζεις το βίντεο reference ως @Video#: το βίντεο κρατάει κίνηση και χρόνο, το κείμενο μόνο ονομάζει.': 'For when you upload the reference video as @Video#: the video carries motion and timing, the text only names things.',
  'Πλήρης περιγραφή, και για όταν δουλεύεις χωρίς reference. Το βίντεο ανεβαίνει ως @Video#.': 'A full description, also for working without a reference. The video goes up as @Video#.',
  'Έλεγχος πριν το generation': 'Check before you generate',
  'Έλεγχος: δεν βρήκα κάτι που να χαλάει το generation.': 'Check: nothing found that would spoil the generation.',
  'References: ποιος είναι ποιος': 'References: who is who',
  'Γράψε το tag που έχει κάθε αρχείο που ανεβάζεις (π.χ. @Image#). Το prompt λέει στο μοντέλο τι ρόλο έχει το καθένα.': 'Type the tag of each file you upload (e.g. @Image#). The prompt tells the model what each one is for.',
  'Βίντεο κίνησης': 'Motion video',
  'Χώρος': 'Location',
  'Look σε # με # λέξεις κλειδιά, στα αγγλικά. Π.χ. moody neon night, #mm film grain': 'The look in # to # keywords. E.g. moody neon night, #mm film grain',
  'Export βίντεο': 'Export video',
  'Αντιγραφή': 'Copy',
  'Αντιγράφηκε': 'Copied',
  'Διάρκεια # s. Τα περισσότερα μοντέλα βγάζουν έως # με # s ανά generation: σκέψου να το σπάσεις σε πλάνα.': 'Length # s. Most models give up to # to # s per generation: think about splitting it into shots.',
  'κρατάει # s. Κάτω από # s το μοντέλο δεν προλαβαίνει να το στήσει.': 'lasts # s. Under # s the model has no time to set it up.',
  'η κάμερα περνάει μέσα από έναν τοίχο.': 'the camera passes through a wall.',
  'η κάμερα περνάει μέσα από ένα αντικείμενο.': 'the camera passes through an object.',
  'η κάμερα περνάει μέσα από τη φιγούρα %.': 'the camera passes through figure %.',
  'η κάμερα τρέχει ως # m/s. Πάνω από # m/s συνήθως βγαίνει θολό ή το αγνοεί.': 'the camera travels at up to # m/s. Above # m/s it usually comes out blurred or gets ignored.',
  'η κάμερα γυρνάει ως #° το δευτερόλεπτο. Αν δεν είναι whip pan, δώσ\' του περισσότερο χρόνο.': 'the camera turns at up to #° a second. Unless it is a whip pan, give it more time.',
  'κινείται και η κάμερα και το %, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.': 'the camera and % both move, each its own way. Seedance guides suggest one move per clip.',
  'κινείται και η κάμερα και οι %, %, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.': 'the camera and %, % all move, each its own way. Seedance guides suggest one move per clip.',
  'κινείται και η κάμερα και οι %, %, %, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.': 'the camera and %, %, % all move, each its own way. Seedance guides suggest one move per clip.',
  'Cut # προς #: σχεδόν ίδια γωνία και ίδιο μέγεθος. Θα φανεί σαν πήδημα· άλλαξε γωνία πάνω από #° ή μέγεθος.': 'Cut # to #: nearly the same angle and the same size. It will read as a jump; change the angle by more than #°, or the size.',
  // ----- export -----
  'Κανονικό': 'Normal',
  'Βάθος': 'Depth',
  'Σκελετός': 'Skeleton',
  '# x # · # s · # fps · # καρέ. Η Shot view καρέ καρέ, χωρίς τίποτα πάνω στο κάδρο. Το ανεβάζεις στο Seedance ως @Video#.': '# x # · # s · # fps · # frames. The Shot view frame by frame, with nothing over the picture. Upload it to Seedance as @Video#.',
  '# x # · # s · # fps · # καρέ. Οι φιγούρες ως σκελετός σε μαύρο φόντο. Για εργαλεία με pose control.': '# x # · # s · # fps · # frames. The figures as skeletons on black. For tools with pose control.',
  '# x # · # s · # fps · # καρέ. Χάρτης βάθους: άσπρο το κοντινό, μαύρο το μακρινό. Για εργαλεία με depth control.': '# x # · # s · # fps · # frames. A depth map: near is white, far is black. For tools with depth control.',
  'Βίντεο reference (MP#)': 'Reference video (MP#)',
  'Κάθε πλάνο χωριστά: # MP#': 'Each shot on its own: # MP#',
  'Καρέ σε PNG': 'Frames as PNG',
  'Πρώτο καρέ κάθε πλάνου': 'First frame of every shot',
  'Storyboard σε μία εικόνα': 'Storyboard in one picture',
  'Ένα καρέ ανά πλάνο': 'One frame per shot',
  'Αρχή, μέση, τέλος': 'Start, middle, end',
  'Start και end': 'Start and end',
  'Αρχείο σκηνής': 'Scene file',
  'Αποθήκευση': 'Save',
  'Άνοιγμα αρχείου': 'Open a file',
  'Γράφω το βίντεο': 'Writing the video',
  'Ξεκινάω…': 'Starting…',
  'Κράτα την οθόνη ανοιχτή μέχρι να τελειώσει.': 'Keep the screen on until it finishes.',
  'Άκυρο': 'Cancel',
  'Καρέ # από #': 'Frame # of #',
  'Πλάνο # από # · Καρέ # από #': 'Shot # of # · Frame # of #',
  'Έτοιμο το βίντεο': 'The video is ready',
  'Έτοιμα # βίντεο': '# videos are ready',
  '# καρέ · # MB · γράφτηκε σε # s': '# frames · # MB · written in # s',
  '# καρέ · # MB · γράφτηκε σε # s · η προεπισκόπηση δείχνει το πρώτο πλάνο': '# frames · # MB · written in # s · the preview shows the first shot',
  'Πίσω': 'Back',
  'Αυτός ο browser δεν γράφει MP#.': 'This browser cannot write MP#.',
  'Θέλει Chrome, Edge ή Safari # και νεότερο. Τα καρέ PNG και το αρχείο σκηνής δουλεύουν παντού.': 'It needs Chrome, Edge or Safari # or later. PNG frames and the scene file work everywhere.',
  'Το βίντεο δεν γράφτηκε.': 'The video was not written.',
  'Ο κωδικοποιητής αυτής της συσκευής έδωσε κάτι που δεν διαβάζεται. Δοκίμασε μικρότερη διάρκεια ή από υπολογιστή.': "This device's encoder produced something unreadable. Try a shorter length, or a computer.",
  'Η συσκευή δεν άντεξε την κωδικοποίηση. Δοκίμασε μικρότερη διάρκεια ή από υπολογιστή.': 'The device could not handle the encoding. Try a shorter length, or a computer.',
  'Το καρέ δεν βγήκε. Δοκίμασε ξανά.': 'The frame did not come out. Try again.',
  'Το storyboard δεν βγήκε. Δοκίμασε ξανά.': 'The storyboard did not come out. Try again.',
  'Άνοιξε η σκηνή. Η Αναίρεση φέρνει την προηγούμενη.': 'The scene is open. Undo brings back the one before.',
  'Αυτό το αρχείο δεν είναι σκηνή του Roar#D': 'This file is not a Roar#D scene',
  // ----- the phone as the camera -----
  'Γύρνα το κινητό για να κοιτάξεις, περπάτα με τον αντίχειρα.': 'Turn the phone to look, walk with your thumb.',
  'Οριζόντια το κινητό, η εικόνα μεγαλώνει.': 'Hold the phone sideways for a bigger picture.',
  'Θέλει κινητό ή tablet με γυροσκόπιο': 'This needs a phone or tablet with a gyroscope',
  'Χρειάζεται άδεια για την κίνηση του κινητού. Δοκίμασε ξανά και πάτα Αποδοχή.': 'It needs permission to read the phone’s motion. Try again and tap Allow.',
  'Αυτή η συσκευή δεν δίνει κίνηση. Δοκίμασε από κινητό.': 'This device gives no motion. Try from a phone.',
  'Γράφτηκε η κίνηση: # keyframes. Αναίρεση αν δεν σου κάνει.': 'Move recorded: # keyframes. Undo if it is not right.',
  // ----- guide -----
  'Πώς δουλεύει': 'How it works',
  'Σύρε τις φιγούρες με το δάχτυλο. Πάτα μία για στάση, ύψος, περιστροφή ή για να περπατήσει ως ένα σημείο.': 'Drag the figures with your finger. Tap one for its pose, height, rotation, or to make it walk to a point.',
  'Διάλεξε κάτι έτοιμο': 'Pick something ready-made',
  'Στα Έτοιμα (το ραβδάκι) έχει κινήσεις κάμερας όπως orbit, dolly, crane, vertigo, και ολόκληρες σκηνές όπως διάλογος, walk and talk, καταδίωξη.': 'Ready-made (the wand) has camera moves such as orbit, dolly, crane, vertigo, and whole scenes such as dialogue, walk and talk, chase.',
  "Ή φτιάξ'τη δική σου": 'Or make your own',
  'Γύρνα τη Director view, διάλεξε χρόνο στο timeline και πάτα Keyframe. Με το Κάδρο φακού βλέπεις ό,τι γράφει η κάμερα.': 'Turn the Director view, pick a time on the timeline and press Keyframe. Lens frame shows what the camera records.',
  'Ή κράτα την κάμερα στο χέρι': 'Or hold the camera in your hand',
  'Στο κουμπί Κάμερα, πάτα Κάμερα στο χέρι: γυρνάς το κινητό, βλέπεις τη σκηνή μέσα από τον φακό και με το REC η κίνησή σου γίνεται keyframes.': 'Under the Camera button, tap Camera in hand: turn the phone, see the scene through the lens, and REC turns your move into keyframes.',
  "Ή γράψ'την με λόγια": 'Or write it in words',
  'Στο Σκηνή με AI περιγράφεις τη σκηνή και το Claude στήνει φιγούρες, χώρο και κίνηση κάμερας. Θέλει ένα κλειδί Claude API.': 'In Scene with AI you describe the scene and Claude sets up figures, space and camera move. It needs a Claude API key.',
  'Πάρε το prompt': 'Take the prompt',
  'Το Prompt γράφει στα αγγλικά την κίνηση της κάμερας και των χαρακτήρων, έτοιμο για Seedance.': 'Prompt writes out the camera move and the characters’ movement, ready for Seedance.',
  'Πάμε': "Let's go",
  // ----- the simple interface -----
  'ΑΥΤΟ ΒΛΕΠΕΙ Η ΚΑΜΕΡΑ': 'WHAT THE CAMERA SEES',
  'ΑΥΤΟ ΘΑ ΑΝΕΒΑΣΕΙΣ': 'WHAT YOU WILL UPLOAD',
  'Σκηνή': 'Scene',
  'Πάρε το': 'Take it',
  'Σύρε τους με το δάχτυλο. Πάτα κάποιον για να τον αλλάξεις.': 'Drag them with your finger. Tap someone to change them.',
  'Άδεια σκηνή. Βάλε έναν άνθρωπο.': 'Empty scene. Add a person.',
  'Ο %: σύρε τον, ή άλλαξέ τον από κάτω': '%: drag them, or change them below',
  'Σύρε το αντικείμενο όπου θες': 'Drag the object where you want it',
  'Άνθρωπος': 'Person',
  'Άνθρωπος %': 'Person %',
  'Έτοιμη σκηνή': 'Ready scene',
  'Πες το με λόγια': 'Say it in words',
  'Έτοιμη η σκηνή, πάμε στην κάμερα': 'Scene is ready, on to the camera',
  'Γύρνα τον': 'Turn them',
  'Γύρνα το': 'Turn it',
  'Άδεια χέρια': 'Empty hands',
  'Να περπατήσει: βγαίνει βέλος που το σέρνεις': 'Make them walk: an arrow appears for you to drag',
  'Περπατάει # m': 'Walks # m',
  'Να μείνει': 'Stay put',
  'Σβήσε τον': 'Remove them',
  'Σβήσε το': 'Remove it',
  'Διάλεξε τι κάνει η κάμερα': 'Choose what the camera does',
  'Η κάμερα και ο δρόμος της. Σύρε την κάμερα για να αλλάξεις πλευρά.': 'The camera and its path. Drag the camera to change side.',
  'Βάλε πρώτα έναν άνθρωπο στο βήμα Σκηνή': 'Add a person first, in the Scene step',
  'Αυτή η κίνηση ήρθε έτοιμη (από σκηνή, με το χέρι ή από το Πλήρες). Πάτα μια κάρτα αν θες άλλη.': 'This move came ready-made (from a scene, by hand, or from the full interface). Tap a card if you want another.',
  'Γύρω του': 'Around them',
  'Πλησιάζει': 'Moves in',
  'Φεύγει πίσω': 'Pulls back',
  'Ακολουθεί': 'Follows',
  'Δίπλα του': 'Beside them',
  'Ακίνητη': 'Still',
  'Τρία πλάνα': 'Three shots',
  'Διάλογος': 'Dialogue',
  'Ανεβαίνει': 'Rises',
  'Από πάνω': 'From above',
  'Πλήρης κύκλος': 'Full circle',
  'Αποκάλυψη': 'Reveal',
  'Από χαμηλά': 'From below',
  'Στον ώμο': 'Over the shoulder',
  'Δράση': 'Action',
  'Με το χέρι': 'By hand',
  'Όλες': 'All',
  'Μακριά': 'Far',
  'Κοντά': 'Close',
  'Χαμηλά': 'Low',
  'Ψηλά': 'High',
  'Αργά': 'Slow',
  'Γρήγορα': 'Fast',
  'Η κίνηση διαβάζεται καθαρά': 'The move reads clearly',
  '# δευτερόλεπτα, μέσα στα όρια': '# seconds, within the limits',
  'Αντιγραφή prompt': 'Copy the prompt',
  'Βίντεο για το Seedance': 'Video for Seedance',
  'Δες το κείμενο': 'See the text',
  'Καρέ, storyboard, ανά πλάνο': 'Frames, storyboard, per shot',
  'Το prompt αντιγράφηκε. Επικόλλησέ το στο Seedance.': 'Prompt copied. Paste it into Seedance.',
  'Σχήμα εικόνας': 'Picture shape',
  'Οριζόντιο #:#': 'Landscape #:#',
  'Κάθετο #:#': 'Portrait #:#',
  'Σινεμά #': 'Cinema #',
  'Τετράγωνο': 'Square',
  'Μουσική, δάπεδο': 'Music, floor',
  'Πλήρες interface: όλα τα εργαλεία': 'Full interface: every tool',
  'Ελληνικά': 'Ελληνικά',
}

/** Strings built from a name and a fixed tail: the name is translated on its own. */
const RULES: [RegExp, (m: RegExpMatchArray) => string | null][] = [
  [/^(.+) γύρω από το (%)\. Δεν σου κάνει; Αναίρεση\.$/, (m) => `${sub(m[1])} around ${m[2]}. Not right? Undo.`],
  [/^(.+): # πλάνα\. Δεν σου κάνει; Αναίρεση\.$/, (m) => `${sub(m[1])}: # shots. Not right? Undo.`],
  [/^(.+)\. Δεν σου κάνει; Αναίρεση\.$/, (m) => `${sub(m[1])}. Not right? Undo.`],
  [/^Πλάνο #: (.+)$/, (m) => (D[m[1]] ? `Shot #: ${D[m[1]]}` : null)],
]
const sub = (k: string) => D[k] ?? k

const NUM = /\d+(?:[.,]\d+)?/g
const LET = /(^|[\s(])([A-D])(?=$|[\s:,.·)])/g
const GREEK = /[Ͱ-Ͽἀ-῿]/

function lookup(text: string): string | null {
  const nums: string[] = []
  const lets: string[] = []
  const key = text.replace(NUM, (n) => (nums.push(n.replace(',', '.')), '#')).replace(LET, (_, a: string, l: string) => (lets.push(l), `${a}%`))
  let out: string | null | undefined = D[key]
  if (out === undefined) for (const [re, fn] of RULES) {
    const m = key.match(re)
    if (m && (out = fn(m)) !== null) break
  }
  if (out === undefined || out === null) return null
  let i = 0
  let j = 0
  return out.replace(/#/g, () => nums[i++] ?? '#').replace(/%/g, () => lets[j++] ?? '%')
}

/** A Greek string in the language of the interface. Unknown strings come back as they are. */
export function tr(text: string): string {
  if (lang === 'el' || !GREEK.test(text)) return text
  const t = text.trim()
  const hit = lookup(t)
  if (hit !== null) return text.replace(t, hit)
  // "Άνθρωπος A · Νίκος": each part on its own, a name stays a name
  if (t.includes(' · ')) return text.replace(t, t.split(' · ').map((p) => lookup(p) ?? p).join(' · '))
  return text
}

const ATTRS = ['placeholder', 'aria-label', 'title']
function translate(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    const v = root.nodeValue || ''
    if (GREEK.test(v) && !(root.parentElement && root.parentElement.closest('textarea, script, style'))) {
      const n = tr(v)
      if (n !== v) root.nodeValue = n
    }
    return
  }
  if (!(root instanceof Element)) return
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes: Node[] = []
  while (walk.nextNode()) nodes.push(walk.currentNode)
  nodes.forEach(translate)
  for (const el of [root, ...root.querySelectorAll('[placeholder],[aria-label],[title]')])
    for (const a of ATTRS) {
      const v = el.getAttribute(a)
      if (v && GREEK.test(v)) el.setAttribute(a, tr(v))
    }
}

/** Starts the translation of everything on the page, now and as it changes. Does nothing in Greek. */
export function startI18n(): void {
  document.documentElement.lang = lang
  if (lang === 'el') return
  translate(document.body)
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') translate(m.target)
      else m.addedNodes.forEach(translate)
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true })
}
