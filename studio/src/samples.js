/* Five sample projects to look around with (Alex, 14 Dec 2026: "five projects full of information, as an example").
   Each carries what the tools will use when they arrive: scenes, shoot days, crew, cast, locations, budget lines.
   The covers are drawn here (light, colour, grain), so nothing loads from outside. */
import { uid } from './data.js'

const SAMPLES = [
  {
    artist: '', shortTitle: 'Αλάτι', category: 'Film', client: 'Mad Lions Films', status: 'Active', startDate: '2027-03-08',
    notes: 'Μεγάλου μήκους, 98 λεπτά. Ένας ψαράς στη Σαντορίνη και η κόρη που γυρίζει μετά από 12 χρόνια. Γύρισμα 24 ημέρες, Μάρτιος 2027. Συμπαραγωγή με ΕΚΚ, αίτηση κατατέθηκε.',
    palette: ['#0b2a3a', '#2f7d8c', '#f2c879'], light: [0.72, 0.28],
    scenes: [
      ['1', 'EXT. ΛΙΜΑΝΑΚΙ - ΞΗΜΕΡΩΜΑ', 'Ο Στέλιος λύνει τη βάρκα. Η θάλασσα λάδι.'],
      ['2', 'INT. ΚΑΪΚΙ - ΜΕΡΑ', 'Δίχτυα άδεια. Το ραδιόφωνο λέει για καιρό.'],
      ['3', 'EXT. ΠΡΟΚΥΜΑΙΑ - ΜΕΡΑ', 'Η Ελένη κατεβαίνει από το πλοίο με μία βαλίτσα.'],
      ['4', 'INT. ΣΠΙΤΙ ΣΤΕΛΙΟΥ - ΒΡΑΔΥ', 'Δείπνο σε σιωπή. Το πιάτο της μητέρας στη θέση του.'],
      ['5', 'EXT. ΚΑΛΝΤΕΡΑ - ΔΥΣΗ', 'Πατέρας και κόρη βλέπουν τον ήλιο. Κανείς δεν μιλά πρώτος.'],
      ['6', 'EXT. ΑΛΥΚΕΣ - ΜΕΡΑ', 'Η Ελένη βρίσκει τα γράμματα της μητέρας της.'],
    ],
    days: ['2027-03-08', '2027-03-09', '2027-03-10', '2027-03-12'],
    crew: [['Σκηνοθεσία', 'Alex Konstantinidis'], ['Διεύθυνση φωτογραφίας', 'Νίκος Παππάς'], ['Παραγωγή', 'Μαρία Λαμπράκη'], ['Σκηνικά', 'Δέσποινα Κ.'], ['Ήχος', 'Γιώργος Ζ.']],
    cast: [['Στέλιος', 'Γιάννης Στάνκογλου'], ['Ελένη', 'Μαρία Πρωτόπαππα']],
    locations: ['Αμμούδι, Οία', 'Αλυκές Μεγαλοχωρίου', 'Καλντέρα, Ημεροβίγλι'],
    budget: [['Συνεργείο', 68000], ['Εξοπλισμός κάμερας', 24000], ['Διαμονή και μετακινήσεις', 31000], ['Σκηνικά και ενδυματολογία', 18000], ['Post-production', 42000]],
  },
  {
    artist: 'Γιάννης Φακίνος', shortTitle: 'Ματάρες μου', category: 'Music Video', client: 'Minos EMI', status: 'Active', startDate: '2026-12-20',
    notes: 'Βιντεοκλίπ 3:40. Μία λήψη σε ταράτσα στο Μεταξουργείο, η πόλη ανάβει πίσω του. Παράδοση 15 Ιανουαρίου. Κάθετη εκδοχή 9:16 για Reels και TikTok.',
    palette: ['#1a0b2e', '#7a2a8c', '#ff7a59'], light: [0.3, 0.35],
    scenes: [
      ['1', 'EXT. ΤΑΡΑΤΣΑ - ΣΟΥΡΟΥΠΟ', 'Οπένινγκ: ο Γιάννης με την πλάτη, η πόλη ροζ.'],
      ['2', 'EXT. ΤΑΡΑΤΣΑ - ΜΠΛΕ ΩΡΑ', 'Ρεφρέν: steadicam γύρω του, οι λάμπες ανάβουν μία μία.'],
      ['3', 'EXT. ΤΑΡΑΤΣΑ - ΝΥΧΤΑ', 'Φινάλε: μόνος, μια λάμπα, ζουμ out στην Ακρόπολη.'],
    ],
    days: ['2026-12-20'],
    crew: [['Σκηνοθεσία', 'Alex Konstantinidis'], ['DoP', 'Λευτέρης Μ.'], ['Steadicam', 'Πάνος Δ.'], ['Gaffer', 'Τάσος Ρ.']],
    cast: [['Τραγουδιστής', 'Γιάννης Φακίνος']],
    locations: ['Ταράτσα, Μεταξουργείο'],
    budget: [['Συνεργείο', 4200], ['Φωτισμός', 1800], ['Steadicam', 900], ['Post και χρώμα', 2400]],
  },
  {
    artist: 'Nike', shortTitle: 'Run Athens', category: 'Ad', client: 'Nike Hellas', status: 'Active', startDate: '2027-01-18',
    notes: 'Διαφήμιση 30" και 15" για τον Μαραθώνιο. Τρεις δρομείς, τρεις γειτονιές, μία αυγή. Έγκριση storyboard από την Wieden+Kennedy την Παρασκευή.',
    palette: ['#08131f', '#1e4b7a', '#ff4a1c'], light: [0.62, 0.22],
    scenes: [
      ['1', 'EXT. ΚΑΛΛΙΜΑΡΜΑΡΟ - ΑΥΓΗ', 'Η Δανάη δένει τα κορδόνια. Ανάσα στο κρύο.'],
      ['2', 'EXT. ΦΙΛΟΠΑΠΠΟΥ - ΑΥΓΗ', 'Ο Άρης ανεβαίνει τρέχοντας, η πόλη από κάτω.'],
      ['3', 'EXT. ΠΕΙΡΑΙΩΣ - ΠΡΩΙ', 'Ο Κώστας περνά ανάμεσα σε φορτηγά. Τελικό πλάνο προϊόντος.'],
      ['4', 'EXT. ΠΑΡΑΛΙΑΚΗ - ΠΡΩΙ', 'Οι τρεις τρέχουν μαζί. Packshot.'],
    ],
    days: ['2027-01-18', '2027-01-19'],
    crew: [['Σκηνοθεσία', 'Alex Konstantinidis'], ['DoP', 'Νίκος Παππάς'], ['Executive producer', 'Ελένη Β.'], ['Styling', 'Κατερίνα Σ.'], ['Drone', 'SkyLab']],
    cast: [['Δρομέας 1', 'Δανάη Π.'], ['Δρομέας 2', 'Άρης Λ.'], ['Δρομέας 3', 'Κώστας Ν.']],
    locations: ['Καλλιμάρμαρο', 'Λόφος Φιλοπάππου', 'Λιμάνι Πειραιά', 'Παραλιακή Φαλήρου'],
    budget: [['Συνεργείο', 38000], ['Άδειες χώρων', 6500], ['Drone και FPV', 7200], ['Ηθοποιοί', 9000], ['Post, VFX, ήχος', 21000]],
  },
  {
    artist: '', shortTitle: 'Οι Γείτονες', category: 'Series', client: 'ERTFLIX', status: 'Active', startDate: '2027-04-12',
    notes: 'Κωμική σειρά, 8 επεισόδια των 30 λεπτών. Μια πολυκατοικία στην Κυψέλη, έξι διαμερίσματα, ένας κοινόχρηστος λογαριασμός. Writers room μέχρι τέλος Φεβρουαρίου.',
    palette: ['#14231c', '#3d7a5a', '#e9d27a'], light: [0.25, 0.3],
    scenes: [
      ['101', 'INT. ΕΙΣΟΔΟΣ ΠΟΛΥΚΑΤΟΙΚΙΑΣ - ΠΡΩΙ', 'Ο διαχειριστής κρεμάει το σημείωμα για το πετρέλαιο.'],
      ['102', 'INT. ΑΣΑΝΣΕΡ - ΠΡΩΙ', 'Τέσσερις γείτονες, ένα ασανσέρ, κανείς δεν πατάει όροφο.'],
      ['103', 'INT. ΔΙΑΜΕΡΙΣΜΑ 3Β - ΜΕΡΑ', 'Η κυρία Ρούλα ακούει τα πάντα από τον τοίχο.'],
      ['104', 'EXT. ΤΑΡΑΤΣΑ - ΒΡΑΔΥ', 'Γενική συνέλευση με ένα μπουκάλι κρασί.'],
      ['105', 'INT. ΥΠΟΓΕΙΟ - ΝΥΧΤΑ', 'Ο λέβητας κάνει έναν ήχο που δεν έχει ξανακούσει κανείς.'],
    ],
    days: ['2027-04-12', '2027-04-13', '2027-04-14', '2027-04-15', '2027-04-16'],
    crew: [['Σκηνοθεσία', 'Alex Konstantinidis'], ['Σενάριο', 'Writers room (4)'], ['DoP', 'Λευτέρης Μ.'], ['Παραγωγή', 'Μαρία Λαμπράκη'], ['Casting', 'Άννα Τ.']],
    cast: [['Διαχειριστής', 'Θανάσης Τσαλταμπάσης'], ['Κυρία Ρούλα', 'Ελισάβετ Κωνσταντινίδου'], ['Μάκης', 'Γιάννης Τσιμιτσέλης']],
    locations: ['Πολυκατοικία, Φωκίωνος Νέγρη', 'Studio Γαλάτσι (ασανσέρ, υπόγειο)'],
    budget: [['Συνεργείο (40 ημέρες)', 210000], ['Ηθοποιοί', 140000], ['Studio και σκηνικά', 65000], ['Post-production', 80000]],
  },
  {
    artist: '', shortTitle: 'Αθήνα 3:00', category: 'Short', client: '', status: 'Delivered', startDate: '2026-10-04',
    notes: 'Μικρού μήκους 14 λεπτών. Ένας ταξιτζής και μια νύχτα στο κέντρο. Παραδόθηκε, μπήκε στο Φεστιβάλ Δράμας 2026 (διαγωνιστικό). Επόμενο: Clermont-Ferrand.',
    palette: ['#0a0a12', '#2a2350', '#ffb347'], light: [0.68, 0.4],
    scenes: [
      ['1', 'INT. ΤΑΞΙ - ΝΥΧΤΑ', 'Ο Μιχάλης μετράει τα ψιλά. Το ραδιοταξί σωπαίνει.'],
      ['2', 'EXT. ΟΜΟΝΟΙΑ - ΝΥΧΤΑ', 'Μια γυναίκα με νυφικό σηκώνει το χέρι.'],
      ['3', 'INT. ΤΑΞΙ - ΝΥΧΤΑ', 'Κουβέντα που δεν θα γινόταν στο φως.'],
      ['4', 'EXT. ΛΥΚΑΒΗΤΤΟΣ - ΧΑΡΑΜΑΤΑ', 'Η πόλη από ψηλά. Το ταξίμετρο ακόμα τρέχει.'],
    ],
    days: ['2026-10-04', '2026-10-05'],
    crew: [['Σκηνοθεσία', 'Alex Konstantinidis'], ['DoP', 'Νίκος Παππάς'], ['Μοντάζ', 'Χρήστος Β.']],
    cast: [['Μιχάλης', 'Βασίλης Μπισμπίκης'], ['Η νύφη', 'Έλλη Τρίγγου']],
    locations: ['Ομόνοια', 'Πατησίων', 'Λυκαβηττός'],
    budget: [['Συνεργείο', 9500], ['Car rig', 2200], ['Post', 4800]],
  },
]

