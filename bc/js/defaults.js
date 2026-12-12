var DEFAULT_CONFIG = {

  meta: {
    editor: { enabled: true, button: true },
    favicon: ''
  },

  i18n: {
    languages: ["en", "de"],
    default: "en",
    auto_detect: true,
    switcher: true
  },

  theme: {
    preset: "Brass",
    background: "#0a0f14",
    surface: "#101820",
    text: "#eef1f2",
    muted: "#97a3ac",
    accent: "#c8a96e",
    accent2: "#e9d6ab",
    border: "#1d2832",
    light: {
      background: "#f4f2ed",
      surface: "#ffffff",
      text: "#141c22",
      muted: "#5c676f",
      accent: "#94713d",
      accent2: "#6b522c",
      border: "#dcd8ce"
    },
    default_mode: "dark",
    mode_toggle: true,
    font_sans: "System",
    font_display: "System serif",
    font_mono: "System mono",
    radius: 4,
    max_width: 1200,
    density: "normal"
  },

  effects: {
    grid: true,
    grid_opacity: 0.035,
    top_glow: true,
    top_glow_strength: 0.3,
    cursor_glow: false,
    cursor_glow_size: 560,
    overlay: "noise",
    overlay_opacity: 0.12,
    title_anim: "words",
    title_anim_sections: { hero: "as above", services: "as above", approach: "as above", process: "as above", group: "as above", references: "as above", game: "as above", contact: "as above" },
    title_anim_scope: "all",
    eyebrow_style: "line",
    reveal: true,
    card_spotlight: true,
    card_tilt: true,
    count_up: true,
    nav_hover: "underline",
    nav_scrollspy: true,
    background: "map",
    ambient: false,
    ambient_opacity: 0.85,
    particles_scope: "hero",
    particles_opacity: 0.85,
    particles_follow_accent: true,
    colors: { dots: "", lines: "", sparks: "" },
    light_boost: 2.4,
    hero_image: "",
    hero_image_opacity: 0.22,
    hero_scrim: 0.8
  },

  map: {
    density: 1.5,
    hex: true,
    style: "dots",
    surface: {
      mode: "fill",
      fill_opacity: 0.35,
      shade: "varied",
      shade_depth: 0.45,
      border_width: 0.8, border_opacity: 0.7,
      coast_width: 1, coast_opacity: 0.9,
      tile: 2, tile_gap: 0.2, tile_shape: "square",
      ocean_opacity: 0,
      graticule: false, graticule_step: 30, graticule_opacity: 0.12, graticule_width: 0.6,
      reached_opacity: 0,
      hover_opacity: 0.55, hover_border: 1.6, hover_glow: 0, hover_fade: 0.18
    },
    scale: 1.05,
    offset_x: 0.1,
    offset_y: 0.06,
    dot_size: 1.15,
    dot_opacity: 0.5,
    borders: true,
    border_opacity: 0.9,
    links: "constellation",
    link_share: 0.3,
    link_distance: 1.3,
    link_opacity: 0.1,
    link_width: 0.6,
    drift: 1.1,
    drift_speed: 0.5,
    intro: "assemble",
    intro_duration: 2.6,
    country_colors: { enable: false, mode: "palette", palette: "Theme", list: [] },
    heat: { enable: false, mode: "list", list: [], random_count: 6, speed: 0.6, strength: 0.7, spread: 0.6, colors: "single" },
    live: { wave: false, wave_trigger: "auto", wave_speed: 0.35, wave_width: 70, wave_strength: 0.8, wave_gap: 2,
            scan: false, scan_speed: 0.18, scan_width: 80, scan_strength: 0.6, scan_axis: "vertical" },
    mouse: "grab",
    mouse_radius: 170,
    mouse_strength: 0.6,
    grab_lines: 10,
    mouse_links: 0.55,
    hover_country: true,
    country_label: true,
    follow_accent: true,
    dot_color: "#c8a96e",
    border_color: "#e9d6ab",
    route_color: "#e9d6ab",
    colors: { heat: "", wave: "", scan: "", dots: "", fill: "", coast: "", ocean: "", graticule: "", reached: "", links: "", borders: "", hover: "", country_label: "", routes: "", sparks: "", hub: "", city_names: "", city_dots: "" },
    colors_light: { wave: "", scan: "", dots: "", borders: "", routes: "", sparks: "", city_names: "", city_dots: "", fill: "", hover: "" },
    routes: {
      enable: true,
      draw_in: false, draw_time: 1.6, draw_stagger: 0.35, draw_loop: 0,
      hub: { name: "Düsseldorf", lat: 51.23, lon: 6.78 },
      list: [
        { name: "London", lat: 51.51, lon: -0.13 },
        { name: "New York", lat: 40.71, lon: -74.01 },
        { name: "Los Angeles", lat: 34.05, lon: -118.24 },
        { name: "Dubai", lat: 25.2, lon: 55.27 },
        { name: "Cape Cross", lat: -21.77, lon: 13.95 },
        { name: "Singapore", lat: 1.35, lon: 103.82 }
      ],
      speed: 0.22,
      sparks: true,
      opacity: 0.7,
      arc_height: 0.28,
      direction: "out",        // sparks travel out of the start city ("out") or towards it ("in")
      spark_len: 14,           // length of the spark's trail
      spark_size: 2.2,
      line_style: "dashed",    // dashed | dotted | solid
      line_width: 1,
      flow: 1,                 // speed of the moving dashes (0 = standing)
      stagger: 0.37,           // how far the sparks of different routes are apart (0 = all together)
      markers: true,           // dot + ring at the end of a route
      hub_rings: true          // pulsing rings around the hub
    },
    cities: {
      enable: true,
      hub: true,               // also show the hub's name
      halo: false,             // soft outline in the page color around the names (readable over dots)
      dots: true,              // a small dot at each city (only drawn where the routes draw none)
      size: 10,
      opacity: 0.9,
      case: "upper",           // upper | normal
      animation: "arrive",     // none | fade | type | pulse | arrive (lights up when a spark arrives)
      speed: 1
    }
  },

  platform: {
    preview: true,
    data_file: "gcip-preview.json",
    name: "GCIP",
    logo: "",
    base_url: "",
    login_path: "/login",
    return_param: "next",
    colors: { very_low: "#2a7462", low: "#38a889", moderate: "#e3c066", high: "#dc7a33", critical: "#bf2f57" },
    colors_light: { very_low: "#5fb89c", low: "#319b7d", moderate: "#d9a032", high: "#c9551f", critical: "#7f1838" }
  },

  logo_fx: {
    size: 0.5,
    offset_x: 0.22,
    offset_y: 0.02,
    mobile_size: 0.82,
    mobile_offset_y: 0.3,
    spacing: 6,
    hex: true,
    dot_size: 1.3,
    dot_opacity: 0.55,
    outline_opacity: 0.95,
    two_tone: false,
    dot_shape: "circle",
    fill: true,
    outline: "contour",
    outline_spacing: 0.8,
    outline_size: 0.9,
    links: "constellation",
    link_share: 0.4,
    link_distance: 1.6,
    link_opacity: 0.14,
    link_width: 0.6,
    dust: 55,
    dust_speed: 1,
    dust_opacity: 0.45,
    dust_links: true,
    dust_link_distance: 130,
    sweep: true,
    sweep_every: 7,
    sweep_width: 40,
    sweep_strength: 0.9,
    drift: 0.9,
    drift_speed: 0.6,
    intro: "assemble",
    intro_duration: 2.4,
    mouse: "repulse",
    mouse_radius: 140,
    mouse_strength: 0.7,
    grab_lines: 12,
    mouse_links: 0.6,
    follow_accent: true,
    dot_color: "#c8a96e",
    outline_color: "#e9d6ab"
  },

  emblem: {
    style: "radar",
    rings: true,
    radar_sweep: false,
    size: 0.62,
    detail: 0.6,
    dust: 22
  },

  skyline: {
    band: true,
    band_height: 320,
    height: 0.5,
    scale: 1,
    offset_x: 0,
    spacing: 4.5,
    dot_size: 1,
    dot_opacity: 0.5,
    outline_opacity: 0.9,
    windows: true,
    window_share: 0.55,
    window_opacity: 0.95,
    twinkle_speed: 0.35,
    beacons: true,
    beacon_color: "#ff5a4f",
    clock: true,
    reflection: true,
    water: 0.3,
    reflection_opacity: 0.35,
    waves: 1,
    links: "constellation",
    link_share: 0.35,
    link_distance: 1.5,
    link_opacity: 0.12,
    link_width: 0.6,
    drift: 0.5,
    drift_speed: 0.5,
    intro: "rise",
    intro_duration: 2.4,
    mouse: "repulse",
    mouse_radius: 110,
    mouse_strength: 0.6,
    mouse_links: 0.55,
    hover_building: true,
    building_label: true,
    follow_accent: true,
    dot_color: "#c8a96e",
    outline_color: "#e9d6ab",
    window_color: "#ffd27a"
  },

  particles: {
    number: { value: 60, density: { enable: true, value_area: 1200 } },
    color: { value: "#c8a96e" },
    shape: {
      type: "circle",
      stroke: { width: 0, color: "#000000" },
      polygon: { nb_sides: 6 },
      image: { src: "", width: 100, height: 100 }
    },
    opacity: { value: 0.5, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.12, sync: false } },
    size: { value: 1.8, random: true, anim: { enable: false, speed: 20, size_min: 0.5, sync: false } },
    line_linked: { enable: true, distance: 165, color: "#c8a96e", opacity: 0.16, width: 1 },
    move: {
      enable: true, speed: 0.6, direction: "none", random: true, straight: false,
      out_mode: "out", bounce: false,
      attract: { enable: false, rotateX: 600, rotateY: 1200 }
    }
  },

  interactivity: {
    detect_on: "window",
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: false, mode: "repulse" },
      resize: true
    },
    modes: {
      grab: { distance: 190, line_linked: { opacity: 0.45 } },
      bubble: { distance: 200, size: 5, duration: 2, opacity: 1, speed: 3 },
      repulse: { distance: 140, duration: 0.4 },
      push: { particles_nb: 3 },
      remove: { particles_nb: 2 }
    }
  },

  retina_detect: true,

  network: {
    form: "lines",
    fill_opacity: 0.04,
    curve: 0.3,
    neighbors: 3,
    dash: 6,
    electric: { enable: true, intensity: 1, style: "pulses", color: "#e9d6ab", count: 4, speed: 120, size: 2, trail: 16 }
  },

  content: {

    en: {
      meta: {
        title: "backup concept — Security · Protection · Operations",
        description: "Strategic security concepts and operational security services in Germany and abroad. Close protection, site security and event security since 2005."
      },
      ui: { copied: "copied", menu: "Menu", language: "Language", mode: "Switch light / dark" },
      preview: {
        eyebrow: "{name} · Country preview",
        topic: "Topic",
        topics: { security: "Military & Security", economy: "Economy & Wealth", politics: "Politics & Governance", population: "Population & Society", health: "Health & Diseases", food_water: "Food & Water", energy: "Energy & Resources", environment: "Environment & Climate", technology: "Technology & Science", infrastructure: "Infrastructure", global_relations: "Global Relations", human_development: "Human Development" },
        risk: "Risk class",
        trend: "Trend",
        as_of: "As of",
        levels: { very_low: "Very low", low: "Low", moderate: "Moderate", high: "High", critical: "Critical" },
        trends: { improving: "Improving", stable: "Stable", stable_moderate: "Unchanged", stable_high: "Persistently high", stable_critical: "Persistently critical", deteriorating: "Deteriorating", rapidly_deteriorating: "Rapidly deteriorating" },
        insufficient: "Insufficient data",
        provisional: "Provisional",
        provisional_note: "Draft model: results are provisional and may change.",
        see_more: "See more",
        login_note: "Sign-in to {name} required",
        close: "Close"
      },
      brand: {
        name: "backup concept",
        tagline: "Security · Protection · Operations",
        logo: "monogram",
        logo_src: ""
      },
      nav: [
        { label: "Services", href: "#services" },
        { label: "GCIP", href: "#gcip" },
        { label: "Approach", href: "#approach" },
        { label: "Group", href: "#group" },
        { label: "References", href: "#references" },
        { label: "Contact", href: "#contact" }
      ],
      nav_cta: { label: "Confidential enquiry", href: "#contact" },
      nav_login: { label: "{name} login" },
      hero: {
        status: "Düsseldorf · operating worldwide since 2005",
        eyebrow: "Strategic security. Operational excellence.",
        title: "Security starts",
        title_accent: "with foresight.",
        text: "We develop strategic security concepts and implement operational measures — discreetly, precisely and internationally.",
        cta_primary: { label: "Explore services", href: "#services" },
        cta_secondary: { label: "Make a confidential enquiry", href: "#contact" }
      },
      stats: {
        items: [
          { value: "2005", suffix: "", label: "Established", animate: "no" },
          { value: "360", suffix: "°", label: "Security perspective", animate: "yes" },
          { value: "2", suffix: "", label: "Divisions: consulting & operations", animate: "yes" },
          { value: "Global", suffix: "", label: "Operational reach", animate: "no" }
        ]
      },
      services: {
        eyebrow: "What we do",
        title: "Protection. In every dimension.",
        text: "backup concept combines in-depth expertise with many years of operational experience. Our services are tailored to each client's requirements, risks and operating environment.",
        items: [
          { icon: "person-shield", tag: "01 / Protection", title: "Close protection", text: "Individual protection strategies for people and personal assets, combining physical security measures with an awareness of digital risks.", link: "Learn more", href: "#contact" },
          { icon: "building", tag: "02 / Assets", title: "Asset & site security", text: "Security concepts for buildings, facilities and valuable assets, combining access control, monitoring and tailored protective measures.", link: "Learn more", href: "#contact" },
          { icon: "stage", tag: "03 / Events", title: "Event security", text: "From risk assessment and planning through to delivery: security concepts for events and productions.", link: "Learn more", href: "#contact" },
          { icon: "compass", tag: "04 / Consulting", title: "Risk analysis & concepts", text: "Structured risk and threat assessments that turn into clear, workable security concepts for companies, organisations and authorities.", link: "Learn more", href: "#contact" },
          { icon: "alert", tag: "05 / Crisis", title: "Emergency & crisis management", text: "Preparation, plans and support for the moments that matter — so decisions can be made calmly when time is short.", link: "Learn more", href: "#contact" },
          { icon: "graduation", tag: "06 / Training", title: "Training & workshops", text: "Practical training and workshops that build security awareness and confident behaviour within your team.", link: "Learn more", href: "#contact" }
        ]
      },
      gcip: {
        eyebrow: "OUR PLATFORM",
        title: "The world at a glance.",
        text: "GCIP, the Global Country Intelligence Platform, brings risk scores, early warnings, news and AI situation reports with numbered sources for more than 190 countries into one picture.",
        video: { mp4: "assets/video/gcip-dive-en.mp4", webm: "assets/video/gcip-dive-en.webm", poster: "assets/video/gcip-dive-en.jpg", label: "Teaser video of the GCIP platform, 25 seconds, with music", sound_on: "Turn sound on", sound_off: "Turn sound off", play: "Play video" }
      },
      approach: {
        eyebrow: "Our commitment",
        title: "The scale of our work lies in the smallest details.",
        text: "Since 2005, we have combined traditional values with innovation in the security sector. We support internationally active organisations in understanding new security requirements, assessing risks and implementing appropriate measures.",
        image: "",
        badge_value: "2005",
        badge_label: "Since",
        items: [
          { title: "Discretion", text: "Trust built through responsible conduct." },
          { title: "Precision", text: "Clear concepts and measurable quality." },
          { title: "Responsiveness", text: "Effective solutions when they matter." }
        ]
      },
      process: {
        eyebrow: "How we work",
        title: "From first assessment to safe delivery.",
        items: [
          { title: "Analysis", text: "We listen, assess the situation and identify the real risks." },
          { title: "Concept", text: "A tailored security concept with clear roles and measures." },
          { title: "Operation", text: "Discreet, precise delivery by experienced specialists." },
          { title: "Review", text: "Debrief and continuous improvement after every assignment." }
        ]
      },
      group: {
        eyebrow: "Structure & expertise",
        title: "One network. Two perspectives.",
        text: "The Backup Group brings together security consulting and operational support, connecting strategic planning with the realities of international assignments.",
        items: [
          { icon: "briefcase", tag: "A / Consulting", title: "Backup Consulting Group", text: "Advisory services for companies, organisations and public authorities: risk assessments, security concepts, emergency and crisis management, training and workshops." },
          { icon: "globe", tag: "B / Operations", title: "Backup Operations", text: "Specialised operational support and international deployment capabilities, tailored to the situation, assignment and local operating environment." }
        ]
      },
      references: {
        eyebrow: "Experience in practice",
        title: "Reliability is proven in the field.",
        text: "Selected project and operational references across television productions, live entertainment, film premieres, international promotional engagements and long-term site security.",
        items: [
          { tag: "01 / TV & Entertainment", title: "TV productions & live shows", text: "Long-standing support for productions, performers and live formats — from studio environments to major audience events.", chips: "BRAINPOOL, TV total, Schlag den Raab, WOK WM, Schlag den Star, heute show" },
          { tag: "02 / Personalities", title: "Artist & close protection", text: "Project-based protection and support for personalities from entertainment, film and music.", chips: "Stefan Raab, Mario Barth, Oliver Pocher, Cindy aus Marzahn, Elyas M’Barek, Carolin Kebekus, Bülent Ceylan, Will Smith, Dwayne Johnson, Jared Leto" },
          { tag: "03 / Premieres & Events", title: "Premieres, promotions & major events", text: "Security support for film premieres, press events, promotional tours, after-show parties and international productions.", chips: "Film premieres, Cinema tours, Press conferences, Live tours, TV productions" },
          { tag: "04 / Long-term", title: "Long-term site & production security", text: "Ongoing security services for production facilities, event venues and international project environments.", chips: "Cape Cross, Kameha Grand Bonn, PWT projects worldwide, Brainpool, ZDF heute show" }
        ],
        note: "The names and projects listed are based on publicly published company reference information. Their inclusion does not imply a current engagement or endorsement by the individuals or organisations named."
      },
      contact: {
        eyebrow: "The next step",
        title: "Security is built on trust.",
        text: "Talk to us about your requirements. Your enquiry will be handled discreetly, and next steps will be tailored to your needs.",
        cta: { label: "Get in touch", href: "#contact" },
        company: "backup concept",
        address: "Waagenstraße 20\n40229 Düsseldorf · Germany",
        phone: "+49 (0) 211 171 58 515",
        phone_href: "",
        email: "info@backup-concept.de",
        email_href: ""
      },
      footer: {
        text: "© 2026 backup concept. All rights reserved.",
        links: [
          { label: "Legal notice", href: "#" },
          { label: "Privacy policy", href: "#" },
          { label: "Back to top", href: "#hero" }
        ]
      }
    },

    de: {
      meta: {
        title: "backup concept — Sicherheit · Schutz · Einsatz",
        description: "Strategische Sicherheitskonzepte und operative Sicherheitslösungen im In- und Ausland. Personenschutz, Objektschutz und Veranstaltungssicherheit seit 2005."
      },
      ui: { copied: "kopiert", menu: "Menü", language: "Sprache", mode: "Hell / Dunkel umschalten" },
      preview: {
        eyebrow: "{name} · Länder-Vorschau",
        topic: "Thema",
        topics: { security: "Militär & Sicherheit", economy: "Wirtschaft & Wohlstand", politics: "Politik & Regierungsführung", population: "Bevölkerung & Gesellschaft", health: "Gesundheit & Krankheiten", food_water: "Ernährung & Wasser", energy: "Energie & Ressourcen", environment: "Umwelt & Klima", technology: "Technologie & Wissenschaft", infrastructure: "Infrastruktur", global_relations: "Internationale Beziehungen", human_development: "Menschliche Entwicklung" },
        risk: "Risikoklasse",
        trend: "Trend",
        as_of: "Stand",
        levels: { very_low: "Sehr niedrig", low: "Niedrig", moderate: "Mittel", high: "Hoch", critical: "Kritisch" },
        trends: { improving: "Verbessert sich", stable: "Stabil", stable_moderate: "Unverändert", stable_high: "Anhaltend hoch", stable_critical: "Anhaltend kritisch", deteriorating: "Verschlechtert sich", rapidly_deteriorating: "Verschlechtert sich stark" },
        insufficient: "Unzureichende Daten",
        provisional: "Vorläufig",
        provisional_note: "Entwurfsmodell: Die Ergebnisse sind vorläufig und können sich ändern.",
        see_more: "Mehr ansehen",
        login_note: "Anmeldung bei {name} erforderlich",
        close: "Schließen"
      },
      brand: {
        name: "backup concept",
        tagline: "Security · Protection · Operations",
        logo: "monogram",
        logo_src: ""
      },
      nav: [
        { label: "Leistungen", href: "#services" },
        { label: "GCIP", href: "#gcip" },
        { label: "Anspruch", href: "#approach" },
        { label: "Gruppe", href: "#group" },
        { label: "Referenzen", href: "#references" },
        { label: "Kontakt", href: "#contact" }
      ],
      nav_cta: { label: "Vertraulich anfragen", href: "#contact" },
      nav_login: { label: "{name}-Login" },
      hero: {
        status: "Düsseldorf · weltweit im Einsatz seit 2005",
        eyebrow: "Strategische Sicherheit. Operative Exzellenz.",
        title: "Sicherheit beginnt",
        title_accent: "mit Weitblick.",
        text: "Wir entwickeln strategische Sicherheitskonzepte und setzen operative Maßnahmen um – diskret, präzise und international.",
        cta_primary: { label: "Leistungen entdecken", href: "#services" },
        cta_secondary: { label: "Vertraulich anfragen", href: "#contact" }
      },
      stats: {
        items: [
          { value: "2005", suffix: "", label: "Gegründet", animate: "no" },
          { value: "360", suffix: "°", label: "Sicherheitsperspektive", animate: "yes" },
          { value: "2", suffix: "", label: "Bereiche: Beratung & Einsatz", animate: "yes" },
          { value: "Global", suffix: "", label: "Einsatzgebiet", animate: "no" }
        ]
      },
      services: {
        eyebrow: "Was wir leisten",
        title: "Schutz. In jeder Dimension.",
        text: "backup concept vereint fundiertes Fachwissen und langjährige Einsatzerfahrung. Unsere Leistungen richten sich nach den konkreten Anforderungen, Risiken und Rahmenbedingungen unserer Kunden.",
        items: [
          { icon: "person-shield", tag: "01 / Protection", title: "Personenschutz", text: "Individuelle Schutzstrategien für Menschen und persönliche Werte. Physische Sicherheitsmaßnahmen werden mit einem Blick auf digitale Risiken verbunden.", link: "Mehr erfahren", href: "#contact" },
          { icon: "building", tag: "02 / Assets", title: "Objektschutz", text: "Sicherheitskonzepte für Gebäude, Anlagen und wertvolle Ressourcen – mit Zugangskontrollen, Überwachung und abgestimmten Maßnahmen.", link: "Mehr erfahren", href: "#contact" },
          { icon: "stage", tag: "03 / Events", title: "Veranstaltungssicherheit", text: "Von der Risikoanalyse und Planung bis zur Durchführung: Sicherheitskonzepte für Veranstaltungen und Produktionen.", link: "Mehr erfahren", href: "#contact" },
          { icon: "compass", tag: "04 / Consulting", title: "Risikoanalyse & Konzepte", text: "Strukturierte Risiko- und Gefährdungsanalysen, aus denen klare, umsetzbare Sicherheitskonzepte für Unternehmen, Organisationen und Behörden entstehen.", link: "Mehr erfahren", href: "#contact" },
          { icon: "alert", tag: "05 / Crisis", title: "Notfall- & Krisenmanagement", text: "Vorbereitung, Pläne und Unterstützung für den Ernstfall – damit Entscheidungen auch unter Zeitdruck mit Ruhe getroffen werden.", link: "Mehr erfahren", href: "#contact" },
          { icon: "graduation", tag: "06 / Training", title: "Schulungen & Workshops", text: "Praxisnahe Schulungen und Workshops, die Sicherheitsbewusstsein und souveränes Verhalten in Ihrem Team stärken.", link: "Mehr erfahren", href: "#contact" }
        ]
      },
      gcip: {
        eyebrow: "UNSERE PLATTFORM",
        title: "The world at a glance.",
        text: "GCIP, die Global Country Intelligence Platform, bündelt Risikobewertungen, Frühwarnungen, Nachrichten und KI-Lageberichte mit nummerierten Quellen für über 190 Länder in einem Lagebild.",
        video: { mp4: "assets/video/gcip-dive-de.mp4", webm: "assets/video/gcip-dive-de.webm", poster: "assets/video/gcip-dive-de.jpg", label: "Teaser-Video der Plattform GCIP, 25 Sekunden, mit Musik", sound_on: "Ton einschalten", sound_off: "Ton ausschalten", play: "Abspielen" }
      },
      approach: {
        eyebrow: "Unser Anspruch",
        title: "Die Größe unserer Arbeit liegt in den winzigen Details.",
        text: "Seit 2005 verbinden wir traditionelle Werte mit den Innovationen der Sicherheitsbranche. Wir unterstützen international agierende Unternehmen dabei, neue Sicherheitsanforderungen zu verstehen, Risiken einzuordnen und passende Maßnahmen umzusetzen.",
        image: "",
        badge_value: "2005",
        badge_label: "Seit",
        items: [
          { title: "Diskretion", text: "Vertrauen durch verantwortungsvolles Handeln." },
          { title: "Präzision", text: "Klare Konzepte und messbare Qualität." },
          { title: "Reaktion", text: "Effiziente Lösungen, wenn es darauf ankommt." }
        ]
      },
      process: {
        eyebrow: "So arbeiten wir",
        title: "Von der ersten Analyse bis zum sicheren Einsatz.",
        items: [
          { title: "Analyse", text: "Wir hören zu, bewerten die Lage und erkennen die echten Risiken." },
          { title: "Konzept", text: "Ein maßgeschneidertes Sicherheitskonzept mit klaren Rollen und Maßnahmen." },
          { title: "Einsatz", text: "Diskrete, präzise Umsetzung durch erfahrene Spezialisten." },
          { title: "Nachbereitung", text: "Auswertung und stetige Verbesserung nach jedem Auftrag." }
        ]
      },
      group: {
        eyebrow: "Struktur & Expertise",
        title: "Ein Netzwerk. Zwei Perspektiven.",
        text: "Die Backup Gruppe bündelt Sicherheitsberatung und operative Unterstützung. So entstehen Lösungen, die strategische Planung mit der Realität internationaler Einsätze verbinden.",
        items: [
          { icon: "briefcase", tag: "A / Consulting", title: "Backup Consulting Group", text: "Beratung für Unternehmen, Organisationen und Behörden: Risikoanalysen, Sicherheitskonzepte, Notfall- und Krisenmanagement sowie Schulungen und Workshops." },
          { icon: "globe", tag: "B / Operations", title: "Backup Operations", text: "Spezialisierte operative Unterstützung und internationale Einsatzmöglichkeiten – abgestimmt auf Lage, Auftrag und lokale Rahmenbedingungen." }
        ]
      },
      references: {
        eyebrow: "Erfahrung in der Praxis",
        title: "Verlässlichkeit zeigt sich im Einsatz.",
        text: "Ausgewählte Projekt- und Einsatzreferenzen aus TV-Produktionen, Live-Entertainment, Filmpremieren, internationalen Promotion-Terminen und langfristiger Objektbetreuung.",
        items: [
          { tag: "01 / TV & Entertainment", title: "TV-Produktionen & Live-Shows", text: "Langjährige Begleitung von Produktionen, Künstlern und Live-Formaten – von Studioumgebungen bis zu großen Publikumsveranstaltungen.", chips: "BRAINPOOL, TV total, Schlag den Raab, WOK WM, Schlag den Star, heute show" },
          { tag: "02 / Personalities", title: "Künstler- & Personenschutz", text: "Projektbezogene Schutz- und Betreuungsleistungen für Persönlichkeiten aus Unterhaltung, Film und Musik.", chips: "Stefan Raab, Mario Barth, Oliver Pocher, Cindy aus Marzahn, Elyas M’Barek, Carolin Kebekus, Bülent Ceylan, Will Smith, Dwayne Johnson, Jared Leto" },
          { tag: "03 / Premieres & Events", title: "Premieren, Promotion & Großevents", text: "Sicherheitsbegleitung und Veranstaltungsbetreuung bei Filmpremieren, Presseformaten, Promotion-Touren, Aftershow-Partys und internationalen Produktionen.", chips: "Filmpremieren, Kinotouren, Pressekonferenzen, Live-Tourneen, TV-Produktionen" },
          { tag: "04 / Long-term", title: "Langfristige Objekt- & Produktionssicherheit", text: "Kontinuierliche Sicherheitsleistungen für Produktionsstandorte, Veranstaltungsorte und internationale Projektumgebungen.", chips: "Cape Cross, Kameha Grand Bonn, PWT Projekte weltweit, Brainpool, ZDF heute show" }
        ],
        note: "Die genannten Namen und Projekte beziehen sich auf veröffentlichte Referenzangaben des Unternehmens. Die Nennung stellt keine Aussage über eine aktuelle Zusammenarbeit oder eine Empfehlung durch die genannten Personen bzw. Organisationen dar."
      },
      contact: {
        eyebrow: "Der nächste Schritt",
        title: "Sicherheit ist Vertrauenssache.",
        text: "Sprechen Sie mit uns über Ihre Anforderungen. Wir behandeln Ihre Anfrage diskret und stimmen die nächsten Schritte individuell mit Ihnen ab.",
        cta: { label: "Kontakt aufnehmen", href: "#contact" },
        company: "backup concept",
        address: "Waagenstraße 20\n40229 Düsseldorf · Deutschland",
        phone: "+49 (0) 211 171 58 515",
        phone_href: "",
        email: "info@backup-concept.de",
        email_href: ""
      },
      footer: {
        text: "© 2026 backup concept. Alle Rechte vorbehalten.",
        links: [
          { label: "Impressum", href: "#" },
          { label: "Datenschutz", href: "#" },
          { label: "Nach oben", href: "#hero" }
        ]
      }
    },
    tr: {
      meta: {
        title: "backup concept — Güvenlik · Koruma · Operasyon",
        description: "Yurt içinde ve yurt dışında stratejik güvenlik konseptleri ve operasyonel güvenlik çözümleri. 2005'ten bu yana yakın koruma, tesis güvenliği ve etkinlik güvenliği."
      },
      ui: { copied: "kopyalandı", menu: "Menü", language: "Dil", mode: "Açık / koyu mod" },
      brand: {
        name: "backup concept",
        tagline: "Security · Protection · Operations",
        logo: "monogram",
        logo_src: ""
      },
      nav: [
        { label: "Hizmetler", href: "#services" },
        { label: "GCIP", href: "#gcip" },
        { label: "Yaklaşım", href: "#approach" },
        { label: "Grup", href: "#group" },
        { label: "Referanslar", href: "#references" },
        { label: "İletişim", href: "#contact" }
      ],
      nav_cta: { label: "Gizli talep", href: "#contact" },
      nav_login: { label: "{name} girişi" },
      hero: {
        status: "Düsseldorf · 2005'ten beri dünya genelinde görevde",
        eyebrow: "Stratejik güvenlik. Operasyonel mükemmellik.",
        title: "Güvenlik",
        title_accent: "öngörüyle başlar.",
        text: "Stratejik güvenlik konseptleri geliştiriyor ve operasyonel önlemleri uyguluyoruz – gizlilik içinde, titizlikle ve uluslararası ölçekte.",
        cta_primary: { label: "Hizmetleri keşfedin", href: "#services" },
        cta_secondary: { label: "Gizli talep", href: "#contact" }
      },
      stats: {
        items: [
          { value: "2005", suffix: "", label: "Kuruluş", animate: "no" },
          { value: "360", suffix: "°", label: "Güvenlik perspektifi", animate: "yes" },
          { value: "2", suffix: "", label: "Alan: danışmanlık ve operasyon", animate: "yes" },
          { value: "Global", suffix: "", label: "Faaliyet alanı", animate: "no" }
        ]
      },
      services: {
        eyebrow: "Neler yapıyoruz",
        title: "Koruma. Her boyutta.",
        text: "backup concept, derin uzmanlığı uzun yıllara dayanan saha deneyimiyle birleştirir. Hizmetlerimiz, müşterilerimizin somut gereksinimlerine, risklerine ve koşullarına göre şekillenir.",
        items: [
          { icon: "person-shield", tag: "01 / Protection", title: "Yakın koruma", text: "İnsanlar ve kişisel değerler için bireysel koruma stratejileri. Fiziksel güvenlik önlemleri, dijital risklere yönelik bir bakış açısıyla birleştirilir.", link: "Daha fazla bilgi", href: "#contact" },
          { icon: "building", tag: "02 / Assets", title: "Tesis güvenliği", text: "Binalar, tesisler ve değerli kaynaklar için güvenlik konseptleri – erişim kontrolü, izleme ve uyumlu önlemlerle.", link: "Daha fazla bilgi", href: "#contact" },
          { icon: "stage", tag: "03 / Events", title: "Etkinlik güvenliği", text: "Risk analizi ve planlamadan uygulamaya kadar: etkinlikler ve prodüksiyonlar için güvenlik konseptleri.", link: "Daha fazla bilgi", href: "#contact" },
          { icon: "compass", tag: "04 / Consulting", title: "Risk analizi ve konseptler", text: "Şirketler, kuruluşlar ve kamu kurumları için net ve uygulanabilir güvenlik konseptlerine dönüşen yapılandırılmış risk ve tehdit analizleri.", link: "Daha fazla bilgi", href: "#contact" },
          { icon: "alert", tag: "05 / Crisis", title: "Acil durum ve kriz yönetimi", text: "Olağanüstü durumlar için hazırlık, planlar ve destek – böylece zaman baskısı altında da kararlar sakin bir şekilde alınır.", link: "Daha fazla bilgi", href: "#contact" },
          { icon: "graduation", tag: "06 / Training", title: "Eğitimler ve atölyeler", text: "Ekibinizde güvenlik bilincini ve kendinden emin davranışı güçlendiren uygulamaya yönelik eğitimler ve atölyeler.", link: "Daha fazla bilgi", href: "#contact" }
        ]
      },
      gcip: {
        eyebrow: "OUR PLATFORM",
        title: "The world at a glance.",
        text: "GCIP, the Global Country Intelligence Platform, brings risk scores, early warnings, news and AI situation reports with numbered sources for more than 190 countries into one picture.",
        video: { mp4: "assets/video/gcip-dive-en.mp4", webm: "assets/video/gcip-dive-en.webm", poster: "assets/video/gcip-dive-en.jpg", label: "Teaser video of the GCIP platform, 25 seconds, with music", sound_on: "Turn sound on", sound_off: "Turn sound off", play: "Play video" }
      },
      approach: {
        eyebrow: "Yaklaşımımız",
        title: "İşimizin büyüklüğü en küçük ayrıntılarda gizlidir.",
        text: "2005'ten bu yana geleneksel değerleri güvenlik sektörünün yenilikleriyle birleştiriyoruz. Uluslararası faaliyet gösteren şirketlerin yeni güvenlik gereksinimlerini anlamalarına, riskleri değerlendirmelerine ve uygun önlemleri hayata geçirmelerine destek oluyoruz.",
        image: "",
        badge_value: "2005",
        badge_label: "Kuruluş",
        items: [
          { title: "Gizlilik", text: "Sorumlu davranışla kazanılan güven." },
          { title: "Titizlik", text: "Net konseptler ve ölçülebilir kalite." },
          { title: "Müdahale", text: "Gerektiği anda etkili çözümler." }
        ]
      },
      process: {
        eyebrow: "Nasıl çalışıyoruz",
        title: "İlk analizden güvenli uygulamaya.",
        items: [
          { title: "Analiz", text: "Dinliyor, durumu değerlendiriyor ve gerçek riskleri belirliyoruz." },
          { title: "Konsept", text: "Net roller ve önlemler içeren, size özel bir güvenlik konsepti." },
          { title: "Uygulama", text: "Deneyimli uzmanlar tarafından gizli ve titiz uygulama." },
          { title: "Değerlendirme", text: "Her görevin ardından analiz ve sürekli iyileştirme." }
        ]
      },
      group: {
        eyebrow: "Yapı ve uzmanlık",
        title: "Tek ağ. İki perspektif.",
        text: "Backup Grubu, güvenlik danışmanlığını ve operasyonel desteği bir araya getirir. Böylece stratejik planlamayı uluslararası operasyonların gerçekliğiyle buluşturan çözümler ortaya çıkar.",
        items: [
          { icon: "briefcase", tag: "A / Consulting", title: "Backup Consulting Group", text: "Şirketler, kuruluşlar ve kamu kurumları için danışmanlık: risk analizleri, güvenlik konseptleri, acil durum ve kriz yönetimi ile eğitimler ve atölyeler." },
          { icon: "globe", tag: "B / Operations", title: "Backup Operations", text: "Duruma, göreve ve yerel koşullara göre uyarlanmış uzman operasyonel destek ve uluslararası görev olanakları." }
        ]
      },
      references: {
        eyebrow: "Sahada deneyim",
        title: "Güvenilirlik sahada kendini gösterir.",
        text: "TV prodüksiyonları, canlı eğlence, film galaları, uluslararası tanıtım etkinlikleri ve uzun vadeli tesis güvenliğinden seçilmiş proje ve görev referansları.",
        items: [
          { tag: "01 / TV & Entertainment", title: "TV prodüksiyonları ve canlı şovlar", text: "Prodüksiyonlara, sanatçılara ve canlı formatlara uzun yıllardır eşlik – stüdyo ortamlarından büyük seyircili etkinliklere kadar.", chips: "BRAINPOOL, TV total, Schlag den Raab, WOK WM, Schlag den Star, heute show" },
          { tag: "02 / Personalities", title: "Sanatçı ve yakın koruma", text: "Eğlence, film ve müzik dünyasından tanınmış kişiler için projeye özel koruma ve refakat hizmetleri.", chips: "Stefan Raab, Mario Barth, Oliver Pocher, Cindy aus Marzahn, Elyas M’Barek, Carolin Kebekus, Bülent Ceylan, Will Smith, Dwayne Johnson, Jared Leto" },
          { tag: "03 / Premieres & Events", title: "Galalar, tanıtım ve büyük etkinlikler", text: "Film galaları, basın etkinlikleri, tanıtım turları, after-party'ler ve uluslararası prodüksiyonlarda güvenlik refakati ve etkinlik desteği.", chips: "Film galaları, Sinema turları, Basın toplantıları, Canlı turneler, TV prodüksiyonları" },
          { tag: "04 / Long-term", title: "Uzun vadeli tesis ve prodüksiyon güvenliği", text: "Prodüksiyon alanları, etkinlik mekânları ve uluslararası proje ortamları için kesintisiz güvenlik hizmetleri.", chips: "Cape Cross, Kameha Grand Bonn, PWT dünya genelinde projeler, Brainpool, ZDF heute show" }
        ],
        note: "Belirtilen isimler ve projeler, şirketin kamuya açık referans bilgilerine dayanmaktadır. Bu isimlerin anılması, güncel bir iş birliğine ya da adı geçen kişi veya kuruluşların bir tavsiyesine işaret etmez."
      },
      contact: {
        eyebrow: "Bir sonraki adım",
        title: "Güvenlik bir güven meselesidir.",
        text: "İhtiyaçlarınızı bizimle konuşun. Talebinizi gizlilik içinde ele alıyor ve sonraki adımları sizinle birlikte belirliyoruz.",
        cta: { label: "İletişime geçin", href: "#contact" },
        company: "backup concept",
        address: "Waagenstraße 20\n40229 Düsseldorf · Almanya",
        phone: "+49 (0) 211 171 58 515",
        phone_href: "",
        email: "info@backup-concept.de",
        email_href: ""
      },
      footer: {
        text: "© 2026 backup concept. Tüm hakları saklıdır.",
        links: [
          { label: "Künye", href: "#" },
          { label: "Gizlilik politikası", href: "#" },
          { label: "Başa dön", href: "#hero" }
        ]
      }
    }
  },

  sections: [
    { id: "hero", visible: true },
    { id: "stats", visible: true },
    { id: "services", visible: true },
    { id: "gcip", visible: true },
    { id: "approach", visible: true },
    { id: "process", visible: false },
    { id: "group", visible: true },
    { id: "references", visible: true },
    { id: "contact", visible: true }
  ],

  pages: {}
};

