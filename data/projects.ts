export type BilingualText = { en: string; el: string };

export type ProjectFeature = {
  title: BilingualText;
  description: BilingualText;
  type: "iframe" | "image" | "mobile-portrait" | "mobile-landscape" | "monitor";
  mediaUrl: string;
};

export type SubApp = {
  id: string;
  title: BilingualText;
  features: ProjectFeature[];
};

export type Ecosystem = {
  id: string;
  title: string;
  shortDescription: BilingualText;
  team: string[];
  roles: BilingualText[];
  releaseDate: string;
  platforms: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  repositories?: { name: string; url: string }[];
  apps: SubApp[];
};

export const projectsData: Ecosystem[] = [
  {
    id: "urban-fade",
    title: "Urban Fade CMS",
    shortDescription: {
      en: "Bilingual Booking System with Full Admin Dashboard & Automated Reminders.",
      el: "Δίγλωσσο Σύστημα Κρατήσεων με Πλήρες Admin Dashboard και Αυτόματες Υπενθυμίσεις.",
    },
    team: ["Thomas Chasiotis"],
    roles: [
      { en: "Creator & Owner", el: "Δημιουργός & Ιδιοκτήτης" },
      { en: "Full-Stack Developer", el: "Full-Stack Προγραμματιστής" },
      { en: "UI/UX & Graphic Designer", el: "UI/UX & Graphic Designer" },
      {
        en: "System & Database Architect",
        el: "Αρχιτέκτονας Συστημάτων & Βάσεων Δεδομένων",
      },
    ],
    releaseDate: "2026-09",
    platforms: ["Web"],
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "PostgreSQL",
      "Prisma",
      "Neon",
      "Vercel",
      "Stripe API",
      "Remove.bg API",
    ],
    liveUrl: "https://barbershop-demo-theta.vercel.app",
    githubUrl: "https://github.com/TChasiotis/barbershop-cms",
    apps: [
      {
        id: "client-app",
        title: { en: "Client Booking App", el: "Εφαρμογή Πελατών" },
        features: [
          {
            title: { en: "The Digital Storefront", el: "Η Ψηφιακή Βιτρίνα" },
            description: {
              en: "A premium, fully responsive landing page built with Next.js, serving as the first point of contact for clients.",
              el: "Μια premium, πλήρως responsive αρχική σελίδα, που αποτελεί το πρώτο σημείο επαφής με τον πελάτη.",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app",
          },
          {
            title: { en: "Dynamic Gallery", el: "Δυναμικό Carousel" },
            description: {
              en: "An interactive gallery showcasing haircuts and styles, instantly capturing the visitor's attention.",
              el: "Ένα διαδραστικό carousel με φωτογραφίες που τραβάει αμέσως την προσοχή του επισκέπτη.",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app/#gallery",
          },
          {
            title: { en: "Offerings & Trust", el: "Υπηρεσίες & Αξιοπιστία" },
            description: {
              en: "Real-time fetching of services, products, and customer reviews to build trust before the booking process.",
              el: "Άντληση υπηρεσιών, προϊόντων και αξιολογήσεων σε πραγματικό χρόνο για χτίσιμο εμπιστοσύνης πριν την κράτηση.",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app/#services",
          },
          {
            title: {
              en: "Interactive Booking Flow",
              el: "Διαδραστική Ροή Κράτησης",
            },
            description: {
              en: "Try it out! Select a service, date, time, and details. (Stripe checkout is blocked inside iframes—visit the live URL to test). Post-booking, emails are dispatched via Cron Jobs.",
              el: "Δοκιμάστε το! Επιλογή υπηρεσίας, ημέρας, ώρας και στοιχείων. (Η πληρωμή Stripe απαιτεί το κανονικό URL). Με την ολοκλήρωση, τα emails στέλνονται μέσω Cron Job.",
            },
            type: "iframe",
            mediaUrl:
              "https://barbershop-demo-theta.vercel.app/booking?lang=en",
          },
        ],
      },
      {
        id: "admin-dashboard",
        title: { en: "Admin Dashboard", el: "Πίνακας Ελέγχου Admin" },
        features: [
          {
            title: { en: "Admin: Daily Agenda", el: "Admin: Ημερήσια Ατζέντα" },
            description: {
              en: "Navigate the dashboard! Start with full control over appointments (reschedule, cancel). Note: NextAuth middleware.ts was bypassed specifically for this demo.",
              el: "Περιηγηθείτε στο dashboard! Ξεκινήστε με την πλήρη διαχείριση ραντεβού. (Σημείωση: Το middleware.ts του NextAuth αφαιρέθηκε αποκλειστικά για την παρουσίαση).",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app/admin",
          },
          {
            title: {
              en: "Content Management (CMS)",
              el: "Διαχείριση Περιεχομένου",
            },
            description: {
              en: "Click on the 'Services' or 'Products' tabs. The owner can effortlessly update pricing, durations, and homepage carousel images without touching code.",
              el: "Πατήστε στα tabs 'Services' ή 'Products'. Ο ιδιοκτήτης ενημερώνει άμεσα τιμές, διάρκειες και το Carousel φωτογραφιών χωρίς να γράψει γραμμή κώδικα.",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app/admin",
          },
          {
            title: { en: "Business Analytics", el: "Στατιστικά Επιχείρησης" },
            description: {
              en: "Switch to the 'Statistics' tab for deep insights. Tracks revenue, most booked services, and identifies peak booking hours.",
              el: "Μεταβείτε στο tab 'Στατιστικά' για λεπτομερή ανάλυση. Παρακολούθηση εσόδων, δημοφιλέστερων υπηρεσιών και ωρών αιχμής.",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app/admin",
          },
          {
            title: {
              en: "Smart Anti-No-Show System",
              el: "Σύστημα Προστασίας",
            },
            description: {
              en: "Check the 'Blocked Days' and 'Strikes' sections. Features a calendar to block dates, plus an automated blacklist for clients missing 3 appointments.",
              el: "Δείτε τα tabs 'Blocked Days' και 'Strikes'. Περιλαμβάνει κλείσιμο ημερομηνιών και ένα αυτόματο σύστημα blacklist για 3 ακυρωμένα ραντεβού.",
            },
            type: "iframe",
            mediaUrl: "https://barbershop-demo-theta.vercel.app/admin",
          },
        ],
      },
    ],
  },
  {
    id: "zucchero",
    title: "Zucchero Ecosystem",
    shortDescription: {
      en: "Enterprise solution for order management (Customer Menu, Admin, Waiter PDA).",
      el: "Ολοκληρωμένη λύση παραγγελιών (Μενού Πελατών, Διαχείριση, PDA Σερβιτόρων).",
    },
    team: ["Thomas Chasiotis"],
    roles: [
      { en: "Creator", el: "Δημιουργός" },
      { en: "Full-Stack Developer", el: "Full-Stack Προγραμματιστής" },
      { en: "UI/UX & Graphic Designer", el: "UI/UX & Graphic Designer" },
      {
        en: "System & Database Architect",
        el: "Αρχιτέκτονας Συστημάτων & Βάσεων Δεδομένων",
      },
      { en: "IT & Tech Support", el: "Τεχνική Υποστήριξη & IT" },
    ],
    releaseDate: "2025-11",
    platforms: ["Web", "Mobile"],
    techStack: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "SQLite",
      "Drizzle",
      "Turso",
      "Cloudflare",
      "Gemini API",
      "Kotlin",
      "React-Native",
      "Expo",
    ],
    liveUrl: "https://zucchero.gr",
    repositories: [
      { name: "Web App", url: "https://github.com/TChasiotis/zucchero.cafe" },
      { name: "Waiter PDA", url: "https://github.com/TChasiotis/zucchero_pda" },
      {
        name: "Admin Dashboard",
        url: "https://github.com/TChasiotis/zucchero_admin",
      },
    ],
    apps: [
      {
        id: "customer-web",
        title: { en: "Customer Web App", el: "Εφαρμογή Πελατών" },
        features: [
          {
            title: { en: "The Digital Storefront", el: "Η Ψηφιακή Βιτρίνα" },
            description: {
              en: "A premium landing page capturing the essence of the historic pastry shop. Features an 8-language selector directly in the header.",
              el: "Μια premium αρχική σελίδα σχεδιασμένη να αποπνέει την αίσθηση του ιστορικού ζαχαροπλαστείου. Διαθέτει επιλογή 8 γλωσσών ψηλά στο μενού.",
            },
            type: "iframe",
            mediaUrl: "https://zucchero.gr",
          },
          {
            title: { en: "Dynamic Anchor Routing", el: "Ομαλή Πλοήγηση" },
            description: {
              en: "Seamless scroll-to-anchor routing. Notice how the iframe flawlessly handles the '#' URL changes, syncing the view with the scroll.",
              el: "Ομαλή μετάβαση στα anchors της σελίδας. Παρατηρήστε πώς το iframe συγχρονίζει τέλεια την προβολή με το URL.",
            },
            type: "iframe",
            mediaUrl: "https://zucchero.gr/#specialties",
          },
          {
            title: {
              en: "In-Store QR Experience",
              el: "Εμπειρία QR στο Κατάστημα",
            },
            description: {
              en: "Bridging physical and digital worlds. Customers scanning the table QR code land on this custom, scrollable welcome screen to select their preferred language.",
              el: "Γεφυρώνοντας το φυσικό με το ψηφιακό. Οι πελάτες σκανάρουν το QR του τραπεζιού και επιλέγουν γλώσσα σε αυτή την ειδικά διαμορφωμένη welcome screen.",
            },
            type: "iframe",
            mediaUrl: "https://zucchero.gr/menu/welcome",
          },
          {
            title: {
              en: "Interactive Digital Menu",
              el: "Ψηφιακός Κατάλογος & Αλλεργιογόνα",
            },
            description: {
              en: "The core product catalog. Features live search, horizontal category filtering, and highly visible, color-coded allergen & dietary tags (Vegan, Gluten-Free) ensuring customer safety.",
              el: "Ο βασικός κατάλογος. Διαθέτει ζωντανή αναζήτηση, φίλτρα κατηγοριών και χρωματικά κωδικοποιημένες ετικέτες αλλεργιογόνων (Vegan, Gluten-Free) για την απόλυτη ασφάλεια του πελάτη.",
            },
            type: "iframe",
            mediaUrl: "https://zucchero.gr/menu?lang=en",
          },
        ],
      },
      {
        id: "waiter-pda",
        title: { en: "Waiter PDA App", el: "Σύστημα PDA" },
        features: [
          {
            title: { en: "Live Table Management", el: "Διαχείριση Τραπεζιών" },
            description: {
              en: "A robust landscape UI tailored for fast-paced environments. Waiters can instantly monitor table statuses (Free, In Progress, Completed) and syncs in real-time.",
              el: "Οριζόντιο UI φτιαγμένο για ταχύτητα. Οι σερβιτόροι ελέγχουν άμεσα την κατάσταση (Ελεύθερο, Σε Επεξεργασία) με συγχρονισμό σε πραγματικό χρόνο.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-tables.jpg",
          },
          {
            title: { en: "Fast-Paced Ordering", el: "Γρήγορη Παραγγελιοληψία" },
            description: {
              en: "An intuitive digital catalog categorized for speed. Large tap targets reduce errors during rush hours.",
              el: "Ένας διαισθητικός κατάλογος βελτιστοποιημένος για ταχύτητα. Μεγάλα κουμπιά που ελαχιστοποιούν τα λάθη στις ώρες αιχμής.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-menu.jpg",
          },
          {
            title: { en: "Advanced Modifiers", el: "Προσαρμογή Προϊόντος" },
            description: {
              en: "Handling complex business logic seamlessly. Staff can customize sweetener types, milk options, or add specific extras with a single tap.",
              el: "Διαχείριση πολύπλοκης λογικής με ευκολία. Προσαρμογή τύπου γλυκαντικού, γάλακτος, επικάλυψης και επιπλέον σημειώσεων.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-modifiers.jpg",
          },
          {
            title: { en: "Order Dispatch", el: "Αποστολή & Καλάθι" },
            description: {
              en: "Reviewing the current order before dispatch. The system automatically calculates totals and handles initial receipt requests.",
              el: "Επισκόπηση της παραγγελίας πριν την αποστολή στο παρασκευαστήριο, με αυτόματο υπολογισμό συνόλων.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-cart.jpg",
          },
          {
            title: {
              en: "Service Tracking",
              el: "Παρακολούθηση Σερβιρίσματος",
            },
            description: {
              en: "Waiters can check off items as they are served, ensuring no product is left behind while managing large tables.",
              el: 'Δυνατότητα "τσεκαρίσματος" (Σερβιρίστηκε) ανά είδος, ώστε να μην ξεχαστεί κανένα προϊόν στα μεγάλα τραπέζια.',
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-serve.jpg",
          },
          {
            title: { en: "Dynamic Checkout Routing", el: "Επιλογή Πληρωμής" },
            description: {
              en: "When a table is ready to leave, the system prompts the waiter to choose between a collective payment or splitting the bill.",
              el: "Όταν το τραπέζι κλείνει, το σύστημα δρομολογεί έξυπνα τον σερβιτόρο να επιλέξει: Πληρωμή Μαζί ή Ξεχωριστά.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-payment-choice.jpg",
          },
          {
            title: {
              en: "Active Order Management",
              el: "Διαχείριση Ενεργής Παραγγελίας",
            },
            description: {
              en: "Waiters can edit or remove items on the fly. The system visually tracks item-level payment methods (Cash/Card) using clear indicators, keeping the table state perfectly organized.",
              el: "Άμεση επεξεργασία ή αφαίρεση ειδών. Το σύστημα παρακολουθεί οπτικά τον τρόπο πληρωμής (Μετρητά/Κάρτα) ανά είδος, διατηρώντας την πλήρη εικόνα του τραπεζιού.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-processing.jpg",
          },
          {
            title: { en: "Granular Split Bills", el: "Ανεξάρτητα Split Bills" },
            description: {
              en: "Enterprise-level checkout. Waiters can split payments per item, assigning different payment methods (Cash/Card) and issuing partial receipts.",
              el: "Λογική πληρωμών επιχειρηματικού επιπέδου. Διαχωρισμός λογαριασμού ανά είδος με διαφορετικό τρόπο πληρωμής (Μετρητά/Κάρτα) και ανεξάρτητες αποδείξεις.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-split.jpg",
          },
          {
            title: { en: "Daily Revenue & History", el: "Ιστορικό & Έσοδα" },
            description: {
              en: "A built-in ledger for waiters to track their daily history, table turnaround times, and total processed revenue.",
              el: "Ενσωματωμένο ιστορικό για την παρακολούθηση του ημερήσιου τζίρου, της διάρκειας τραπεζιών και των κλειστών παραγγελιών.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-history.jpg",
          },
          {
            title: {
              en: "Cross-Device Ingredient Sync",
              el: "Συγχρονισμός Υλικών & Αποθεμάτων",
            },
            description: {
              en: "Centralized real-time database management. Toggling an ingredient's availability immediately syncs the state across all connected waiter PDAs.",
              el: "Κεντρική διαχείριση βάσης σε πραγματικό χρόνο. Η αλλαγή διαθεσιμότητας σε ένα υλικό ενημερώνει άμεσα όλα τα ενεργά PDA των σερβιτόρων.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-materials.jpg",
          },
          {
            title: {
              en: "Live Admin-to-PDA Sync",
              el: "Live Επικοινωνία με το Admin Panel",
            },
            description: {
              en: "System-wide synchronization. If an admin hides a sold-out product from the dashboard, the PDA menus update instantly to prevent invalid orders.",
              el: "Συγχρονισμός σε όλο το οικοσύστημα. Αν η διεύθυνση κρύψει ένα εξαντλημένο προϊόν, οι κατάλογοι στα PDA ενημερώνονται ακαριαία για αποφυγή λαθών.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/pda-sync.jpg",
          },
        ],
      },
      {
        id: "admin-dashboard",
        title: { en: "Admin Dashboard", el: "Πίνακας Ελέγχου Admin" },
        features: [
          {
            title: { en: "Centralized Catalog", el: "Κεντρικός Κατάλογος" },
            description: {
              en: "The control center. Admins can view the entire digital catalog by category, monitor prices, and initiate quick edits directly from their smartphone.",
              el: "Το κέντρο ελέγχου. Η διεύθυνση βλέπει τον ψηφιακό κατάλογο ανά κατηγορία και κάνει γρήγορες επεξεργασίες απευθείας από το κινητό.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-list.jpg",
          },
          {
            title: {
              en: "Quick Edit & Stock Availability",
              el: "Γρήγορη Επεξεργασία & Διαθεσιμότητα",
            },
            description: {
              en: "Instant item updates supporting price changes, unit adjustments, a one-tap 'Out of Stock' toggle that hides items from customers, and 'Top 10' featuring.",
              el: "Άμεση τροποποίηση τιμής και μονάδας μέτρησης, διακόπτης «Εξαντλήθηκε» που κρύβει αυτόματα το προϊόν από τον κατάλογο και σήμανση «Top 10».",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-edit-product.jpg",
          },
          {
            title: {
              en: "Allergen & Dietary Management",
              el: "Διαχείριση Αλλεργιογόνων",
            },
            description: {
              en: "Granular dietary and allergen toggles per product (Vegan, Gluten-Free, Egg, Dairy, Nuts, Soy) synced directly to the customer menu.",
              el: "Αναλυτικοί διακόπτες αλλεργιογόνων και διατροφικών ενδείξεων ανά προϊόν (Vegan, Χωρίς Γλουτένη, Αυγό, Γαλακτοκομικά, Ξηροί Καρποί, Σόγια).",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-allergens.jpg",
          },
          {
            title: {
              en: "In-Category Product Ordering",
              el: "Ταξινόμηση Προϊόντων",
            },
            description: {
              en: "Fine-grained control over item display order within each category using quick priority controls to highlight featured items.",
              el: "Πλήρης έλεγχος της σειράς εμφάνισης των προϊόντων μέσα σε κάθε κατηγορία με βέλη άμεσης μετακίνησης κορυφής ή θέσης.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-product-sort.jpg",
          },
          {
            title: {
              en: "Live Layout Sorter",
              el: "Δυναμική Ταξινόμηση Κατηγοριών",
            },
            description: {
              en: "Admins maintain full control over the UI. Categories can be toggled on/off or reordered in real-time to match physical store availability.",
              el: "Πλήρης έλεγχος του UI. Οι κατηγορίες κρύβονται ή αλλάζουν σειρά (πάνω/κάτω) σε πραγματικό χρόνο για να αντικατοπτρίζουν τη βιτρίνα του μαγαζιού.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-sort.jpg",
          },
          {
            title: { en: "Product Data Entry", el: "Εισαγωγή Νέου Προϊόντος" },
            description: {
              en: "A clean, form-based workflow for creating new menu items with Greek titles and detailed customer-facing descriptions.",
              el: "Καθαρή φόρμα για την προσθήκη νέων προϊόντων με τίτλο και αναλυτική περιγραφή στα ελληνικά.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-new.jpg",
          },
          {
            title: {
              en: "Pricing, Units & Category Assignment",
              el: "Τιμολόγηση & Μονάδες Μέτρησης",
            },
            description: {
              en: "Flexible pricing setup supporting multiple measurement units (Piece, Kilo, Portion) and instant category assignment.",
              el: "Ευέλικτος ορισμός τιμής με υποστήριξη διαφορετικών μονάδων μέτρησης (Κομμάτι, Κιλό, Μερίδα) και ανάθεση κατηγορίας.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-new-units.jpg",
          },
          {
            title: {
              en: "AI-Powered Multilingualism",
              el: "Τεχνητή Νοημοσύνη (8 Γλώσσες)",
            },
            description: {
              en: "To support the 8-language customer app, the admin panel utilizes AI to automatically translate and populate new product descriptions with live quota tracking.",
              el: "Για την υποστήριξη των 8 γλωσσών του πελάτη, το σύστημα αξιοποιεί AI για αυτόματη μετάφραση περιγραφών με παρακολούθηση ορίων χρήσης.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-ai.jpg",
          },
          {
            title: { en: "Integrated WarehouseOps", el: "Διαχείριση Αποθήκης" },
            description: {
              en: "A dedicated module to track physical packaging stock (boxes, trays) complete with location notes, entirely bypassing external inventory software.",
              el: "Ανεξάρτητο module διαχείρισης αποθήκης για τα υλικά συσκευασίας (κουτιά, δίσκοι) με σημειώσεις τοποθεσίας, καταργώντας την ανάγκη εξωτερικού λογισμικού.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-stock.jpg",
          },
          {
            title: {
              en: "Custom Warehouse Items",
              el: "Νέα Είδη & Κατηγορίες Αποθήκης",
            },
            description: {
              en: "Admins can dynamically create new packaging categories and stock items on the fly as store supply needs evolve.",
              el: "Δυναμική προσθήκη νέων ειδών και κατηγοριών συσκευασίας απευθείας από την εφαρμογή ανάλογα με τις ανάγκες του καταστήματος.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-stock-add.jpg",
          },
          {
            title: {
              en: "Store Settings & Service Fee",
              el: "Γενικές Ρυθμίσεις Καταστήματος",
            },
            description: {
              en: "Centralized store configuration allowing managers to adjust table service fees per order in real time.",
              el: "Κεντρικές ρυθμίσεις λειτουργίας που επιτρέπουν την παραμετροποίηση της χρέωσης τραπεζιού (Service Fee) ανά παραγγελία.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/admin-settings.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "spectra-cinemas",
    title: "Spectra Cinemas Ecosystem",
    shortDescription: {
      en: "A complete cinema booking ecosystem featuring a JavaFX desktop client and a native Kotlin mobile app.",
      el: "Ολοκληρωμένο οικοσύστημα κρατήσεων κινηματογράφου με JavaFX desktop εφαρμογή και native Kotlin mobile app.",
    },
    team: ["Thomas Chasiotis"],
    roles: [
      { en: "Creator & Owner", el: "Δημιουργός & Ιδιοκτήτης" },
      { en: "Full-Stack Developer", el: "Full-Stack Προγραμματιστής" },
      { en: "UI/UX & Graphic Designer", el: "UI/UX & Graphic Designer" },
      {
        en: "System & Database Architect",
        el: "Αρχιτέκτονας Συστημάτων & Βάσεων Δεδομένων",
      },
    ],
    releaseDate: "2026-03",
    platforms: ["Desktop", "Mobile"],
    techStack: ["JavaFX", "Kotlin", "Firebase", "Room API"],
    repositories: [
      {
        name: "Desktop App",
        url: "https://github.com/TChasiotis/spectra_cinemas",
      },
      {
        name: "Mobile App",
        url: "https://github.com/TChasiotis/spectra_cinemas_android",
      },
    ],
    apps: [
      {
        id: "spectra-desktop",
        title: { en: "Desktop App (JavaFX)", el: "Desktop App (JavaFX)" },
        features: [
          {
            title: { en: "Digital Movie Catalog", el: "Ψηφιακός Κατάλογος" },
            description: {
              en: "A sleek, dark-themed UI serving as the entry point. Users can browse current and upcoming movies with high-quality visual assets.",
              el: "Σύγχρονο dark-theme UI που λειτουργεί ως το σημείο εισόδου. Οι χρήστες περιηγούνται στις τρέχουσες και προσεχείς ταινίες.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-1-catalog.png",
          },
          {
            title: { en: "Cinema Branches", el: "Δίκτυο Κινηματογράφων" },
            description: {
              en: "A dedicated view for the physical cinema locations, showing detailed contact info and addresses across Greece.",
              el: "Ειδική προβολή για τα φυσικά καταστήματα του δικτύου, με πληροφορίες επικοινωνίας και διευθύνσεις ανά την Ελλάδα.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-2-locations.png",
          },
          {
            title: {
              en: "Integrated Media Player",
              el: "Ενσωματωμένος Player",
            },
            description: {
              en: "Movie details page featuring an embedded video player. High-definition trailers render directly inside the JavaFX application scene.",
              el: "Σελίδα ταινίας με ενσωματωμένο video player. Αναπαραγωγή HD trailers απευθείας μέσα στο περιβάλλον της JavaFX.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-3-movie.png",
          },
          {
            title: {
              en: "Dynamic Branch Selection",
              el: "Δυναμική Επιλογή Τοποθεσίας",
            },
            description: {
              en: "Users can switch between available cinemas on the fly. The scheduling engine instantly recalculates available screening days and times.",
              el: "Επιλογή κινηματογράφου δυναμικά. Ο μηχανισμός προγραμματισμού ανανεώνει άμεσα τις διαθέσιμες ημέρες και ώρες προβολής.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-4-branch.png",
          },
          {
            title: { en: "Time Slot Allocation", el: "Επιλογή Ώρας Προβολής" },
            description: {
              en: "An intuitive UI for picking the exact screening time. The system locks the state and prepares the user for seat selection.",
              el: "Διαισθητικό UI για την επιλογή της ακριβούς ώρας. Το σύστημα κλειδώνει την επιλογή και ετοιμάζεται για την κράτηση θέσεων.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-5-time.png",
          },
          {
            title: { en: "Advanced 2D Seat Grid", el: "Μηχανή 2D Θέσεων" },
            description: {
              en: "A robust JavaFX grid handling large data sets of seats. It visually separates available, reserved, and user-selected seats in real-time.",
              el: "Ένα ισχυρό 2D grid που διαχειρίζεται εκατοντάδες θέσεις. Διαχωρίζει οπτικά τις ελεύθερες, τις κρατημένες (κόκκινο) και τις επιλεγμένες.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-6-2d.png",
          },
          {
            title: { en: "Seat Interaction", el: "Επιλογή Θέσης" },
            description: {
              en: "Clicking a seat instantly updates the internal state manager, highlighting the choice and recalculating ticket costs.",
              el: "Η επιλογή της θέσης (πράσινο) ενημερώνει ακαριαία το state της εφαρμογής και προετοιμάζει το καλάθι.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-7-seat.png",
          },
          {
            title: {
              en: "Immersive 3D Hall Projection",
              el: "3D Εμπειρία Αίθουσας",
            },
            description: {
              en: "Taking the booking experience to the next level. Users can view the seat layout in a 3D perspective relative to the theater screen.",
              el: "Μια μοναδική εμπειρία κράτησης. Οι χρήστες βλέπουν τη διάταξη των θέσεων σε 3D προοπτική σε σχέση με τη γιγαντοθόνη.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-8-3d.png",
          },
          {
            title: {
              en: "F&B Kiosk (Snacks & Drinks)",
              el: "Ψηφιακό Κυλικείο - Φαγητά & Ποτά",
            },
            description: {
              en: "A seamless transition to the kiosk menu. Category-based navigation allows fast switching between snacks and beverages, enhancing the upsell flow.",
              el: "Ομαλή μετάβαση στο μενού του κυλικείου. Η πλοήγηση ανά κατηγορία επιτρέπει τη γρήγορη εναλλαγή ανάμεσα σε σνακς και αναψυκτικά.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-9-kiosk.png",
          },
          {
            title: { en: "Live Order Summary", el: "Δυναμική Σύνοψη" },
            description: {
              en: "A sliding side-cart tracks the entire order. It lists tickets and F&B items, calculating the live total cost effortlessly.",
              el: "Ένα πλαϊνό καλάθι παρακολουθεί όλη την παραγγελία. Συγκεντρώνει εισιτήρια και τρόφιμα, υπολογίζοντας το τελικό κόστος.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-10-cart.png",
          },
          {
            title: { en: "Payment Gateway Integration", el: "Φόρμα Πληρωμής" },
            description: {
              en: "A custom checkout form tracking cardholder data. It dynamically identifies card networks (Visa, Mastercard, Amex) based on bin prefixes.",
              el: "Φόρμα πληρωμής που αναγνωρίζει αυτόματα τον τύπο της κάρτας (Visa, Mastercard, Amex) με βάση τα πρώτα ψηφία.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-11-pay-card.png",
          },
          {
            title: {
              en: "Real-Time Validation",
              el: "Έλεγχος Δεδομένων (Validation)",
            },
            description: {
              en: "Strict regex-based validation ensures secure data entry, instantly notifying the user of errors like expired cards or missing fields.",
              el: "Αυστηροί έλεγχοι (Regex) διασφαλίζουν την ορθή εισαγωγή στοιχείων, με live ειδοποιήσεις για ληγμένες κάρτες ή κενά πεδία.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-12-pay-error.png",
          },
          {
            title: {
              en: "Alternative Payment Methods",
              el: "Πληρωμή στο Ταμείο",
            },
            description: {
              en: "Users can opt to pay in cash. The system registers a provisional booking, enforcing a 20-minute pre-show payment policy.",
              el: "Δυνατότητα πληρωμής με μετρητά. Το σύστημα δεσμεύει προσωρινά τη θέση, απαιτώντας εξόφληση 20 λεπτά πριν την προβολή.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-13-pay-cash.png",
          },
          {
            title: {
              en: "Automated Ticket Generation",
              el: "Έκδοση Ψηφιακού Εισιτηρίου",
            },
            description: {
              en: "Upon success, the system renders a highly detailed digital ticket featuring a unique order ID and a scannable QR Code.",
              el: "Με την ολοκλήρωση, παράγεται το επίσημο ψηφιακό εισιτήριο, εξοπλισμένο με μοναδικό Order ID και QR Code για έλεγχο στην είσοδο.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-14-ticket.png",
          },
          {
            title: { en: "User Booking History", el: "Ιστορικό Χρήστη" },
            description: {
              en: "A dedicated history tab allows users to review past bookings and retrieve their active digital tickets at any time.",
              el: "Το ιστορικό επιτρέπει στους χρήστες να βλέπουν προηγούμενες κρατήσεις τους και να ανακτούν τα ενεργά εισιτήριά τους ανά πάσα στιγμή.",
            },
            type: "monitor",
            mediaUrl: "/images/spectra-15-history.png",
          },
        ],
      },
      {
        id: "spectra-mobile",
        title: { en: "Mobile App (Kotlin)", el: "Mobile App (Kotlin)" },
        features: [
          {
            title: {
              en: "Native Movie Catalog",
              el: "Native Κατάλογος Ταινιών",
            },
            description: {
              en: "A dark-themed native Android interface built in Kotlin, offering smooth browsing through currently screening movies.",
              el: "Dark-theme native Android περιβάλλον σε Kotlin για γρήγορη περιήγηση στις ταινίες που προβάλλονται.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-1-catalog.png",
          },
          {
            title: {
              en: "Adaptive Landscape UI",
              el: "Προσαρμοστικό Landscape UI",
            },
            description: {
              en: "Full orientation support with custom XML/layout configurations that seamlessly expand into a 3-column grid in landscape mode.",
              el: "Πλήρης υποστήριξη οριζόντιου προσανατολισμού με δυναμική αναδιάταξη σε 3 στήλες για μέγιστη αξιοποίηση της οθόνης.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/spectra-mob-2-catalog-land.png",
          },
          {
            title: { en: "Upcoming Releases", el: "Προσεχείς Πρεμιέρες" },
            description: {
              en: "Dedicated Coming Soon section displaying upcoming titles alongside their official release dates.",
              el: "Ειδική ενότητα «Προσεχώς» με όλες τις επερχόμενες ταινίες και τις ημερομηνίες πρεμιέρας τους.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-3-coming-soon.png",
          },
          {
            title: {
              en: "Movie Details & Showtimes",
              el: "Πληροφορίες & Προβολές",
            },
            description: {
              en: "Comprehensive movie view featuring synopsis, age rating, runtime, branch selector, and daily screening hours.",
              el: "Αναλυτική προβολή ταινίας με σύνοψη, καταλληλότητα, διάρκεια, επιλογή κινηματογράφου και ώρες προβολών.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-4-details.png",
          },
          {
            title: {
              en: "In-App Trailer Player",
              el: "Ενσωματωμένος Trailer Player",
            },
            description: {
              en: "Switch seamlessly between the movie poster and an embedded video player with custom playback, volume, and fullscreen controls.",
              el: "Άμεση εναλλαγή ανάμεσα στο πόστερ και στον ενσωματωμένο video player με custom χειριστήρια αναπαραγωγής και ήχου.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-5-trailer.jpg",
          },
          {
            title: {
              en: "Split-Screen Landscape Booking",
              el: "Split-Screen Κράτηση (Landscape)",
            },
            description: {
              en: "In landscape mode, the trailer stays docked on the left while users pick their cinema branch and screening time on the right.",
              el: "Σε οριζόντια προβολή, το trailer παραμένει αριστερά ενώ ο χρήστης επιλέγει κινηματογράφο και ώρα στα δεξιά.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/spectra-mob-6-booking-land.png",
          },
          {
            title: {
              en: "Flexible Auth & Guest Flow",
              el: "Σύνδεση Μέλους ή Επισκέπτη",
            },
            description: {
              en: "Before locking seats, users can sign in, create a new account, or proceed frictionlessly via Guest Checkout.",
              el: "Πριν την επιλογή θέσεων, ο χρήστης μπορεί να συνδεθεί, να εγγραφεί ή να συνεχίσει άμεσα ως επισκέπτης.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-7-auth-gate.png",
          },
          {
            title: { en: "Account Registration", el: "Δημιουργία Λογαριασμού" },
            description: {
              en: "Firebase Authentication sign-up form with date-of-birth selection and real-time password confirmation checks.",
              el: "Φόρμα εγγραφής με Firebase Authentication, επιλογή ημερομηνίας γέννησης και έλεγχο επιβεβαίωσης κωδικού.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-8-register.png",
          },
          {
            title: { en: "Email Verification", el: "Επαλήθευση Email" },
            description: {
              en: "Built-in account verification workflow ensuring valid user emails with one-tap resend and status check.",
              el: "Ολοκληρωμένη ροή επιβεβαίωσης email με δυνατότητα επαναποστολής συνδέσμου και άμεσο έλεγχο κατάστασης.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-9-verify.png",
          },
          {
            title: {
              en: "User Profile & Saved Cards",
              el: "Προφίλ & Αποθηκευμένες Κάρτες",
            },
            description: {
              en: "Members can manage their account details, delete their account, and securely store a preferred payment card.",
              el: "Διαχείριση στοιχείων λογαριασμού και αποθήκευση προτιμώμενης κάρτας πληρωμής για ταχύτερο checkout.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-10-profile.jpg",
          },
          {
            title: {
              en: "Interactive 2D Seat Grid",
              el: "Διαδραστικός Χάρτης Θέσεων",
            },
            description: {
              en: "Landscape-optimized seating chart displaying real-time availability, reserved seats, and active user selections.",
              el: "Οριζόντιος χάρτης αίθουσας που απεικονίζει σε πραγματικό χρόνο τις διαθέσιμες, κρατημένες και επιλεγμένες θέσεις.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/spectra-mob-11-seats-2d.png",
          },
          {
            title: { en: "3D Hall Perspective View", el: "3D Θέαση Αίθουσας" },
            description: {
              en: "Users can preview the exact viewing angle toward the screen from their chosen seat before confirming.",
              el: "Προεπισκόπηση της αίθουσας σε 3D προοπτική, ώστε ο χρήστης να βλέπει την οπτική γωνία προς την οθόνη.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/spectra-mob-12-seats-3d.png",
          },
          {
            title: {
              en: "Mobile Kiosk & Collapsible Cart",
              el: "Κυλικείο & Πτυσσόμενο Καλάθι",
            },
            description: {
              en: "Add snacks and drinks directly to the booking with a persistent bottom cart bar showing the live total.",
              el: "Προσθήκη σνακ και αναψυκτικών στην κράτηση με μόνιμη κάτω μπάρα που ενημερώνει ζωντανά το σύνολο.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-13-kiosk-port.png",
          },
          {
            title: {
              en: "Landscape Split-Screen Kiosk",
              el: "Κυλικείο Split-Screen (Landscape)",
            },
            description: {
              en: "In landscape orientation, the kiosk menu and itemized cart sit side-by-side for effortless order review.",
              el: "Σε οριζόντια λειτουργία, το μενού του κυλικείου και το αναλυτικό καλάθι εμφανίζονται δίπλα-δίπλα.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/spectra-mob-14-kiosk-land.png",
          },
          {
            title: {
              en: "One-Tap Saved Card Checkout",
              el: "Πληρωμή με Αποθηκευμένη Κάρτα",
            },
            description: {
              en: "Logged-in users can complete payment instantly using their masked preferred card, a new card, or pay at the box office.",
              el: "Άμεση πληρωμή με την αποθηκευμένη κάρτα του μέλους (masked), νέα κάρτα ή εξόφληση στο ταμείο.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-15-pay-saved.png",
          },
          {
            title: {
              en: "Real-Time Card Validation",
              el: "Έλεγχος Κάρτας σε Πραγματικό Χρόνο",
            },
            description: {
              en: "Automatic card network detection (Visa, Mastercard, Amex) paired with strict digit-length and expiration checks.",
              el: "Αυτόματη αναγνώριση τύπου κάρτας (Visa, Mastercard, Amex) με αυστηρό έλεγχο ψηφίων και ημερομηνίας λήξης.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-16-pay-error.png",
          },
          {
            title: { en: "Digital QR Ticket", el: "Ψηφιακό Εισιτήριο QR" },
            description: {
              en: "Instant generation of a scannable QR ticket featuring the movie artwork, hall, seat numbers, and unique Order ID.",
              el: "Άμεση έκδοση ψηφιακού εισιτηρίου με banner ταινίας, αίθουσα, θέσεις, μοναδικό Order ID και QR Code.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-17-ticket-port.png",
          },
          {
            title: {
              en: "Boarding-Pass Landscape Ticket",
              el: "Οριζόντιο Εισιτήριο (Landscape)",
            },
            description: {
              en: "Rotating the device transforms the ticket into a horizontal boarding-pass layout for effortless scanning at the gate.",
              el: "Περιστρέφοντας το κινητό, το εισιτήριο παίρνει μορφή οριζόντιου boarding pass για εύκολο σκανάρισμα.",
            },
            type: "mobile-landscape",
            mediaUrl: "/images/spectra-mob-18-ticket-land.png",
          },
          {
            title: {
              en: "Cloud-Synced Booking History",
              el: "Ιστορικό Κρατήσεων (Cloud)",
            },
            description: {
              en: "All completed bookings are persisted in Firestore so users can revisit past orders and reopen their QR tickets anytime.",
              el: "Όλες οι κρατήσεις αποθηκεύονται στο Firestore, επιτρέποντας ανάκτηση των ενεργών εισιτηρίων ανά πάσα στιγμή.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-19-history.png",
          },
          {
            title: {
              en: "Theater Halls & Specs",
              el: "Αίθουσες & Τεχνικά Χαρακτηριστικά",
            },
            description: {
              en: "Informative overview of Spectra IMAX, Standard, and IMAX 3D halls detailing seating capacity, audio, and projection tech.",
              el: "Αναλυτική παρουσίαση των αιθουσών (IMAX, Standard, IMAX 3D) με χωρητικότητα, ήχο Dolby Atmos και προβολή 8K.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-20-halls.png",
          },
          {
            title: {
              en: "Room DB & Firestore Admin Panel",
              el: "Διαχείριση Room DB & Firestore",
            },
            description: {
              en: "Built-in database management utility supporting full local Room CRUD operations alongside live SQL and Firestore query execution.",
              el: "Ενσωματωμένο εργαλείο διαχείρισης βάσης με πλήρεις ενέργειες CRUD στη Room και εκτέλεση ερωτημάτων σε Room & Firestore.",
            },
            type: "mobile-portrait",
            mediaUrl: "/images/spectra-mob-21-db-admin.png",
          },
        ],
      },
    ],
  },
  {
    id: "omnirig",
    title: "OmniRig",
    shortDescription: {
      en: "A PC hardware e-commerce platform and real-time compatibility PC builder built in JavaFX, Hibernate, and Oracle Database.",
      el: "Πλατφόρμα e-shop εξαρτημάτων PC και PC Builder με έλεγχο συμβατότητας σε πραγματικό χρόνο, σε JavaFX, Hibernate και Oracle Database.",
    },
    team: ["Thomas Chasiotis", "John Pelitis"],
    roles: [
      { en: "Co-Creator", el: "Συνδημιουργός" },
      { en: "FrontEnd Developer", el: "Προγραμματιστής FrontEnd" },
      { en: "UI/UX & Graphic Designer", el: "UI/UX & Graphic Designer" },
    ],
    releaseDate: "2026-12",
    platforms: ["Desktop"],
    techStack: ["Java", "JavaFX", "Hibernate", "Oracle DB", "SQL", "JSON"],
    repositories: [
      {
        name: "Desktop App",
        url: "https://github.com/TChasiotis/omnirig",
      },
    ],
    apps: [
      {
        id: "omnirig-customer",
        title: { en: "Customer Storefront", el: "Εφαρμογή Πελατών" },
        features: [
          {
            title: {
              en: "Hardware Product Catalog",
              el: "Κατάλογος Εξαρτημάτων",
            },
            description: {
              en: "Clean category-based browsing across CPUs, motherboards, RAM, GPUs, coolers, SSDs, cases, and PSUs with live stock indicators.",
              el: "Κατηγοριοποιημένη περιήγηση σε επεξεργαστές, μητρικές, RAM, κάρτες γραφικών, ψύξη, SSD, κουτιά και τροφοδοτικά με ζωντανή διαθεσιμότητα.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-1-catalog.png",
          },
          {
            title: {
              en: "Multi-Criteria Spec Filtering",
              el: "Σύνθετα Φίλτρα Χαρακτηριστικών",
            },
            description: {
              en: "Dynamic category-specific filters (socket, core count, L3 cache, price range, availability) paired with multi-option sorting.",
              el: "Δυναμικά φίλτρα ανά κατηγορία (socket, πυρήνες, L3 cache, εύρος τιμής, διαθεσιμότητα) σε συνδυμό με επιλογές ταξινόμησης.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-2-filters.png",
          },
          {
            title: {
              en: "Instant Component Search",
              el: "Άμεση Αναζήτηση Εξαρτημάτων",
            },
            description: {
              en: "Fast keyword search across the entire hardware inventory with quick add-to-cart actions.",
              el: "Γρήγορη αναζήτηση με λέξεις-κλειδιά σε όλο το απόθεμα του καταστήματος και άμεση προσθήκη στο καλάθι.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-3-search.png",
          },
          {
            title: {
              en: "Real-Time PC Builder",
              el: "PC Builder Πραγματικού Χρόνου",
            },
            description: {
              en: "Interactive system configurator tracking total cost and estimated wattage while enforcing hardware compatibility at every step.",
              el: "Διαδραστικός διαμορφωτής συστήματος που υπολογίζει συνολικό κόστος και κατανάλωση Watt, διασφαλίζοντας συμβατότητα σε κάθε βήμα.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-4-builder-empty.png",
          },
          {
            title: {
              en: "Compatible Part Selection",
              el: "Επιλογή Συμβατών Εξαρτημάτων",
            },
            description: {
              en: "Dedicated selection dialog displaying technical specs (socket, cores/threads, TDP) and price sorting for compatible components.",
              el: "Παράθυρο επιλογής με αναλυτικά τεχνικά χαρακτηριστικά (socket, πυρήνες/νήματα, TDP) και ταξινόμηση τιμής.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-5-builder-select.png",
          },
          {
            title: {
              en: "Dynamic Compatibility Narrowing",
              el: "Δυναμικό Φιλτράρισμα Συμβατότητας",
            },
            description: {
              en: "Selecting a CPU automatically filters downstream options (e.g., matching AM4 motherboards and DDR4 RAM) and updates power draw.",
              el: "Η επιλογή επεξεργαστή φιλτράρει αυτόματα τις συμβατές μητρικές και μνήμες RAM, ενημερώνοντας παράλληλα τα εκτιμώμενα Watt.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-6-builder-filtered.png",
          },
          {
            title: {
              en: "Budget-Based Auto-Build",
              el: "Αυτόματη Σύνθεση βάσει Budget",
            },
            description: {
              en: "Users enter a target budget in euros and the configurator automatically generates balanced, compatible builds.",
              el: "Ο χρήστης εισάγει το συνολικό budget σε ευρώ και το σύστημα παράγει αυτόματα συμβατές συνθέσεις υπολογιστή.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-7-autobuild-budget.png",
          },
          {
            title: {
              en: "Ranked Build Proposals",
              el: "3 Προτάσεις Βελτιστοποίησης",
            },
            description: {
              en: "Generates three tailored options (Balanced All-Round, Max Gaming FPS, Best Value) complete with Performance and Balance scores.",
              el: "Παρουσιάζει τρεις εξειδικευμένες προτάσεις (Balanced All-Round, Max Gaming FPS, Best Value) με βαθμολογίες απόδοσης και ισορροπίας.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-8-autobuild-proposals.png",
          },
          {
            title: {
              en: "Complete 8-Part System Overview",
              el: "Πλήρης Επισκόπηση Σύνθεσης",
            },
            description: {
              en: "Full component breakdown with total pricing, wattage calculation, build saving, technical evaluation, and one-click cart transfer.",
              el: "Αναλυτική σύνοψη όλων των εξαρτημάτων με συνολικό κόστος, κατανάλωση, αποθήκευση, τεχνική αξιολόγηση και μεταφορά στο καλάθι.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-9-builder-complete.png",
          },
          {
            title: {
              en: "Save Custom PC Builds",
              el: "Αποθήκευση Συνθέσεων PC",
            },
            description: {
              en: "Authenticated users can name and store custom configurations directly in the database to reload or order later.",
              el: "Οι συνδεδεμένοι χρήστες μπορούν να ονομάσουν και να αποθηκεύσουν τις συνθέσεις τους στη βάση για μελλοντική φόρτωση ή αγορά.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-10-save-build.png",
          },
          {
            title: {
              en: "User & Admin Authentication",
              el: "Σύνδεση Χρηστών & Διαχειριστών",
            },
            description: {
              en: "Role-based authentication modal seamlessly routing customers to their account and administrators to the Management Console.",
              el: "Σύστημα αυθεντικοποίησης βάσει ρόλων που κατευθύνει τους πελάτες στον λογαριασμό τους και τους διαχειριστές στο Management Console.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-11-login.png",
          },
          {
            title: {
              en: "Customer Account Registration",
              el: "Δημιουργία Λογαριασμού Πελάτη",
            },
            description: {
              en: "Complete onboarding form capturing contact details and shipping address with input validation.",
              el: "Πλήρης φόρμα εγγραφής με καταχώριση στοιχείων επικοινωνίας και διεύθυνσης αποστολής.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-12-register.png",
          },
          {
            title: {
              en: "User Profile & Address Management",
              el: "Προφίλ & Διεύθυνση Αποστολής",
            },
            description: {
              en: "Account dashboard allowing users to view or edit personal and shipping details, or permanently delete their account.",
              el: "Πίνακας λογαριασμού για προβολή και επεξεργασία προσωπικών στοιχείων και διεύθυνσης ή οριστική διαγραφή λογαριασμού.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-13-profile.png",
          },
          {
            title: {
              en: "Saved Builds Library",
              el: "Βιβλιοθήκη Αποθηκευμένων Builds",
            },
            description: {
              en: "View all saved PC configurations with full part summaries and reload any build back into the PC Builder with one click.",
              el: "Προβολή όλων των αποθηκευμένων συνθέσεων με αναλυτική λίστα εξαρτημάτων και άμεση επαναφόρτωση στον PC Builder.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-14-saved-builds.png",
          },
          {
            title: {
              en: "Technician Evaluation & FPS Estimator",
              el: "Γνώμη Τεχνικού & Εκτίμηση FPS",
            },
            description: {
              en: "Automated hardware audit providing Performance/Value/Balance scores, bottleneck detection, 1080p/1440p/4K FPS benchmarks, and thermal/airflow advice.",
              el: "Αυτοματοποιημένος τεχνικός έλεγχος με βαθμολογίες, ανίχνευση bottleneck, εκτιμήσεις FPS (1080p/1440p/4K) και συμβουλές συμβατότητας/airflow.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-15-tech-review.png",
          },
          {
            title: {
              en: "Shopping Cart & Quantity Controls",
              el: "Καλάθι Αγορών",
            },
            description: {
              en: "Itemized cart with real-time quantity adjustments, automatic free-shipping threshold calculation, and order summary.",
              el: "Αναλυτικό καλάθι αγορών με αυξομείωση ποσοτήτων, αυτόματο υπολογισμό δωρεάν μεταφορικών και σύνοψη παραγγελίας.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-16-cart.png",
          },
          {
            title: {
              en: "Multi-Step Checkout",
              el: "Ολοκλήρωση Παραγγελίας (Checkout)",
            },
            description: {
              en: "Pre-filled recipient and shipping details supporting courier or store pickup, card/COD/bank transfer payments, and receipt/invoice selection.",
              el: "Προσυμπληρωμένα στοιχεία αποστολής με επιλογή courier ή παραλαβής από κατάστημα, τρόπους πληρωμής και έκδοση απόδειξης ή τιμολογίου.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-17-checkout.png",
          },
          {
            title: {
              en: "Transactional Order Confirmation",
              el: "Επιβεβαίωση Καταχώρισης Παραγγελίας",
            },
            description: {
              en: "Instant order confirmation dialog displaying the unique order ID and total amount upon atomic database commit.",
              el: "Άμεση επιβεβαίωση παραγγελίας με μοναδικό αριθμό παραγγελίας και τελικό ποσό μετά την ολοκλήρωση της συναλλαγής.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-18-order-success.png",
          },
          {
            title: { en: "Customer Order History", el: "Ιστορικό Παραγγελιών" },
            description: {
              en: "Expandable order history displaying confirmation status, timestamps, itemized hardware breakdown, and totals.",
              el: "Αναλυτικό ιστορικό παραγγελιών με κατάσταση επιβεβαίωσης, ημερομηνία, λίστα εξαρτημάτων και κόστος.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-19-order-history.png",
          },
        ],
      },
      {
        id: "omnirig-admin",
        title: { en: "Admin Management Console", el: "Πίνακας Ελέγχου Admin" },
        features: [
          {
            title: {
              en: "Inventory & Catalog Management",
              el: "Διαχείριση Καταλόγου & Αποθέματος",
            },
            description: {
              en: "Administrative dashboard for full CRUD management of the product catalog, pricing, and real-time stock quantities.",
              el: "Περιβάλλον διαχείρισης για πλήρεις ενέργειες CRUD στον κατάλογο προϊόντων, τις τιμές και το απόθεμα.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-20-admin-catalog.png",
          },
          {
            title: {
              en: "AI-Assisted JSON Spec Auto-Fill",
              el: "AI Συμπλήρωση Τεχνικών Χαρακτηριστικών",
            },
            description: {
              en: "Admins enter a hardware model name and category to automatically fetch and populate structured JSON technical specifications.",
              el: "Εισαγωγή ονόματος και κατηγορίας εξαρτήματος για αυτόματη ανάκτηση και συμπλήρωση δομημένων τεχνικών χαρακτηριστικών σε JSON.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-21-admin-ai-specs.png",
          },
          {
            title: {
              en: "Product & Stock Editing",
              el: "Επεξεργασία Προϊόντος & Τιμών",
            },
            description: {
              en: "Streamlined modal for updating product prices, stock levels, and JSON attributes directly in Oracle Database.",
              el: "Παράθυρο επεξεργασίας για άμεση ενημέρωση τιμής, αποθέματος και χαρακτηριστικών JSON στη βάση Oracle.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-22-admin-edit.png",
          },
          {
            title: {
              en: "Database Trigger Audit Log",
              el: "Ιστορικό Ενεργειών (Database Triggers)",
            },
            description: {
              en: "Real-time system audit trail automatically populated by Oracle Database triggers on every product, order, or customer mutation.",
              el: "Αρχείο καταγραφής ενεργειών που ενημερώνεται αυτόματα από triggers της βάσης Oracle σε κάθε αλλαγή προϊόντων, παραγγελιών ή πελατών.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-23-admin-audit.png",
          },
          {
            title: {
              en: "Warehouse & Low-Stock Reports",
              el: "Αναφορές Καταστήματος & Αποθήκης",
            },
            description: {
              en: "Parameterized SQL reporting tool identifying low-stock components below a configurable inventory threshold.",
              el: "Εργαλείο αναφορών με παραμετροποιήσιμο όριο αποθέματος για τον εντοπισμό εξαρτημάτων που χρειάζονται αναπλήρωση.",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-24-admin-reports.png",
          },
          {
            title: {
              en: "Oracle Concurrency & Locking Diagnostics",
              el: "Διαγνωστικά Συναλλαγών & Locking (Oracle)",
            },
            description: {
              en: "Live multi-session simulation demonstrating Lost Update prevention on Oracle DB using PESSIMISTIC_WRITE (SELECT ... FOR UPDATE) and rollback handling.",
              el: "Ζωντανή προσομοίωση ταυτόχρονων συναλλαγών (Session A & B) στην Oracle DB που αποδεικνύει την αποτροπή διπλής πώλησης με PESSIMISTIC_WRITE (SELECT ... FOR UPDATE).",
            },
            type: "monitor",
            mediaUrl: "/images/omnirig-25-admin-diagnostics.png",
          },
        ],
      },
    ],
  },
];