/* a cover: the palette as light falling across the frame, a horizon, film grain, a soft vignette */
function cover([a, b, c], [lx, ly], seed) {
  const n = 640
  const cv = document.createElement('canvas')
  cv.width = cv.height = n
  const g = cv.getContext('2d')
  const base = g.createLinearGradient(0, 0, n, n)
  base.addColorStop(0, a); base.addColorStop(1, b)
  g.fillStyle = base; g.fillRect(0, 0, n, n)
  const glow = g.createRadialGradient(lx * n, ly * n, 0, lx * n, ly * n, n * 0.75)
  glow.addColorStop(0, c); glow.addColorStop(0.35, `${c}66`); glow.addColorStop(1, `${c}00`)
  g.globalCompositeOperation = 'screen'; g.fillStyle = glow; g.fillRect(0, 0, n, n)
  g.globalCompositeOperation = 'source-over'
  // a horizon of soft hills or rooftops
  let r = seed * 9301 + 49297
  const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280 }
  g.fillStyle = `${a}dd`
  g.beginPath(); g.moveTo(0, n)
  for (let x = 0; x <= n; x += n / 16) g.lineTo(x, n * (0.68 + rnd() * 0.12))
  g.lineTo(n, n); g.closePath(); g.fill()
  const vig = g.createRadialGradient(n / 2, n / 2, n * 0.3, n / 2, n / 2, n * 0.75)
  vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,.55)')
  g.fillStyle = vig; g.fillRect(0, 0, n, n)
  const img = g.getImageData(0, 0, n, n)
  for (let i = 0; i < img.data.length; i += 4) { const k = (rnd() - 0.5) * 22; img.data[i] += k; img.data[i + 1] += k; img.data[i + 2] += k }
  g.putImageData(img, 0, 0)
  return cv.toDataURL('image/jpeg', 0.82)
}

export function sampleProjects() {
  const now = new Date().toISOString()
  return SAMPLES.map((s, i) => {
    const { palette, light, scenes, days, crew, cast, locations, budget, ...rest } = s
    return {
      id: uid(),
      ...rest,
      title: [rest.artist, rest.shortTitle].filter(Boolean).join(' - '),
      coverThumb: cover(palette, light, i + 3),
      sample: true,
      scenes: scenes.map(([num, heading, summary]) => ({ id: uid(), num, heading, summary })),
      shootDays: days.map((date) => ({ id: uid(), date })),
      crew: crew.map(([role, name]) => ({ id: uid(), role, name })),
      cast: cast.map(([role, name]) => ({ id: uid(), role, name })),
      locations: locations.map((name) => ({ id: uid(), name })),
      budget: { currency: 'EUR', lines: budget.map(([label, amount]) => ({ id: uid(), label, amount })) },
      createdAt: now,
      updatedAt: now,
    }
  })
}