var THEME_PRESETS = {
  "Brass": {
    background: "#0a0f14", surface: "#101820", text: "#eef1f2", muted: "#97a3ac", accent: "#c8a96e", accent2: "#e9d6ab", border: "#1d2832",
    light: { background: "#f4f2ed", surface: "#ffffff", text: "#141c22", muted: "#5c676f", accent: "#94713d", accent2: "#6b522c", border: "#dcd8ce" }
  },
  "Graphite": {
    background: "#0b0b0c", surface: "#141416", text: "#ededee", muted: "#8e8f94", accent: "#d9d4c7", accent2: "#a7a29a", border: "#232326",
    light: { background: "#f3f3f1", surface: "#ffffff", text: "#151517", muted: "#606166", accent: "#3f3d39", accent2: "#77736b", border: "#dddcd8" }
  },
  "Midnight": {
    background: "#070b14", surface: "#0d1424", text: "#e8edf6", muted: "#8792a8", accent: "#7fb4ff", accent2: "#c7dcff", border: "#18223a",
    light: { background: "#f2f5fa", surface: "#ffffff", text: "#0e1626", muted: "#5a6578", accent: "#2457b8", accent2: "#163a80", border: "#d8dfeb" }
  },
  "Bordeaux": {
    background: "#0d0809", surface: "#170e10", text: "#f2e9ea", muted: "#a08f92", accent: "#c97a83", accent2: "#ecc3c8", border: "#2a1b1e",
    light: { background: "#f6f1f0", surface: "#ffffff", text: "#1e1213", muted: "#6b5b5d", accent: "#8c2f3b", accent2: "#5e1f28", border: "#e3d8d7" }
  },
  "Emerald": {
    background: "#060d0b", surface: "#0c1714", text: "#e7f0ed", muted: "#879a94", accent: "#5cc2a0", accent2: "#bfe8d9", border: "#16251f",
    light: { background: "#f1f5f3", surface: "#ffffff", text: "#0f1c18", muted: "#596b65", accent: "#1d7a5c", accent2: "#12523d", border: "#d6e0dc" }
  },
  "Mono": {
    background: "#080808", surface: "#101010", text: "#ededed", muted: "#8a8a8a", accent: "#ffffff", accent2: "#9a9a9a", border: "#222222",
    light: { background: "#f5f5f5", surface: "#ffffff", text: "#111111", muted: "#666666", accent: "#111111", accent2: "#555555", border: "#dddddd" }
  },
  "Ivory": {
    background: "#0e1210", surface: "#151b18", text: "#eef0ea", muted: "#98a29a", accent: "#b9c9a3", accent2: "#e3ead6", border: "#222b26",
    light: { background: "#f6f3ea", surface: "#fffdf7", text: "#18201b", muted: "#5d665f", accent: "#2f5d46", accent2: "#1f3f30", border: "#e2ddcf" }
  },
  "Signal": {
    background: "#0a0b09", surface: "#121410", text: "#e9ebe4", muted: "#8d9286", accent: "#ff7a1a", accent2: "#ffc08a", border: "#23261f",
    light: { background: "#f2f2ee", surface: "#ffffff", text: "#121410", muted: "#5c6058", accent: "#c2530a", accent2: "#8a3a06", border: "#dadbd4" }
  },
  "Steel": {
    background: "#0b1015", surface: "#111a22", text: "#e6edf2", muted: "#8a99a6", accent: "#6fd3e8", accent2: "#c4eef7", border: "#1c2833",
    light: { background: "#eef2f5", surface: "#ffffff", text: "#0f1a22", muted: "#56656f", accent: "#0e7490", accent2: "#0b5266", border: "#d3dde4" }
  },
  "Crimson": {
    background: "#0c0a0b", surface: "#151213", text: "#f1eced", muted: "#9b9093", accent: "#e5484d", accent2: "#f5a5a8", border: "#261f21",
    light: { background: "#f7f4f4", surface: "#ffffff", text: "#1a1214", muted: "#675b5e", accent: "#b4232a", accent2: "#7d171d", border: "#e5dcdc" }
  },
  "Arctic": {
    background: "#080c14", surface: "#0f1522", text: "#eaf0fb", muted: "#8b97ad", accent: "#5b8cff", accent2: "#b9ccff", border: "#1a2336",
    light: { background: "#f7f9fc", surface: "#ffffff", text: "#0c1424", muted: "#5a667b", accent: "#2f5bea", accent2: "#1d3fae", border: "#dfe5ee" }
  },
  "Copper": {
    background: "#120d0a", surface: "#1b1410", text: "#f3ece6", muted: "#a39488", accent: "#d98452", accent2: "#f2c7a5", border: "#2c211a",
    light: { background: "#f7f1ea", surface: "#fffaf5", text: "#22170f", muted: "#6e5f53", accent: "#a4532a", accent2: "#74391b", border: "#e7dbcf" }
  },
  "Navy · Brass": {
    background: "#1a253c", surface: "#1c263c", text: "#f4f6fb", muted: "#a3adc2", border: "#2c3955", accent: "#e3b45c", accent2: "#ffd9a0",
    light: { background: "#cdd6e5", surface: "#e0e8f5", text: "#080d16", muted: "#46526a", border: "#bfc8d8", accent: "#8a5f12", accent2: "#0d3682" }
  },
  "Navy · Amber": {
    background: "#1a253c", surface: "#1c263c", text: "#f4f6fb", muted: "#a3adc2", border: "#2c3955", accent: "#f0a640", accent2: "#ffd7a3",
    light: { background: "#cdd6e5", surface: "#e0e8f5", text: "#080d16", muted: "#46526a", border: "#bfc8d8", accent: "#a35c00", accent2: "#0d3682" }
  },
  "Navy · Teal": {
    background: "#1a253c", surface: "#1c263c", text: "#f4f6fb", muted: "#a3adc2", border: "#2c3955", accent: "#4fd1c0", accent2: "#b6f0e8",
    light: { background: "#cdd6e5", surface: "#e0e8f5", text: "#080d16", muted: "#46526a", border: "#bfc8d8", accent: "#0b6b66", accent2: "#0d3682" }
  },
  "Navy · Coral": {
    background: "#1a253c", surface: "#1c263c", text: "#f4f6fb", muted: "#a3adc2", border: "#2c3955", accent: "#ff8f7a", accent2: "#ffd0c6",
    light: { background: "#cdd6e5", surface: "#e0e8f5", text: "#080d16", muted: "#46526a", border: "#bfc8d8", accent: "#b6402b", accent2: "#0d3682" }
  },
  "Navy · Cyan + Gold": {
    background: "#1a253c", surface: "#1c263c", text: "#f4f6fb", muted: "#a3adc2", border: "#2c3955", accent: "#6fd3e8", accent2: "#f2c35b",
    light: { background: "#cdd6e5", surface: "#e0e8f5", text: "#080d16", muted: "#46526a", border: "#bfc8d8", accent: "#0e6f8a", accent2: "#8a5f12" }
  }
};

