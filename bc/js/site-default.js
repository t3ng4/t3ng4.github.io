var ENGINE_DEFAULTS = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
(function lay(base, over) {
  Object.keys(over).forEach(function (k) {
    var v = over[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) lay(base[k], v);
    else base[k] = v;
  });
})(DEFAULT_CONFIG, {
  "meta": {
    "editor": {
      "enabled": true,
      "button": true
    },
    "favicon": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-20%20-45%20260%20216%22%3E%3Crect%20x%3D%22-20%22%20y%3D%22-45%22%20width%3D%22260%22%20height%3D%22216%22%20rx%3D%2218%22%20fill%3D%22%23070b14%22%2F%3E%3Cg%20fill%3D%22%237fb4ff%22%3E%3Cpath%20d%3D%22M25%2013c0-5-2-7-8-7h-5V0h39v49c10-9%2021-14%2035-14%2025%200%2043%2018%2043%2043%200%2028-20%2048-48%2048-15%200-25-5-34-14l-5%2012H25V13zm26%2047v43c7%209%2016%2014%2027%2014%2018%200%2029-15%2029-39%200-22-10-35-27-35-12%200-22%206-29%2017z%22%2F%3E%3Cpath%20d%3D%22M183%2039c-12-5-24-7-37-4-23%205-37%2024-37%2047%200%2026%2018%2042%2043%2042%2018%200%2031-8%2041-22l-5-4c-8%2010-17%2015-28%2015-17%200-27-13-27-34%200-23%2010-37%2026-37%208%200%2013%203%2017%2010%204%207%207%2010%2013%2010%207%200%2012-5%2012-12%200-6-6-11-18-15z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E"
  },
  "i18n": {
    "languages": [
      "de",
      "en"
    ],
    "default": "de",
    "auto_detect": false,
    "switcher": true
  },
  "theme": {
    "preset": "Custom",
    "background": "#141c2e",
    "surface": "#1c263c",
    "text": "#eef2fa",
    "muted": "#a0abc2",
    "accent": "#7fb4ff",
    "accent2": "#c7dcff",
    "border": "#2c3955",
    "light": {
      "background": "#dbe1eb",
      "surface": "#e9edf4",
      "text": "#0e1626",
      "muted": "#46526a",
      "accent": "#1e4a9e",
      "accent2": "#163a80",
      "border": "#bfc8d8"
    },
    "default_mode": "dark",
    "mode_toggle": true,
    "font_sans": "System",
    "font_display": "System serif",
    "font_mono": "System mono",
    "radius": 4,
    "max_width": 1200,
    "density": "normal",
    "custom_fonts": [],
    "font_brand": "Same as text",
    "text_scale": 1,
    "heading_scale": 1,
    "heading_weight": 500,
    "heading_tracking": -0.02
  },
  "effects": {
    "grid": true,
    "grid_opacity": 0.035,
    "top_glow": true,
    "top_glow_strength": 0.3,
    "cursor_glow": false,
    "cursor_glow_size": 560,
    "overlay": "noise",
    "overlay_opacity": 0.12,
    "title_anim": "decode",
    "title_anim_scope": "hero",
    "eyebrow_style": "line",
    "reveal": true,
    "card_spotlight": true,
    "card_tilt": true,
    "count_up": true,
    "nav_hover": "underline",
    "nav_scrollspy": true,
    "background": "map",
    "ambient": true,
    "ambient_opacity": 0.55,
    "particles_scope": "hero",
    "particles_opacity": 0.85,
    "particles_follow_accent": true,
    "light_boost": 2.4,
    "hero_image": "",
    "hero_image_opacity": 0.22,
    "hero_scrim": 0.8
  },
  "map": {
    "density": 1.5,
    "hex": true,
    "scale": 1,
    "offset_x": 0,
    "offset_y": 0,
    "dot_size": 1.15,
    "dot_opacity": 0.5,
    "borders": true,
    "border_opacity": 0.9,
    "links": "constellation",
    "link_share": 0.3,
    "link_distance": 1.3,
    "link_opacity": 0.1,
    "link_width": 0.6,
    "drift": 5,
    "drift_speed": 1.25,
    "intro": "assemble",
    "intro_duration": 2.6,
    "mouse": "grab",
    "mouse_radius": 305,
    "mouse_strength": 0.6,
    "grab_lines": 10,
    "mouse_links": 0.55,
    "hover_country": true,
    "country_label": true,
    "follow_accent": true,
    "dot_color": "#c8a96e",
    "border_color": "#e9d6ab",
    "route_color": "#e9d6ab",
    "routes": {
      "enable": true,
      "hub": {
        "name": "Düsseldorf",
        "lat": 51.23,
        "lon": 6.78
      },
      "list": [
        {
          "name": "London",
          "lat": 51.51,
          "lon": -0.13
        },
        {
          "name": "New York",
          "lat": 40.71,
          "lon": -74.01
        },
        {
          "name": "Los Angeles",
          "lat": 34.05,
          "lon": -118.24
        },
        {
          "name": "Dubai",
          "lat": 25.2,
          "lon": 55.27
        },
        {
          "name": "Cape Cross",
          "lat": -21.77,
          "lon": 13.95
        },
        {
          "name": "Singapore",
          "lat": 1.35,
          "lon": 103.82
        }
      ],
      "speed": 0.21,
      "sparks": true,
      "labels": true,
      "opacity": 0.7,
      "arc_height": 0.28
    }
  },
  "platform": {
    "preview": true,
    "data_file": "gcip-preview.json",
    "name": "GCIP",
    "logo": "",
    "base_url": "",
    "login_path": "/login",
    "return_param": "next",
    "colors": {
      "very_low": "#2a7462",
      "low": "#38a889",
      "moderate": "#e3c066",
      "high": "#dc7a33",
      "critical": "#bf2f57"
    },
    "colors_light": {
      "very_low": "#5fb89c",
      "low": "#319b7d",
      "moderate": "#d9a032",
      "high": "#c9551f",
      "critical": "#7f1838"
    }
  },
  "logo_fx": {
    "size": 0.4,
    "offset_x": 0.22,
    "offset_y": 0.02,
    "mobile_size": 0.82,
    "mobile_offset_y": 0.3,
    "spacing": 6,
    "hex": true,
    "dot_size": 1.3,
    "dot_opacity": 0.55,
    "outline_opacity": 0.95,
    "two_tone": false,
    "dot_shape": "circle",
    "fill": true,
    "outline": "contour",
    "outline_spacing": 0.8,
    "outline_size": 0.9,
    "links": "constellation",
    "link_share": 0.4,
    "link_distance": 1.6,
    "link_opacity": 0.14,
    "link_width": 0.6,
    "dust": 77,
    "dust_speed": 1,
    "dust_opacity": 0.45,
    "dust_links": true,
    "dust_link_distance": 130,
    "sweep": true,
    "sweep_every": 7,
    "sweep_width": 40,
    "sweep_strength": 0.9,
    "drift": 2.6,
    "drift_speed": 2.9,
    "intro": "assemble",
    "intro_duration": 2.4,
    "mouse": "attract",
    "mouse_radius": 140,
    "mouse_strength": 0.7,
    "grab_lines": 12,
    "mouse_links": 0.6,
    "follow_accent": true,
    "dot_color": "#c8a96e",
    "outline_color": "#e9d6ab"
  },
  "emblem": {
    "style": "radar",
    "rings": true,
    "radar_sweep": true,
    "size": 0.62,
    "detail": 0.55,
    "dust": 50
  },
  "skyline": {
    "band": true,
    "band_height": 320,
    "height": 0.5,
    "scale": 1,
    "offset_x": 0,
    "spacing": 4.5,
    "dot_size": 1,
    "dot_opacity": 0.5,
    "outline_opacity": 0.9,
    "windows": true,
    "window_share": 0.55,
    "window_opacity": 0.95,
    "twinkle_speed": 0.35,
    "beacons": true,
    "beacon_color": "#ff5a4f",
    "clock": true,
    "reflection": true,
    "water": 0.3,
    "reflection_opacity": 0.35,
    "waves": 1,
    "links": "constellation",
    "link_share": 0.35,
    "link_distance": 1.5,
    "link_opacity": 0.12,
    "link_width": 0.6,
    "drift": 0.5,
    "drift_speed": 0.8,
    "intro": "rise",
    "intro_duration": 2.4,
    "mouse": "repulse",
    "mouse_radius": 110,
    "mouse_strength": 0.6,
    "mouse_links": 0.55,
    "hover_building": true,
    "building_label": true,
    "follow_accent": true,
    "dot_color": "#c8a96e",
    "outline_color": "#e9d6ab",
    "window_color": "#ffd27a"
  },
  "particles": {
    "number": {
      "value": 60,
      "density": {
        "enable": true,
        "value_area": 1200
      }
    },
    "color": {
      "value": "#c8a96e"
    },
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#000000"
      },
      "polygon": {
        "nb_sides": 6
      },
      "image": {
        "src": "",
        "width": 100,
        "height": 100
      }
    },
    "opacity": {
      "value": 0.5,
      "random": true,
      "anim": {
        "enable": true,
        "speed": 0.5,
        "opacity_min": 0.12,
        "sync": false
      }
    },
    "size": {
      "value": 1.8,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 20,
        "size_min": 0.5,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 165,
      "color": "#c8a96e",
      "opacity": 0.16,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 0.6,
      "direction": "none",
      "random": true,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
      "attract": {
        "enable": false,
        "rotateX": 600,
        "rotateY": 1200
      }
    }
  },
  "interactivity": {
    "detect_on": "window",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },
      "onclick": {
        "enable": false,
        "mode": "repulse"
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 190,
        "line_linked": {
          "opacity": 0.45
        }
      },
      "bubble": {
        "distance": 200,
        "size": 5,
        "duration": 2,
        "opacity": 1,
        "speed": 3
      },
      "repulse": {
        "distance": 140,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 3
      },
      "remove": {
        "particles_nb": 2
      }
    }
  },
  "retina_detect": true,
  "network": {
    "form": "lines",
    "fill_opacity": 0.04,
    "curve": 0.3,
    "neighbors": 3,
    "dash": 6,
    "electric": {
      "enable": true,
      "intensity": 1,
      "style": "pulses",
      "color": "#e9d6ab",
      "count": 4,
      "speed": 120,
      "size": 2,
      "trail": 16
    }
  },
  "content": {
    "en": {
      "meta": {
        "title": "backup concept — Security · Protection · Operations",
        "description": "Strategic security concepts and operational security services in Germany and abroad. Close protection, site security and event security since 2005."
      },
      "ui": {
        "copied": "copied",
        "menu": "Menu",
        "language": "Language",
        "mode": "Switch light / dark",
        "start": "Start"
      },
      "preview": {
        "eyebrow": "{name} · Country preview",
        "risk": "Risk class",
        "trend": "Trend",
        "as_of": "As of",
        "levels": {
          "very_low": "Very low",
          "low": "Low",
          "moderate": "Moderate",
          "high": "High",
          "critical": "Critical"
        },
        "trends": {
          "improving": "Improving",
          "stable": "Stable",
          "stable_moderate": "Unchanged",
          "stable_high": "Persistently high",
          "stable_critical": "Persistently critical",
          "deteriorating": "Deteriorating",
          "rapidly_deteriorating": "Rapidly deteriorating"
        },
        "insufficient": "Insufficient data",
        "provisional": "Provisional",
        "provisional_note": "Draft model: results are provisional and may change.",
        "see_more": "See more",
        "login_note": "Sign-in to {name} required",
        "close": "Close"
      },
      "brand": {
        "name": "backup concept",
        "tagline": "- operations -",
        "logo": "monogram",
        "logo_src": ""
      },
      "nav": [
        {
          "label": "Services",
          "href": "#services"
        },
        {
          "label": "Approach",
          "href": "#approach"
        },
        {
          "label": "Group",
          "href": "#group"
        },
        {
          "label": "References",
          "href": "#references"
        },
        {
          "label": "What The Hack!",
          "href": "#game"
        },
        {
          "label": "Contact",
          "href": "#contact"
        }
      ],
      "nav_cta": {
        "label": "Confidential enquiry",
        "href": "#contact"
      },
      "nav_login": {
        "label": "{name} login"
      },
      "hero": {
        "status": "Düsseldorf · operating worldwide since 2005",
        "eyebrow": "Strategic security. Operational excellence.",
        "title": "360° security.",
        "title_accent": "Worldwide.",
        "text": "Strategic concepts and operations from Düsseldorf – discreet, precise, international.",
        "cta_primary": {
          "label": "See our services",
          "href": "#services"
        },
        "cta_secondary": {
          "label": "Make a confidential enquiry",
          "href": "#contact"
        }
      },
      "stats": {
        "items": [
          {
            "value": "2005",
            "suffix": "",
            "label": "Established",
            "animate": "no"
          },
          {
            "value": "360",
            "suffix": "°",
            "label": "Security perspective",
            "animate": "yes"
          },
          {
            "value": "2",
            "suffix": "",
            "label": "Divisions: consulting & operations",
            "animate": "yes"
          },
          {
            "value": "Global",
            "suffix": "",
            "label": "Operational reach",
            "animate": "no"
          }
        ]
      },
      "services": {
        "eyebrow": "What we do",
        "title": "Protection. In every dimension.",
        "text": "backup concept combines in-depth expertise with many years of operational experience. Our services are tailored to each client's requirements, risks and operating environment.",
        "items": [
          {
            "icon": "person-shield",
            "tag": "01 / Protection",
            "title": "Close protection",
            "text": "Individual protection strategies for people and personal assets, combining physical security measures with an awareness of digital risks.",
            "link": "Learn more",
            "href": "#contact"
          },
          {
            "icon": "building",
            "tag": "02 / Assets",
            "title": "Asset & site security",
            "text": "Security concepts for buildings, facilities and valuable assets, combining access control, monitoring and tailored protective measures.",
            "link": "Learn more",
            "href": "#contact"
          },
          {
            "icon": "stage",
            "tag": "03 / Events",
            "title": "Event security",
            "text": "From risk assessment and planning through to delivery: security concepts for events and productions.",
            "link": "Learn more",
            "href": "#contact"
          },
          {
            "icon": "compass",
            "tag": "04 / Consulting",
            "title": "Risk analysis & concepts",
            "text": "Structured risk and threat assessments that turn into clear, workable security concepts for companies, organisations and authorities.",
            "link": "Learn more",
            "href": "#contact"
          },
          {
            "icon": "alert",
            "tag": "05 / Crisis",
            "title": "Emergency & crisis management",
            "text": "Preparation, plans and support for the moments that matter — so decisions can be made calmly when time is short.",
            "link": "Learn more",
            "href": "#contact"
          },
          {
            "icon": "graduation",
            "tag": "06 / Training",
            "title": "Training & workshops",
            "text": "Practical training and workshops that build security awareness and confident behaviour within your team.",
            "link": "Learn more",
            "href": "#contact"
          }
        ]
      },
      "approach": {
        "eyebrow": "Our commitment",
        "title": "The scale of our work lies in the smallest details.",
        "text": "Since 2005, we have combined traditional values with innovation in the security sector. We support internationally active organisations in understanding new security requirements, assessing risks and implementing appropriate measures.",
        "image": "",
        "badge_value": "2005",
        "badge_label": "Since",
        "items": [
          {
            "title": "Discretion",
            "text": "Trust built through responsible conduct."
          },
          {
            "title": "Precision",
            "text": "Clear concepts and measurable quality."
          },
          {
            "title": "Responsiveness",
            "text": "Effective solutions when they matter."
          }
        ]
      },
      "process": {
        "eyebrow": "How we work",
        "title": "From first assessment to safe delivery.",
        "items": [
          {
            "title": "Analysis",
            "text": "We listen, assess the situation and identify the real risks."
          },
          {
            "title": "Concept",
            "text": "A tailored security concept with clear roles and measures."
          },
          {
            "title": "Operation",
            "text": "Discreet, precise delivery by experienced specialists."
          },
          {
            "title": "Review",
            "text": "Debrief and continuous improvement after every assignment."
          }
        ]
      },
      "group": {
        "eyebrow": "Structure & expertise",
        "title": "One network. Two perspectives.",
        "text": "The Backup Group brings together security consulting and operational support, connecting strategic planning with the realities of international assignments.",
        "items": [
          {
            "icon": "briefcase",
            "tag": "A / Consulting",
            "title": "Backup Consulting Group",
            "text": "Advisory services for companies, organisations and public authorities: risk assessments, security concepts, emergency and crisis management, training and workshops."
          },
          {
            "icon": "globe",
            "tag": "B / Operations",
            "title": "Backup Operations",
            "text": "Specialised operational support and international deployment capabilities, tailored to the situation, assignment and local operating environment."
          }
        ]
      },
      "references": {
        "eyebrow": "Experience in practice",
        "title": "Reliability is proven in the field.",
        "text": "Selected project and operational references across television productions, live entertainment, film premieres, international promotional engagements and long-term site security.",
        "items": [
          {
            "tag": "01 / TV & Entertainment",
            "title": "TV productions & live shows",
            "text": "Long-standing support for productions, performers and live formats — from studio environments to major audience events.",
            "chips": "BRAINPOOL, TV total, Schlag den Raab, WOK WM, Schlag den Star, heute show"
          },
          {
            "tag": "02 / Personalities",
            "title": "Artist & close protection",
            "text": "Project-based protection and support for personalities from entertainment, film and music.",
            "chips": "Stefan Raab, Mario Barth, Oliver Pocher, Cindy aus Marzahn, Elyas M’Barek, Carolin Kebekus, Bülent Ceylan, Will Smith, Dwayne Johnson, Jared Leto"
          },
          {
            "tag": "03 / Premieres & Events",
            "title": "Premieres, promotions & major events",
            "text": "Security support for film premieres, press events, promotional tours, after-show parties and international productions.",
            "chips": "Film premieres, Cinema tours, Press conferences, Live tours, TV productions"
          },
          {
            "tag": "04 / Long-term",
            "title": "Long-term site & production security",
            "text": "Ongoing security services for production facilities, event venues and international project environments.",
            "chips": "Cape Cross, Kameha Grand Bonn, PWT projects worldwide, Brainpool, ZDF heute show"
          }
        ],
        "note": "The names and projects listed are based on publicly published company reference information. Their inclusion does not imply a current engagement or endorsement by the individuals or organisations named."
      },
      "contact": {
        "eyebrow": "The next step",
        "title": "Security is built on trust.",
        "text": "Talk to us about your requirements. Your enquiry will be handled discreetly, and next steps will be tailored to your needs.",
        "cta": {
          "label": "Get in touch",
          "href": "#contact"
        },
        "company": "backup concept",
        "address": "Waagenstraße 20\n40229 Düsseldorf · Germany",
        "phone": "+49 (0) 211 171 58 515",
        "phone_href": "",
        "email": "info@backup-concept.de",
        "email_href": ""
      },
      "footer": {
        "text": "© 2026 backup concept. All rights reserved.",
        "links": [
          {
            "label": "Legal notice",
            "href": "#"
          },
          {
            "label": "Privacy policy",
            "href": "#"
          },
          {
            "label": "Back to top",
            "href": "#hero"
          }
        ]
      }
    },
    "de": {
      "meta": {
        "title": "backup concept — Sicherheit · Schutz · Einsatz",
        "description": "Strategische Sicherheitskonzepte und operative Sicherheitslösungen im In- und Ausland. Personenschutz, Objektschutz und Veranstaltungssicherheit seit 2005."
      },
      "ui": {
        "copied": "kopiert",
        "menu": "Menü",
        "language": "Sprache",
        "mode": "Hell / Dunkel umschalten",
        "start": "Start"
      },
      "preview": {
        "eyebrow": "{name} · Länder-Vorschau",
        "risk": "Risikoklasse",
        "trend": "Trend",
        "as_of": "Stand",
        "levels": {
          "very_low": "Sehr niedrig",
          "low": "Niedrig",
          "moderate": "Mittel",
          "high": "Hoch",
          "critical": "Kritisch"
        },
        "trends": {
          "improving": "Verbessert sich",
          "stable": "Stabil",
          "stable_moderate": "Unverändert",
          "stable_high": "Anhaltend hoch",
          "stable_critical": "Anhaltend kritisch",
          "deteriorating": "Verschlechtert sich",
          "rapidly_deteriorating": "Verschlechtert sich stark"
        },
        "insufficient": "Unzureichende Daten",
        "provisional": "Vorläufig",
        "provisional_note": "Entwurfsmodell: Die Ergebnisse sind vorläufig und können sich ändern.",
        "see_more": "Mehr ansehen",
        "login_note": "Anmeldung bei {name} erforderlich",
        "close": "Schließen"
      },
      "brand": {
        "name": "backup concept",
        "tagline": "- operations -",
        "logo": "monogram",
        "logo_src": ""
      },
      "nav": [
        {
          "label": "Leistungen",
          "href": "#services"
        },
        {
          "label": "Anspruch",
          "href": "#approach"
        },
        {
          "label": "Gruppe",
          "href": "#group"
        },
        {
          "label": "Referenzen",
          "href": "#references"
        },
        {
          "label": "What The Hack!",
          "href": "#game"
        },
        {
          "label": "Kontakt",
          "href": "#contact"
        }
      ],
      "nav_cta": {
        "label": "Vertraulich anfragen",
        "href": "#contact"
      },
      "nav_login": {
        "label": "{name}-Login"
      },
      "hero": {
        "status": "Düsseldorf · weltweit im Einsatz seit 2005",
        "eyebrow": "Strategische Sicherheit. Operative Exzellenz.",
        "title": "360° Sicherheit.",
        "title_accent": "Weltweit.",
        "text": "Strategische Konzepte und operative Einsätze aus Düsseldorf – diskret, präzise, international.",
        "cta_primary": {
          "label": "Leistungen ansehen",
          "href": "#services"
        },
        "cta_secondary": {
          "label": "Vertraulich anfragen",
          "href": "#contact"
        }
      },
      "stats": {
        "items": [
          {
            "value": "2005",
            "suffix": "",
            "label": "Gegründet",
            "animate": "no"
          },
          {
            "value": "360",
            "suffix": "°",
            "label": "Sicherheitsperspektive",
            "animate": "yes"
          },
          {
            "value": "2",
            "suffix": "",
            "label": "Bereiche: Beratung & Einsatz",
            "animate": "yes"
          },
          {
            "value": "Global",
            "suffix": "",
            "label": "Einsatzgebiet",
            "animate": "no"
          }
        ]
      },
      "services": {
        "eyebrow": "Was wir leisten",
        "title": "Schutz. In jeder Dimension.",
        "text": "backup concept vereint fundiertes Fachwissen und langjährige Einsatzerfahrung. Unsere Leistungen richten sich nach den konkreten Anforderungen, Risiken und Rahmenbedingungen unserer Kunden.",
        "items": [
          {
            "icon": "person-shield",
            "tag": "01 / Protection",
            "title": "Personenschutz",
            "text": "Individuelle Schutzstrategien für Menschen und persönliche Werte. Physische Sicherheitsmaßnahmen werden mit einem Blick auf digitale Risiken verbunden.",
            "link": "Mehr erfahren",
            "href": "#contact"
          },
          {
            "icon": "building",
            "tag": "02 / Assets",
            "title": "Objektschutz",
            "text": "Sicherheitskonzepte für Gebäude, Anlagen und wertvolle Ressourcen – mit Zugangskontrollen, Überwachung und abgestimmten Maßnahmen.",
            "link": "Mehr erfahren",
            "href": "#contact"
          },
          {
            "icon": "stage",
            "tag": "03 / Events",
            "title": "Veranstaltungssicherheit",
            "text": "Von der Risikoanalyse und Planung bis zur Durchführung: Sicherheitskonzepte für Veranstaltungen und Produktionen.",
            "link": "Mehr erfahren",
            "href": "#contact"
          },
          {
            "icon": "compass",
            "tag": "04 / Consulting",
            "title": "Risikoanalyse & Konzepte",
            "text": "Strukturierte Risiko- und Gefährdungsanalysen, aus denen klare, umsetzbare Sicherheitskonzepte für Unternehmen, Organisationen und Behörden entstehen.",
            "link": "Mehr erfahren",
            "href": "#contact"
          },
          {
            "icon": "alert",
            "tag": "05 / Crisis",
            "title": "Notfall- & Krisenmanagement",
            "text": "Vorbereitung, Pläne und Unterstützung für den Ernstfall – damit Entscheidungen auch unter Zeitdruck mit Ruhe getroffen werden.",
            "link": "Mehr erfahren",
            "href": "#contact"
          },
          {
            "icon": "graduation",
            "tag": "06 / Training",
            "title": "Schulungen & Workshops",
            "text": "Praxisnahe Schulungen und Workshops, die Sicherheitsbewusstsein und souveränes Verhalten in Ihrem Team stärken.",
            "link": "Mehr erfahren",
            "href": "#contact"
          }
        ]
      },
      "approach": {
        "eyebrow": "Unser Anspruch",
        "title": "Die Größe unserer Arbeit liegt in den winzigen Details.",
        "text": "Seit 2005 verbinden wir traditionelle Werte mit den Innovationen der Sicherheitsbranche. Wir unterstützen international agierende Unternehmen dabei, neue Sicherheitsanforderungen zu verstehen, Risiken einzuordnen und passende Maßnahmen umzusetzen.",
        "image": "",
        "badge_value": "2005",
        "badge_label": "Seit",
        "items": [
          {
            "title": "Diskretion",
            "text": "Vertrauen durch verantwortungsvolles Handeln."
          },
          {
            "title": "Präzision",
            "text": "Klare Konzepte und messbare Qualität."
          },
          {
            "title": "Reaktion",
            "text": "Effiziente Lösungen, wenn es darauf ankommt."
          }
        ]
      },
      "process": {
        "eyebrow": "So arbeiten wir",
        "title": "Von der ersten Analyse bis zum sicheren Einsatz.",
        "items": [
          {
            "title": "Analyse",
            "text": "Wir hören zu, bewerten die Lage und erkennen die echten Risiken."
          },
          {
            "title": "Konzept",
            "text": "Ein maßgeschneidertes Sicherheitskonzept mit klaren Rollen und Maßnahmen."
          },
          {
            "title": "Einsatz",
            "text": "Diskrete, präzise Umsetzung durch erfahrene Spezialisten."
          },
          {
            "title": "Nachbereitung",
            "text": "Auswertung und stetige Verbesserung nach jedem Auftrag."
          }
        ]
      },
      "group": {
        "eyebrow": "Struktur & Expertise",
        "title": "Ein Netzwerk. Zwei Perspektiven.",
        "text": "Die Backup Gruppe bündelt Sicherheitsberatung und operative Unterstützung. So entstehen Lösungen, die strategische Planung mit der Realität internationaler Einsätze verbinden.",
        "items": [
          {
            "icon": "briefcase",
            "tag": "A / Consulting",
            "title": "Backup Consulting Group",
            "text": "Beratung für Unternehmen, Organisationen und Behörden: Risikoanalysen, Sicherheitskonzepte, Notfall- und Krisenmanagement sowie Schulungen und Workshops."
          },
          {
            "icon": "globe",
            "tag": "B / Operations",
            "title": "Backup Operations",
            "text": "Spezialisierte operative Unterstützung und internationale Einsatzmöglichkeiten – abgestimmt auf Lage, Auftrag und lokale Rahmenbedingungen."
          }
        ]
      },
      "references": {
        "eyebrow": "Erfahrung in der Praxis",
        "title": "Verlässlichkeit zeigt sich im Einsatz.",
        "text": "Ausgewählte Projekt- und Einsatzreferenzen aus TV-Produktionen, Live-Entertainment, Filmpremieren, internationalen Promotion-Terminen und langfristiger Objektbetreuung.",
        "items": [
          {
            "tag": "01 / TV & Entertainment",
            "title": "TV-Produktionen & Live-Shows",
            "text": "Langjährige Begleitung von Produktionen, Künstlern und Live-Formaten – von Studioumgebungen bis zu großen Publikumsveranstaltungen.",
            "chips": "BRAINPOOL, TV total, Schlag den Raab, WOK WM, Schlag den Star, heute show"
          },
          {
            "tag": "02 / Personalities",
            "title": "Künstler- & Personenschutz",
            "text": "Projektbezogene Schutz- und Betreuungsleistungen für Persönlichkeiten aus Unterhaltung, Film und Musik.",
            "chips": "Stefan Raab, Mario Barth, Oliver Pocher, Cindy aus Marzahn, Elyas M’Barek, Carolin Kebekus, Bülent Ceylan, Will Smith, Dwayne Johnson, Jared Leto"
          },
          {
            "tag": "03 / Premieres & Events",
            "title": "Premieren, Promotion & Großevents",
            "text": "Sicherheitsbegleitung und Veranstaltungsbetreuung bei Filmpremieren, Presseformaten, Promotion-Touren, Aftershow-Partys und internationalen Produktionen.",
            "chips": "Filmpremieren, Kinotouren, Pressekonferenzen, Live-Tourneen, TV-Produktionen"
          },
          {
            "tag": "04 / Long-term",
            "title": "Langfristige Objekt- & Produktionssicherheit",
            "text": "Kontinuierliche Sicherheitsleistungen für Produktionsstandorte, Veranstaltungsorte und internationale Projektumgebungen.",
            "chips": "Cape Cross, Kameha Grand Bonn, PWT Projekte weltweit, Brainpool, ZDF heute show"
          }
        ],
        "note": "Die genannten Namen und Projekte beziehen sich auf veröffentlichte Referenzangaben des Unternehmens. Die Nennung stellt keine Aussage über eine aktuelle Zusammenarbeit oder eine Empfehlung durch die genannten Personen bzw. Organisationen dar."
      },
      "contact": {
        "eyebrow": "Der nächste Schritt",
        "title": "Sicherheit ist Vertrauenssache.",
        "text": "Sprechen Sie mit uns über Ihre Anforderungen. Wir behandeln Ihre Anfrage diskret und stimmen die nächsten Schritte individuell mit Ihnen ab.",
        "cta": {
          "label": "Kontakt aufnehmen",
          "href": "#contact"
        },
        "company": "backup concept",
        "address": "Waagenstraße 20\n40229 Düsseldorf · Deutschland",
        "phone": "+49 (0) 211 171 58 515",
        "phone_href": "",
        "email": "info@backup-concept.de",
        "email_href": ""
      },
      "footer": {
        "text": "© 2026 backup concept. Alle Rechte vorbehalten.",
        "links": [
          {
            "label": "Impressum",
            "href": "#"
          },
          {
            "label": "Datenschutz",
            "href": "#"
          },
          {
            "label": "Nach oben",
            "href": "#hero"
          }
        ]
      }
    },
    "tr": {
      "meta": {
        "title": "backup concept — Güvenlik · Koruma · Operasyon",
        "description": "Yurt içinde ve yurt dışında stratejik güvenlik konseptleri ve operasyonel güvenlik çözümleri. 2005'ten bu yana yakın koruma, tesis güvenliği ve etkinlik güvenliği."
      },
      "ui": {
        "copied": "kopyalandı",
        "menu": "Menü",
        "language": "Dil",
        "mode": "Açık / koyu mod",
        "start": "Start"
      },
      "brand": {
        "name": "backup concept",
        "tagline": "- operations -",
        "logo": "monogram",
        "logo_src": ""
      },
      "nav": [
        {
          "label": "Hizmetler",
          "href": "#services"
        },
        {
          "label": "Yaklaşım",
          "href": "#approach"
        },
        {
          "label": "Grup",
          "href": "#group"
        },
        {
          "label": "Referanslar",
          "href": "#references"
        },
        {
          "label": "What The Hack!",
          "href": "#game"
        },
        {
          "label": "İletişim",
          "href": "#contact"
        }
      ],
      "nav_cta": {
        "label": "Gizli talep",
        "href": "#contact"
      },
      "nav_login": {
        "label": "{name} girişi"
      },
      "hero": {
        "status": "Düsseldorf · 2005'ten beri dünya genelinde görevde",
        "eyebrow": "Stratejik güvenlik. Operasyonel mükemmellik.",
        "title": "Güvenlik",
        "title_accent": "öngörüyle başlar.",
        "text": "Stratejik güvenlik konseptleri geliştiriyor ve operasyonel önlemleri uyguluyoruz – gizlilik içinde, titizlikle ve uluslararası ölçekte.",
        "cta_primary": {
          "label": "Hizmetleri keşfedin",
          "href": "#services"
        },
        "cta_secondary": {
          "label": "Gizli talep",
          "href": "#contact"
        }
      },
      "stats": {
        "items": [
          {
            "value": "2005",
            "suffix": "",
            "label": "Kuruluş",
            "animate": "no"
          },
          {
            "value": "360",
            "suffix": "°",
            "label": "Güvenlik perspektifi",
            "animate": "yes"
          },
          {
            "value": "2",
            "suffix": "",
            "label": "Alan: danışmanlık ve operasyon",
            "animate": "yes"
          },
          {
            "value": "Global",
            "suffix": "",
            "label": "Faaliyet alanı",
            "animate": "no"
          }
        ]
      },
      "services": {
        "eyebrow": "Neler yapıyoruz",
        "title": "Koruma. Her boyutta.",
        "text": "backup concept, derin uzmanlığı uzun yıllara dayanan saha deneyimiyle birleştirir. Hizmetlerimiz, müşterilerimizin somut gereksinimlerine, risklerine ve koşullarına göre şekillenir.",
        "items": [
          {
            "icon": "person-shield",
            "tag": "01 / Protection",
            "title": "Yakın koruma",
            "text": "İnsanlar ve kişisel değerler için bireysel koruma stratejileri. Fiziksel güvenlik önlemleri, dijital risklere yönelik bir bakış açısıyla birleştirilir.",
            "link": "Daha fazla bilgi",
            "href": "#contact"
          },
          {
            "icon": "building",
            "tag": "02 / Assets",
            "title": "Tesis güvenliği",
            "text": "Binalar, tesisler ve değerli kaynaklar için güvenlik konseptleri – erişim kontrolü, izleme ve uyumlu önlemlerle.",
            "link": "Daha fazla bilgi",
            "href": "#contact"
          },
          {
            "icon": "stage",
            "tag": "03 / Events",
            "title": "Etkinlik güvenliği",
            "text": "Risk analizi ve planlamadan uygulamaya kadar: etkinlikler ve prodüksiyonlar için güvenlik konseptleri.",
            "link": "Daha fazla bilgi",
            "href": "#contact"
          },
          {
            "icon": "compass",
            "tag": "04 / Consulting",
            "title": "Risk analizi ve konseptler",
            "text": "Şirketler, kuruluşlar ve kamu kurumları için net ve uygulanabilir güvenlik konseptlerine dönüşen yapılandırılmış risk ve tehdit analizleri.",
            "link": "Daha fazla bilgi",
            "href": "#contact"
          },
          {
            "icon": "alert",
            "tag": "05 / Crisis",
            "title": "Acil durum ve kriz yönetimi",
            "text": "Olağanüstü durumlar için hazırlık, planlar ve destek – böylece zaman baskısı altında da kararlar sakin bir şekilde alınır.",
            "link": "Daha fazla bilgi",
            "href": "#contact"
          },
          {
            "icon": "graduation",
            "tag": "06 / Training",
            "title": "Eğitimler ve atölyeler",
            "text": "Ekibinizde güvenlik bilincini ve kendinden emin davranışı güçlendiren uygulamaya yönelik eğitimler ve atölyeler.",
            "link": "Daha fazla bilgi",
            "href": "#contact"
          }
        ]
      },
      "approach": {
        "eyebrow": "Yaklaşımımız",
        "title": "İşimizin büyüklüğü en küçük ayrıntılarda gizlidir.",
        "text": "2005'ten bu yana geleneksel değerleri güvenlik sektörünün yenilikleriyle birleştiriyoruz. Uluslararası faaliyet gösteren şirketlerin yeni güvenlik gereksinimlerini anlamalarına, riskleri değerlendirmelerine ve uygun önlemleri hayata geçirmelerine destek oluyoruz.",
        "image": "",
        "badge_value": "2005",
        "badge_label": "Kuruluş",
        "items": [
          {
            "title": "Gizlilik",
            "text": "Sorumlu davranışla kazanılan güven."
          },
          {
            "title": "Titizlik",
            "text": "Net konseptler ve ölçülebilir kalite."
          },
          {
            "title": "Müdahale",
            "text": "Gerektiği anda etkili çözümler."
          }
        ]
      },
      "process": {
        "eyebrow": "Nasıl çalışıyoruz",
        "title": "İlk analizden güvenli uygulamaya.",
        "items": [
          {
            "title": "Analiz",
            "text": "Dinliyor, durumu değerlendiriyor ve gerçek riskleri belirliyoruz."
          },
          {
            "title": "Konsept",
            "text": "Net roller ve önlemler içeren, size özel bir güvenlik konsepti."
          },
          {
            "title": "Uygulama",
            "text": "Deneyimli uzmanlar tarafından gizli ve titiz uygulama."
          },
          {
            "title": "Değerlendirme",
            "text": "Her görevin ardından analiz ve sürekli iyileştirme."
          }
        ]
      },
      "group": {
        "eyebrow": "Yapı ve uzmanlık",
        "title": "Tek ağ. İki perspektif.",
        "text": "Backup Grubu, güvenlik danışmanlığını ve operasyonel desteği bir araya getirir. Böylece stratejik planlamayı uluslararası operasyonların gerçekliğiyle buluşturan çözümler ortaya çıkar.",
        "items": [
          {
            "icon": "briefcase",
            "tag": "A / Consulting",
            "title": "Backup Consulting Group",
            "text": "Şirketler, kuruluşlar ve kamu kurumları için danışmanlık: risk analizleri, güvenlik konseptleri, acil durum ve kriz yönetimi ile eğitimler ve atölyeler."
          },
          {
            "icon": "globe",
            "tag": "B / Operations",
            "title": "Backup Operations",
            "text": "Duruma, göreve ve yerel koşullara göre uyarlanmış uzman operasyonel destek ve uluslararası görev olanakları."
          }
        ]
      },
      "references": {
        "eyebrow": "Sahada deneyim",
        "title": "Güvenilirlik sahada kendini gösterir.",
        "text": "TV prodüksiyonları, canlı eğlence, film galaları, uluslararası tanıtım etkinlikleri ve uzun vadeli tesis güvenliğinden seçilmiş proje ve görev referansları.",
        "items": [
          {
            "tag": "01 / TV & Entertainment",
            "title": "TV prodüksiyonları ve canlı şovlar",
            "text": "Prodüksiyonlara, sanatçılara ve canlı formatlara uzun yıllardır eşlik – stüdyo ortamlarından büyük seyircili etkinliklere kadar.",
            "chips": "BRAINPOOL, TV total, Schlag den Raab, WOK WM, Schlag den Star, heute show"
          },
          {
            "tag": "02 / Personalities",
            "title": "Sanatçı ve yakın koruma",
            "text": "Eğlence, film ve müzik dünyasından tanınmış kişiler için projeye özel koruma ve refakat hizmetleri.",
            "chips": "Stefan Raab, Mario Barth, Oliver Pocher, Cindy aus Marzahn, Elyas M’Barek, Carolin Kebekus, Bülent Ceylan, Will Smith, Dwayne Johnson, Jared Leto"
          },
          {
            "tag": "03 / Premieres & Events",
            "title": "Galalar, tanıtım ve büyük etkinlikler",
            "text": "Film galaları, basın etkinlikleri, tanıtım turları, after-party'ler ve uluslararası prodüksiyonlarda güvenlik refakati ve etkinlik desteği.",
            "chips": "Film galaları, Sinema turları, Basın toplantıları, Canlı turneler, TV prodüksiyonları"
          },
          {
            "tag": "04 / Long-term",
            "title": "Uzun vadeli tesis ve prodüksiyon güvenliği",
            "text": "Prodüksiyon alanları, etkinlik mekânları ve uluslararası proje ortamları için kesintisiz güvenlik hizmetleri.",
            "chips": "Cape Cross, Kameha Grand Bonn, PWT dünya genelinde projeler, Brainpool, ZDF heute show"
          }
        ],
        "note": "Belirtilen isimler ve projeler, şirketin kamuya açık referans bilgilerine dayanmaktadır. Bu isimlerin anılması, güncel bir iş birliğine ya da adı geçen kişi veya kuruluşların bir tavsiyesine işaret etmez."
      },
      "contact": {
        "eyebrow": "Bir sonraki adım",
        "title": "Güvenlik bir güven meselesidir.",
        "text": "İhtiyaçlarınızı bizimle konuşun. Talebinizi gizlilik içinde ele alıyor ve sonraki adımları sizinle birlikte belirliyoruz.",
        "cta": {
          "label": "İletişime geçin",
          "href": "#contact"
        },
        "company": "backup concept",
        "address": "Waagenstraße 20\n40229 Düsseldorf · Almanya",
        "phone": "+49 (0) 211 171 58 515",
        "phone_href": "",
        "email": "info@backup-concept.de",
        "email_href": ""
      },
      "footer": {
        "text": "© 2026 backup concept. Tüm hakları saklıdır.",
        "links": [
          {
            "label": "Künye",
            "href": "#"
          },
          {
            "label": "Gizlilik politikası",
            "href": "#"
          },
          {
            "label": "Başa dön",
            "href": "#hero"
          }
        ]
      }
    }
  },
  "sections": [
    {
      "id": "hero",
      "visible": true
    },
    {
      "id": "stats",
      "visible": true
    },
    {
      "id": "services",
      "visible": true
    },
    {
      "id": "approach",
      "visible": true
    },
    {
      "id": "process",
      "visible": false
    },
    {
      "id": "group",
      "visible": true
    },
    {
      "id": "references",
      "visible": true
    },
    {
      "id": "game",
      "visible": true
    },
    {
      "id": "contact",
      "visible": true
    }
  ],
  "layout": {
    "mode": "dial",
    "clocks_on": false,
    "clocks": [
      {
        "name": "Düsseldorf",
        "tz": "Europe/Berlin",
        "iso": "DEU"
      },
      {
        "name": "London",
        "tz": "Europe/London",
        "iso": "GBR"
      },
      {
        "name": "New York",
        "tz": "America/New_York",
        "iso": "USA"
      },
      {
        "name": "Dubai",
        "tz": "Asia/Dubai",
        "iso": "ARE"
      },
      {
        "name": "Singapore",
        "tz": "Asia/Singapore",
        "iso": "SGP"
      }
    ]
  }
});
