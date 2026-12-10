(function () {

  DEFAULT_CONFIG.layout = {
    mode: 'dial',             // see views.js for all layouts
    positions: {},            // per layout: { mirror, flip, inner } (configurator: Layout)
    clocks_on: false,         // city clocks under the map (configurator: Layout)
    clocks: [
      { name: 'Düsseldorf', tz: 'Europe/Berlin', iso: 'DEU' },
      { name: 'London', tz: 'Europe/London', iso: 'GBR' },
      { name: 'New York', tz: 'America/New_York', iso: 'USA' },
      { name: 'Dubai', tz: 'Asia/Dubai', iso: 'ARE' },
      { name: 'Singapore', tz: 'Asia/Singapore', iso: 'SGP' }
    ]
  };

  DEFAULT_CONFIG.map.scenes = {
    sweep: true,              // radar beam from the hub to the bearing of the view
    react: true,              // one reaction per view (routes, rings, alerts, zoom ...)
    strength: 1,              // how visible both are (0.2 faint ... 1.6 strong)
    zoom: 2,                  // zoom onto the hub on the contact view
    focus: 'London, New York, Los Angeles'   // cities SYSTEM 360° turns to (names as in the route list)
  };

  var t = DEFAULT_CONFIG.theme;
  t.custom_fonts = [];        // { name, src }: src = data: URL (upload), file in assets/, or empty = installed font
  t.font_brand = 'Same as text';
  t.text_scale = 1;
  t.heading_scale = 1;
  t.heading_weight = 500;
  t.heading_tracking = -0.02;

  var GAME = {
    de: {
      eyebrow: 'Partnerprojekt',
      title: 'What The Hack!',
      text: 'Security Awareness als Teamspiel. Fangen Sie den Hacker: hier in vier Fragen, oder in der vollständigen Demo unseres Partners SBG Gaming.',
      team: 'Ihr Team', hacker: 'Hacker', next: 'Weiter', again: 'Noch einmal',
      won: 'Hacker gefasst. Gut entschieden.',
      lost: 'Der Hacker ist entkommen. Die nächste Runde wird besser.',
      questions: [
        { q: 'Die Chefin bittet per E-Mail dringend um Gutscheinkarten. Was tun Sie?', a: 'Sofort besorgen', b: 'Über einen bekannten Weg nachfragen', right: 'b', why: 'Zeitdruck und ungewöhnliche Wünsche sind typische Zeichen für Betrug.' },
        { q: 'Auf dem Parkplatz liegt ein USB-Stick. Was tun Sie?', a: 'Bei der IT abgeben', b: 'Anschließen und nachsehen', right: 'a', why: 'Ein fremder Stick kann schon beim Einstecken Schadsoftware starten.' },
        { q: 'Jemand ohne Ausweis bittet Sie, die Tür aufzuhalten.', a: 'Aufhalten, die Hände sind voll', b: 'Zum Empfang begleiten', right: 'b', why: 'Zutritt ohne Ausweis ist einer der einfachsten Wege ins Gebäude.' },
        { q: 'Der „IT-Support“ ruft an und fragt nach Ihrem Passwort.', a: 'Auflegen und die IT selbst anrufen', b: 'Nennen, es ist ja die IT', right: 'a', why: 'Echter Support fragt nie nach Ihrem Passwort.' }
      ],
      href: 'https://sbg-gaming.com/demo',
      cta: 'Volle Demo starten',
      qr_title: 'Auf dem Handy spielen',
      qr_text: 'Code scannen: Die Demo startet ohne Anmeldung im Browser.'
    },
    en: {
      eyebrow: 'Partner project',
      title: 'What The Hack!',
      text: 'Security awareness as a team game. Catch the hacker: here in four questions, or in the full demo by our partner SBG Gaming.',
      team: 'Your team', hacker: 'Hacker', next: 'Next', again: 'Play again',
      won: 'Hacker caught. Well decided.',
      lost: 'The hacker got away. The next round will be better.',
      questions: [
        { q: 'Your boss emails an urgent request for gift cards. What do you do?', a: 'Buy them right away', b: 'Check back through a known channel', right: 'b', why: 'Time pressure and unusual requests are typical signs of fraud.' },
        { q: 'You find a USB stick in the car park. What do you do?', a: 'Hand it to IT', b: 'Plug it in and look', right: 'a', why: 'An unknown stick can start malware the moment you plug it in.' },
        { q: 'Someone without a badge asks you to hold the door.', a: 'Hold it, their hands are full', b: 'Walk them to reception', right: 'b', why: 'Following someone in without a badge is one of the easiest ways into a building.' },
        { q: '"IT support" calls and asks for your password.', a: 'Hang up and call IT yourself', b: 'Say it, it is IT after all', right: 'a', why: 'Real support never asks for your password.' }
      ],
      href: 'https://sbg-gaming.com/en/demo',
      cta: 'Start the full demo',
      qr_title: 'Play on your phone',
      qr_text: 'Scan the code: the demo starts in the browser, no sign-up.'
    }
  };

  Object.keys(DEFAULT_CONFIG.content).forEach(function (lang) {
    var c = DEFAULT_CONFIG.content[lang];
    c.game = JSON.parse(JSON.stringify(GAME[lang] || GAME.en));
  });

  var s = DEFAULT_CONFIG.sections;
  var at = s.map(function (x) { return x.id; }).indexOf('contact');
  s.splice(at < 0 ? s.length : at, 0, { id: 'game', visible: true });
})();