var PARTICLE_PRESETS = {
  "Night watch": {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 1200 } },
      opacity: { value: 0.5, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.12 } },
      size: { value: 1.8, random: true },
      line_linked: { enable: true, distance: 165, opacity: 0.16, width: 1 },
      move: { speed: 0.6, direction: "none", random: true, straight: false, out_mode: "out" }
    },
    interactivity: { events: { onhover: { enable: true, mode: "grab" } } },
    network: { form: "lines", electric: { enable: true, style: "pulses", count: 4, speed: 120, size: 2, trail: 16 } }
  },
  "Perimeter": {
    particles: {
      number: { value: 42, density: { enable: true, value_area: 1000 } },
      opacity: { value: 0.45, random: true },
      size: { value: 1.8, random: true },
      line_linked: { enable: true, distance: 200, opacity: 0.14, width: 1 },
      move: { speed: 0.45, direction: "none", random: true, out_mode: "bounce" }
    },
    interactivity: { events: { onhover: { enable: true, mode: "grab" } } },
    network: { form: "triangles", fill_opacity: 0.035, electric: { enable: false } }
  },
  "Silk curves": {
    particles: {
      number: { value: 45, density: { enable: true, value_area: 1100 } },
      opacity: { value: 0.45, random: true },
      size: { value: 1.6, random: true },
      line_linked: { enable: true, distance: 190, opacity: 0.18, width: 0.8 },
      move: { speed: 0.4, direction: "none", random: true, out_mode: "out" }
    },
    interactivity: { events: { onhover: { enable: true, mode: "grab" } } },
    network: { form: "curves", curve: 0.35, electric: { enable: true, style: "pulses", count: 3, speed: 90, size: 1.8, trail: 18 } }
  },
  "Constellation": {
    particles: {
      number: { value: 110, density: { enable: true, value_area: 1000 } },
      opacity: { value: 0.7, random: true, anim: { enable: true, speed: 0.8, opacity_min: 0.05 } },
      size: { value: 1.5, random: true },
      line_linked: { enable: true, distance: 130, opacity: 0.24, width: 0.8 },
      move: { speed: 0.25, direction: "none", random: true, out_mode: "out" }
    },
    interactivity: { events: { onhover: { enable: true, mode: "bubble" } } },
    network: { form: "constellation", neighbors: 2, electric: { enable: false } }
  },
  "Circuit": {
    particles: {
      number: { value: 70, density: { enable: true, value_area: 1000 } },
      shape: { type: "edge" },
      opacity: { value: 0.55, random: false },
      size: { value: 2.2, random: false },
      line_linked: { enable: true, distance: 150, opacity: 0.22, width: 1 },
      move: { speed: 0.5, direction: "none", random: false, straight: false, out_mode: "bounce" }
    },
    interactivity: { events: { onhover: { enable: true, mode: "grab" } } },
    network: { form: "dashed", dash: 4, electric: { enable: true, style: "both", count: 8, speed: 240, size: 2, trail: 10 } }
  },
  "Quiet dust": {
    particles: {
      number: { value: 70, density: { enable: true, value_area: 1000 } },
      opacity: { value: 0.35, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.05 } },
      size: { value: 1.4, random: true },
      line_linked: { enable: false },
      move: { speed: 0.35, direction: "top", random: true, out_mode: "out" }
    },
    interactivity: { events: { onhover: { enable: false } } },
    network: { form: "lines", electric: { enable: false } }
  },
  "Off": {
    particles: { number: { value: 0 }, line_linked: { enable: false } },
    network: { electric: { enable: false } }
  }
};

