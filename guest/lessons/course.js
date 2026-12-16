/* GUEST CLASS — a one-day class for guest students (page: guest.html, made from index.html by tools/build-sw.js).
   Guests see ONE lesson: DEC10 Week 7 Thursday, 4A Listening to speak + 5A Mediation (taught on Zoom).
   HOW IT STAYS APART FROM DEC10
   - classId: the guests' own class. A guest who creates an account on guest.html belongs to this class, so the class
     list, chats, study groups, announcements, class board, answers switch, timer and "who is online" show only the
     guests (and the teachers). DEC10 students never appear here, and guests never appear in DEC10.
   - The lesson has its own id ('d10g7d4', set in guest/lessons/today.js), so the class wall, Write together documents,
     live tables, saved work and progress start empty and never mix with the DEC10 class's d10w7d4.
   - guest: true hides everything else (course map, week strip, other weeks, Language Lab, downloads, PebblePad, Copy
     Detector, name wheel). Opening the address of another lesson brings the guest back to today's lesson.
   NEXT TIME (another group of guests): change classId (2–12 lowercase letters/numbers, e.g. 'dec10guest2') and the
   lesson id in today.js ('d10g7d4' → e.g. 'd10g2w7d4'), raise the version and run node tools/build-sw.js. The new
   group then starts with an empty class: no names, chats or wall posts from earlier guests.
   Never change classId or the lesson id while a guest class is running: guests would lose their class and their work. */
window.DEC15_COURSE = {
  id: 'dec10',             // same app features and looks as DEC10 (word meanings, readings, design)
  classId: 'dec10guest',   // the guests' own class (see above) — js/config.js DEC15_CLASS.id
  guest: {
    title: 'Guest class',
    home: 'd10g7d4',       // every address leads here
    others: 'dec10.html'   // where a regular DEC10 student who opens this page is sent
  },
  root: 'dec10/',
  code: 'DEC10',
  title: 'DEC10 · Guest class',
  topic: 'Academic English',
  intro: '',
  heroImage: 'dec10/assets/week7/hero-d10w7d4.svg',
  heroAlt: 'Illustration: a TV shows a news report about greenwashing. Three source cards are joined into one synthesis card.',
  sideCard: { name: 'Guest class', note: 'Today · Listening + Mediation' },
  sideColours: [['light', 'Light', '#ffffff'], ['charcoal', 'Charcoal', '#424242'], ['black', 'Black', '#000000'], ['navy', 'Navy', '#1a355e'], ['eucalypt', 'Eucalypt', '#4f7d74']],
  defaultLesson: 'd10g7d4',
  scripts: [],
  map: [{ n: 7, label: 'Fashion', sub: 'Guest class' }],
  weeks: [
    {
      n: 7, theme: 'Sustainable fashion',
      summary: 'Spot greenwashing in a news report, then synthesise three sources in a discussion.',
      image: 'dec10/assets/week7/hero-d10w7d4.svg',
      imageAlt: 'Illustration: a TV shows a news report about greenwashing. Three source cards are joined into one synthesis card.',
      days: [
        { id: 'd10g7d4', day: 4, status: 'ready', title: 'Greenwashing: listen and combine', art: 'listening',
          parts: ['4A Listening to speak', '5A Mediation'],
          stages: ['listening', 'mediation'], tones: ['teal', 'green'],
          scripts: ['dec10/lessons/week7/sources.js', 'dec10/lessons/week7/d10w7d4.js', 'guest/lessons/today.js'] }
      ]
    }
  ]
};