var MAP_PRESETS = {
  "Night watch": {},
  "Dense grid": {
    density: 1, hex: false, dot_size: 0.8, dot_opacity: 0.45, links: "none", drift: 0.4, mouse: "repulse", mouse_strength: 0.8
  },
  "Honeycomb mesh": {
    density: 2, hex: true, dot_size: 1.4, links: "mesh", link_opacity: 0.12, link_distance: 1.2, mouse: "grab"
  },
  "Constellation": {
    density: 2.5, dot_size: 1.6, links: "constellation", link_share: 0.6, link_opacity: 0.2, link_distance: 1.9, drift: 2.2, mouse: "bubble"
  },
  "Global network": {
    density: 3, dot_size: 1.8, dot_opacity: 0.6, links: "mesh", link_opacity: 0.18, link_distance: 1.6, drift: 1.6, intro: "assemble",
    routes: { speed: 0.35, arc_height: 0.4 }
  },
  "Minimal": {
    density: 2, dot_size: 1, dot_opacity: 0.35, borders: false, links: "none", drift: 0.6, mouse: "attract", grab_lines: 0,
    routes: { enable: false }
  },

  "Surface: Atlas": { style: "surface", surface: {} },
  "Surface: Solid": {
    style: "surface",
    surface: { fill_opacity: 0.85, shade: "varied", shade_depth: 0.35, border_width: 1, border_opacity: 0.9, hover_opacity: 0.4, hover_fade: 0.3 }
  },
  "Surface: Blueprint": {
    style: "surface",
    surface: { mode: "outline", border_width: 0.7, coast_width: 1.2, ocean_opacity: 0.07, graticule: true, graticule_step: 15, graticule_opacity: 0.16,
               hover_opacity: 0.3, hover_border: 1.4, hover_glow: 6 },
    colors: { borders: "#3b8fe0", coast: "#2a78c8", graticule: "#3b8fe0", ocean: "#3b8fe0", hover: "#1d6fd0" }
  },
  "Surface: Tiles": {
    style: "surface",
    surface: { mode: "tiles", tile: 2, tile_gap: 0.25, tile_shape: "square", fill_opacity: 0.55, shade: "vertical", shade_depth: 0.5, hover_opacity: 0.9, hover_glow: 8 }
  },
  "Surface: Round tiles": {
    style: "surface",
    surface: { mode: "tiles", tile: 3, tile_gap: 0.3, tile_shape: "round", fill_opacity: 0.7, shade: "varied", shade_depth: 0.4, hover_opacity: 0.95, hover_glow: 12 }
  },
  "Surface: Reach": {
    style: "surface",
    surface: { fill_opacity: 0.14, shade: "flat", border_opacity: 0.4, coast_opacity: 0.6, reached_opacity: 0.85, graticule: true, graticule_step: 30, graticule_opacity: 0.1,
               hover_opacity: 0.45 },
    colors: { reached: "#ffd166" }
  },
  "Surface: Neon": {
    style: "surface",
    surface: { mode: "outline", border_width: 1, border_opacity: 0.95, coast_width: 1.3, hover_opacity: 0.5, hover_border: 2, hover_glow: 22, hover_fade: 0.25 },
    colors: { borders: "#39ffd0", coast: "#39ffd0", hover: "#ff3df2", routes: "#ffe14d", city_names: "#ffe14d", sparks: "#ffffff" }
  },
  "Surface: Paper": {
    style: "surface",
    surface: { fill_opacity: 0.5, shade: "flat", border_width: 0.5, border_opacity: 0.95, coast_width: 0.9, ocean_opacity: 0.1, graticule: true,
               graticule_step: 15, graticule_opacity: 0.08, hover_opacity: 0.6, hover_glow: 0 }
  },
  "Surface: Horizon": {
    style: "surface",
    surface: { fill_opacity: 0.8, shade: "vertical", shade_depth: 0.8, border_width: 0.6, border_opacity: 0.5, hover_opacity: 0.35, hover_glow: 10 }
  },
  "Surface: Gold leaf": {
    style: "surface",
    surface: { fill_opacity: 0.6, shade: "varied", shade_depth: 0.5, border_width: 0.7, border_opacity: 0.8, coast_width: 1.1, hover_opacity: 0.85, hover_glow: 10 },
    colors: { fill: "#c9a24a", borders: "#8a6a24", coast: "#8a6a24", hover: "#f0c75e", routes: "#a07a2c", city_names: "#8a6a24" }
  },
  "Surface: Radar": {
    style: "surface",
    surface: { mode: "outline", border_width: 0.6, border_opacity: 0.55, coast_width: 1, coast_opacity: 0.9, ocean_opacity: 0.05, graticule: true, graticule_step: 10,
               graticule_opacity: 0.22, hover_opacity: 0.35, hover_border: 1.6, hover_glow: 12 },
    colors: { borders: "#2fa86a", coast: "#2fa86a", graticule: "#2fa86a", ocean: "#2fa86a", hover: "#4be38f", routes: "#4be38f", city_names: "#2fa86a", sparks: "#c9ffd9" }
  },
  "Surface: Ice": {
    style: "surface",
    surface: { fill_opacity: 0.45, shade: "vertical", shade_depth: 0.6, border_width: 0.5, border_opacity: 0.6, coast_width: 1.2, ocean_opacity: 0.06, hover_opacity: 0.7, hover_glow: 6 },
    colors: { fill: "#5fa8d8", borders: "#3d82b4", coast: "#3d82b4", ocean: "#5fa8d8", hover: "#2f7fc0" }
  },
  "Surface: Sunset": {
    style: "surface",
    surface: { fill_opacity: 0.7, shade: "horizontal", shade_depth: 0.7, border_width: 0.6, border_opacity: 0.6, hover_opacity: 0.8, hover_glow: 14 },
    colors: { fill: "#e0703a", borders: "#a8452a", coast: "#a8452a", hover: "#ffb347", routes: "#c4452e", city_names: "#a8452a" }
  },
  "Surface: Mosaic": {
    style: "surface",
    surface: { mode: "tiles", tile: 1, tile_gap: 0.12, tile_shape: "square", fill_opacity: 0.8, shade: "varied", shade_depth: 0.6, hover_opacity: 1, hover_glow: 6, hover_fade: 0.3 }
  },
  "Surface: Terminal": {
    style: "surface",
    surface: { mode: "tiles", tile: 2, tile_gap: 0.35, tile_shape: "round", fill_opacity: 0.85, shade: "vertical", shade_depth: 0.4, hover_opacity: 1, hover_glow: 14 },
    colors: { fill: "#2fa86a", hover: "#c9ffd9", routes: "#c9ffd9", city_names: "#2fa86a", sparks: "#ffffff" }
  },
  "Surface: Ghost": {
    style: "surface",
    surface: { fill_opacity: 0.06, shade: "flat", border_width: 0.5, border_opacity: 0.35, coast_width: 0.8, coast_opacity: 0.5, hover_opacity: 0.5, hover_border: 1.8, hover_glow: 16, hover_fade: 0.12 }
  },
  "Surface: Ink": {
    style: "surface",
    surface: { fill_opacity: 0.92, shade: "varied", shade_depth: 0.3, border_width: 0.8, border_opacity: 0.55, coast_width: 1, hover_opacity: 0.9, hover_glow: 0 },
    colors: { fill: "#243b63", borders: "#9fb8e0", coast: "#9fb8e0", hover: "#e3b04b", routes: "#e3b04b", city_names: "#e3b04b" }
  }
};

(function () {
  function plain(look) {
    return Object.assign({
      scale: 1, offset_x: 0, offset_y: 0, borders: false, links: "none", drift: 0,
      mouse: "none", grab_lines: 0, mouse_links: 0, intro: "fade", intro_duration: 1.2
    }, look);
  }
  var one = function (dark, light) {
    var set = function (c) { return { dots: c, fill: c, borders: c, coast: c, hover: "@accent" }; };
    return { colors: set(dark), colors_light: set(light) };
  };
  var blue = one("#8fb0e8", "#4f6fa8"), grey = one("#a9b2c3", "#7d8798");
  var editable = (function () { var b = { dots: "", fill: "", borders: "", coast: "", hover: "" }; return { colors: Object.assign({}, b), colors_light: Object.assign({}, b) }; })();
  var dots = function (look) { return plain(Object.assign({ style: "dots", hex: false }, blue, look)); };
  var surface = function (look, tone) {
    return plain(Object.assign({ style: "surface",
      surface: Object.assign({ mode: "fill", shade: "flat", fill_opacity: 0.2, border_width: 0, coast_width: 0, hover_opacity: 0.6, hover_border: 1.2, hover_glow: 0 }, look) }, tone || blue));
  };
  Object.assign(MAP_PRESETS, {
    "Plain: Dots": dots({ density: 1.5, dot_size: 1.2, dot_opacity: 0.55 }),
    "Plain: Fine dots": dots({ density: 1, dot_size: 0.8, dot_opacity: 0.8 }),
    "Plain: Large dots": dots({ density: 3, dot_size: 2.4, dot_opacity: 0.55 }),
    "Plain: Grey dots": dots({ density: 1.5, dot_size: 1.2, dot_opacity: 0.7, colors: grey.colors, colors_light: grey.colors_light }),
    "Plain: Surface flat": surface({}),
    "Plain: Surface borders": surface({ border_width: 0.6, border_opacity: 0.45 }),
    "Plain: Surface grey": surface({ border_width: 0.6, border_opacity: 0.5 }, grey),
    "Plain: Surface editable": surface({ border_width: 0.6, border_opacity: 0.45 }, editable),
    "Plain: Outlines": surface({ mode: "outline", border_width: 0.5, border_opacity: 0.45, coast_width: 0.9, coast_opacity: 0.8 }),
    "Plain: Coastline": surface({ mode: "outline", coast_width: 1, coast_opacity: 0.85 }),
    "Plain: Squares": surface({ mode: "tiles", tile: 2, tile_gap: 0.25, tile_shape: "square", fill_opacity: 0.3 }),
    "Plain: Round dots": surface({ mode: "tiles", tile: 3, tile_gap: 0.35, tile_shape: "round", fill_opacity: 0.45 })
  });
})();

var SKYLINE_PRESETS = {
  "Night lights": {},
  "Blueprint": {
    spacing: 4, dot_size: 0.8, dot_opacity: 0.4, windows: false, clock: false, links: "mesh", link_opacity: 0.14,
    link_distance: 1.1, drift: 0.2, mouse: "attract", reflection_opacity: 0.2
  },
  "Constellation": {
    spacing: 7, dot_size: 1.5, dot_opacity: 0.6, links: "constellation", link_share: 0.7, link_distance: 2,
    link_opacity: 0.2, drift: 1.4, mouse: "bubble", intro: "assemble"
  },
  "Fine grain": {
    spacing: 3.2, dot_size: 0.7, dot_opacity: 0.55, links: "none", window_share: 0.4, drift: 0.3
  },
  "Minimal": {
    spacing: 5, dot_opacity: 0.4, windows: false, beacons: false, clock: false, links: "none",
    reflection: false, mouse: "none", hover_building: false
  }
};

var LOGO_PRESETS = {
  "Monogram": {},
  "Honeycomb": { spacing: 7, hex: true, dot_size: 1.7, links: "mesh", link_distance: 1.2, link_opacity: 0.16, dust: 30, mouse: "bubble" },
  "Fine silk": { spacing: 3.8, hex: false, dot_size: 0.8, dot_opacity: 0.5, links: "none", dust: 80, dust_opacity: 0.3, sweep_width: 60 },
  "Network": { spacing: 9, dot_size: 2, links: "constellation", link_share: 0.75, link_distance: 2.1, link_opacity: 0.22, dust: 70, dust_link_distance: 160, mouse: "grab", intro: "implode" },
  "Two-tone": { two_tone: true, spacing: 5.5, dot_size: 1.2, links: "constellation", link_share: 0.3, intro: "rise" },
  "Quiet": { spacing: 6, dot_opacity: 0.35, outline_opacity: 0.6, links: "none", dust: 0, sweep: false, drift: 0.4, mouse: "attract", mouse_strength: 0.3 },
  "Outline": { fill: false, outline_spacing: 0.5, outline_size: 1.1, links: "mesh", link_distance: 1.05, link_opacity: 0.35, dust: 40, intro: "implode" },
  "Neon": { two_tone: true, fill: false, outline_spacing: 0.4, outline_size: 1.4, outline_opacity: 1, links: "none", sweep_every: 4, sweep_width: 70, sweep_strength: 1, dust: 25, mouse: "bubble" },
  "Pixel": { hex: false, dot_shape: "square", spacing: 7, dot_size: 2.1, dot_opacity: 0.6, outline: "none", links: "none", dust: 30, sweep_width: 60, intro: "rise" },
  "Mosaic": { dot_shape: "square", spacing: 5, dot_size: 1.8, dot_opacity: 0.7, outline: "none", links: "none", dust: 0, drift: 0.3, mouse: "repulse", mouse_strength: 1 },
  "Blueprint": { hex: false, spacing: 8, dot_size: 0.9, outline_spacing: 0.5, outline_size: 1, links: "mesh", link_distance: 1.05, link_opacity: 0.3, dust: 20, mouse: "grab" },
  "Circuit": { hex: false, spacing: 10, dot_size: 1.6, outline_spacing: 0.6, links: "mesh", link_distance: 1.05, link_opacity: 0.4, link_width: 1, dust: 35, mouse: "grab", grab_lines: 20, intro: "fade" },
  "Stardust": { spacing: 9, dot_size: 1, dot_opacity: 0.35, outline_spacing: 0.45, outline_size: 0.7, links: "none", dust: 140, dust_opacity: 0.55, drift: 2.2, drift_speed: 0.4, intro: "implode", intro_duration: 3.2 }
};

var SITE_TEMPLATES = {
  "Backup Classic": {
    about: "The original look: navy and brass, serif headlines, world map.",
    colors: "Brass",
    theme: { default_mode: "dark", font_sans: "System", font_display: "System serif", font_mono: "System mono", radius: 4, max_width: 1200, density: "normal" },
    effects: {},
    map: "Night watch", skyline: "Night lights", particles: "Night watch"
  },
  "Ivory Ledger": {
    about: "Calm and premium: light ivory with forest green, elegant serif, lots of space, quiet map.",
    colors: "Ivory",
    theme: { default_mode: "light", font_sans: "Manrope", font_display: "Cormorant Garamond", font_mono: "System mono", radius: 2, max_width: 1160, density: "airy" },
    effects: {
      grid: false, top_glow: true, top_glow_strength: 0.2, overlay: "none", eyebrow_style: "line",
      card_spotlight: false, card_tilt: false, nav_hover: "underline", background: "map", hero_scrim: 0.85
    },
    map: "Minimal", skyline: "Fine grain", particles: "Quiet dust"
  },
  "Night Ops": {
    about: "Tactical: black with signal orange, technical fonts, scanlines, decoding headlines, dense map.",
    colors: "Signal",
    theme: { default_mode: "dark", font_sans: "Space Grotesk", font_display: "Same as text", font_mono: "JetBrains Mono", radius: 0, max_width: 1240, density: "compact" },
    effects: {
      grid: true, grid_opacity: 0.06, top_glow: true, top_glow_strength: 0.18, overlay: "scanlines", overlay_opacity: 0.1,
      title_anim: "decode", eyebrow_style: "slashes", nav_hover: "scramble", card_tilt: false, background: "map", hero_scrim: 0.75
    },
    map: "Dense grid", skyline: "Blueprint", particles: "Circuit"
  },
  "Rhine Steel": {
    about: "Modern and local: steel blue with ice cyan, clean sans-serif, rounded cards, Düsseldorf skyline behind the hero.",
    colors: "Steel",
    theme: { default_mode: "dark", font_sans: "Inter", font_display: "Inter", font_mono: "IBM Plex Mono", radius: 10, max_width: 1200, density: "normal" },
    effects: {
      grid: true, grid_opacity: 0.04, overlay: "none", eyebrow_style: "dot", nav_hover: "glow", background: "skyline", hero_scrim: 0.7
    },
    map: "Honeycomb mesh", skyline: "Night lights", particles: "Perimeter"
  },
  "Crimson Shield": {
    about: "Strong and serious: charcoal with crimson red, classic serif headlines, particle network.",
    colors: "Crimson",
    theme: { default_mode: "dark", font_sans: "IBM Plex Sans", font_display: "Playfair Display", font_mono: "IBM Plex Mono", radius: 6, max_width: 1200, density: "normal" },
    effects: {
      overlay: "noise", overlay_opacity: 0.1, eyebrow_style: "line", nav_hover: "brackets", background: "particles", hero_scrim: 0.8
    },
    map: "Constellation", skyline: "Constellation", particles: "Constellation"
  },
  "Arctic": {
    about: "Fresh and friendly: bright white with electric blue, round shapes, airy spacing, honeycomb map.",
    colors: "Arctic",
    theme: { default_mode: "light", font_sans: "Sora", font_display: "Sora", font_mono: "System mono", radius: 14, max_width: 1180, density: "airy" },
    effects: {
      grid: false, top_glow: true, top_glow_strength: 0.35, overlay: "none", eyebrow_style: "dot", nav_hover: "underline",
      background: "map", hero_scrim: 0.9, light_boost: 1.6
    },
    map: "Honeycomb mesh", skyline: "Fine grain", particles: "Silk curves"
  },
  "Sandstone": {
    about: "Warm and personal: dark brown with copper, soft serif headlines, Düsseldorf skyline behind the hero.",
    colors: "Copper",
    theme: { default_mode: "dark", font_sans: "Manrope", font_display: "Fraunces", font_mono: "System mono", radius: 8, max_width: 1200, density: "normal" },
    effects: {
      overlay: "noise", overlay_opacity: 0.14, eyebrow_style: "line", nav_hover: "underline", background: "skyline", hero_scrim: 0.75
    },
    map: "Global network", skyline: "Night lights", particles: "Silk curves"
  }
};
