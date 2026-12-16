/* DEC10 · Week 7 · Day 4 (Thursday) — Greenwashing: listen, combine, stay flexible.
   Built from the Week 7 Teacher's Book, ordered by the revised weekly map (each Day page holds what is TAUGHT that weekday).
   Taught on THURSDAY: W7 D2. 4A Listening to speak (120 min) · W7 D2. 5A Mediation (90 min) · W7 D2. 6A STAR moment (30 min).
   Texts: ABC News (2023) transcript "abcgreen" (Text B), Giraldi et al. (2024) "giraldi" (Text A), Adamkiewicz et al. (2022) "adamk" (Text C)
   in sources.js — never changed here. The TB "after class" Yoodli sign-up (5A) was moved to Monday, because Tuesday's 10A uses it.
   Answers the Teacher's Book does not give are marked "Suggested".
   4A and 5A are taught ONLINE on Zoom: each activity opens with a `zoom` banner (v9.16), and the teacher notes hold the Zoom polls. Activity ids are the keys of saved work — never rename them. */
(function () {
  const A = 'dec10/assets/week7/';
  const BOTH = ['Text A', 'Text B', 'Text C', 'Texts A & B', 'Texts A & C', 'Texts B & C', 'Texts A, B & C'];

  window.DEC15_LESSON = {
    id: 'd10w7d4',
    week: 7,
    day: 4,
    title: 'Greenwashing: listen, combine, stay flexible',
    duration: 'About 4 hours',
    question: 'Who should stop greenwashing — consumers, companies or governments?',
    questionKind: 'Focus question',
    questionLabel: 'This week’s topic · sustainable fashion',
    journey: 'Discuss the EU’s actions for textiles, then watch an ABC News report on how to spot greenwashing and take notes under five headings. Learn language to build an argument and persuade, and show flexibility when you look at a diagram of design for circularity. After the break, combine ideas from three sources — Giraldi et al., the ABC video and a new text on greenwashing — and use them in a short discussion. Finish with a STAR moment.',
    image: A + 'hero-d10w7d4.svg',
    imageAlt: 'Illustration: a TV shows a news report about greenwashing. A clothing label is being painted green. Three source cards — Text A, Text B and Text C — are joined by arrows into one synthesis card.',
    finish: { title: 'Friday', text: 'Interactive Presentation Assessment · day 2' },
    goalShort: 'the Interactive Discussion (Week 10) and your integrated writing',
    sections: [
      /* ═══════════════════════════════ 4A LISTENING TO SPEAK ═══════════════════════════════
         Taught ONLINE (Zoom): every activity opens with a zoom banner (where the work happens + exactly what to do). */
      {
        id: 'listening',
        number: '01',
        code: '4A',
        minutes: 120,
        tone: 'teal',
        art: A + 's-d4-listening.svg',
        title: 'Listening to speak',
        subtitle: 'How to spot “greenwashing” terms (ABC News, 2023)',
        outcome: 'You take detailed notes from spoken sources to answer comprehension questions, identify and use language to build an argument and persuade, and show flexibility in revising your views after consideration of other viewpoints in discussions.',
        activities: [
          /* ───────── a1 · Warmer (15) ───────── */
          {
            id: 'a1',
            short: 'EU actions',
            minutes: 15,
            grouping: 'Pairs → Class',
            art: A + 'v-d10w7d4-a1.svg',
            title: 'Warmer',
            goal: 'Discuss two or three of the EU Textile Strategy’s actions.',
            blocks: [
              {
                type: 'toggle',
                ref: true,
                title: 'How we work on Zoom today (read this first)',
                blocks: [
                  { type: 'figure', src: A + 'f-zoom-howto.svg', size: 'wide', alt: 'How we work on Zoom today: 1 keep the lesson open next to Zoom; 2 camera on, microphone off, unmute to speak; 3 chat waterfall: type your answer, wait, and press Enter when the teacher says 3, 2, 1; 4 in a breakout room, open Write together and choose your room number; 5 stuck? raise your hand in Zoom or in the lesson.', caption: 'Five habits for today’s online lesson.' }
                ]
              },
              { type: 'zoom', mode: 'breakout', minutes: 6, who: 'Pairs', text: 'In your breakout room, share your ideas about <b>2 or 3</b> of the action points. Tap the pictures to read each action in full.', steps: ['Choose your action points together.', 'Discuss them with the three questions.', 'Choose <b>one</b> idea to share with the class.'], icq: ['How many action points do you discuss?', '2 or 3 — not all six.'] },
              { type: 'do', n: 1, who: 'pair', text: 'On Monday we looked at the EU’s Textile Strategy. See the points listed below. In pairs, share your ideas about <b>2 or 3</b> of the action points.' },
              {
                type: 'hotspot',
                src: A + 'f-eu-actions.svg',
                size: 'wide',
                title: 'EU Textile Strategy – actions',
                hint: 'Tap a number to read the full action point.',
                alt: 'EU Textile Strategy: six actions in six tiles — design for a longer life, clear information and a Digital Product Passport, stop overproduction, microplastics, tackle greenwashing, circular business models.',
                spots: [
                  { x: 7, y: 32, label: '1', color: '#e9a23b', title: 'Action 1', text: 'Set design requirements for textiles to make them last longer, easier to repair and recycle, as well as requirements on minimum recycled content' },
                  { x: 38, y: 32, label: '2', color: '#14293a', title: 'Action 2', text: 'Introduce clearer information and a Digital Product Passport' },
                  { x: 69, y: 32, label: '3', color: '#c4562f', title: 'Action 3', text: 'Reverse overproduction and overconsumption, and discourage the destruction of unsold or returned textiles' },
                  { x: 7, y: 67, label: '4', color: '#3a8fc6', title: 'Action 4', text: 'Address the unintentional release of microplastics from synthetic textiles' },
                  { x: 38, y: 67, label: '5', color: '#4c9a4a', title: 'Action 5', text: 'Tackle greenwashing to empower consumers and raise awareness about sustainable fashion' },
                  { x: 69, y: 67, label: '6', color: '#7a4a8c', title: 'Action 6', text: 'Incentivise circular business models, including reuse and repair sectors' }
                ]
              },
              {
                type: 'toggle',
                ref: true,
                title: 'The six action points as a list',
                blocks: [{
                  type: 'cards',
                  numbered: true,
                  items: [
                    { text: 'Set design requirements for textiles to make them last longer, easier to repair and recycle, as well as requirements on minimum recycled content' },
                    { text: 'Introduce clearer information and a Digital Product Passport' },
                    { text: 'Reverse overproduction and overconsumption, and discourage the destruction of unsold or returned textiles' },
                    { text: 'Address the unintentional release of microplastics from synthetic textiles' },
                    { text: 'Tackle greenwashing to empower consumers and raise awareness about sustainable fashion' },
                    { text: 'Incentivise circular business models, including reuse and repair sectors' }
                  ]
                }]
              },
              { type: 'choose', id: 'a1-pick', title: 'Our action point', options: ['1 Design requirements', '2 Digital Product Passport', '3 Overproduction', '4 Microplastics', '5 Greenwashing', '6 Circular business models'] },
              {
                type: 'talk',
                title: 'Questions to guide your discussion',
                prompts: [
                  'How do you think these actions could be implemented?',
                  'Have you heard or read about any examples of these in practice (anywhere in the world)?',
                  'What are the potential barriers which might stand in the way of their success?'
                ]
              },
              {
                type: 'language',
                title: 'Useful language',
                groups: [
                  { label: 'Implementing', phrases: ['This could be implemented by …', 'Governments could require brands to …'] },
                  { label: 'Examples', phrases: ['I’ve read that in …, …', 'A good example of this is …'] },
                  { label: 'Barriers', phrases: ['One potential barrier is …', 'This might be difficult because …'] }
                ]
              },
              { type: 'zoom', mode: 'chat', minutes: 3, who: 'Everyone', text: 'Back in the main room: share your ideas with the class in a <b>chat waterfall</b>.', steps: ['Type: <b>action number + one barrier</b> (e.g. “3 – brands want to protect exclusivity”).', 'Do <b>not</b> press Enter yet.', 'When the teacher says “3, 2, 1 — send!”, everyone sends together.'] },
              { type: 'do', n: 2, who: 'class', text: 'Share your ideas with the rest of the class.' },
              { type: 'teacher', text: 'If students are struggling to think of examples, share the examples of <b>Burberry and Gucci</b> being caught and fined for burning unsold stock. They did this to ensure ‘exclusivity’ and ‘quality’ of their brand name (action 3).' },
              { type: 'teacher', text: '<b>Zoom set-up (before class):</b> open the lesson with “Come to this page”; turn on the answers switch only when you check. Prepare <b>three Zoom polls</b> to launch later: <br>① a3 · “What is the focus of 0:00–0:52?” — A How to recycle clothes · B Different types of consumers · C New Australian laws. <br>② a5 · “Q6: Andrew expresses …” — A cautious optimism · B concerns about costs · C frustration and disbelief · D lack of hope. <br>③ a8 · “Consumers have the most power to make fashion sustainable” — Strongly disagree · Disagree · Agree · Strongly agree (run it before and after the discussion). <br>Breakouts: pairs for a1/a5, groups of 3–4 for a7/a8; tell each room its number so they choose it in “Write together”.' }
            ]
          },
          /* ───────── a2 · Vocabulary (10) ───────── */
          {
            id: 'a2',
            short: 'Key words',
            minutes: 10,
            grouping: 'Pair',
            art: A + 'v-d10w7d4-a2.svg',
            title: 'Vocabulary',
            goal: 'Check eight words and names from the video before you listen.',
            blocks: [
              { type: 'zoom', mode: 'solo', minutes: 6, who: 'On your own, then the class', text: 'Read the short paragraph and guess the bold words. Then turn the cards and place your bets.', icq: ['Do you check the cards before or after you guess?', 'After — guess first.'] },
              { type: 'do', n: 1, who: 'pair', text: 'You will watch a short video called <b>“How to spot ‘greenwashing’ terms in fashion, food and cosmetics”</b> — a news segment on ABC News. Before you listen, check the meaning of these words and phrases. Guess, then turn the cards.' },
              {
                type: 'text',
                title: 'In context',
                text: 'In Australia, the <b>ACCC</b> checks that businesses tell the truth. A <b>garment</b> may have a label that says “eco-friendly”, but this is a <b>vague</b> term, so trust in green claims is <b>compromised</b>. Some people say green marketing is <b>the Wild West</b>. A label is safer with <b>third party certification</b>. Some ethical brands even <b>went under</b> because cheaper brands made similar claims. (<b>MyGov</b> is the Australian Government’s website for services.)'
              },
              {
                type: 'flip',
                title: 'Before you listen',
                hint: 'Guess first. Then tap to check.',
                items: [
                  { front: 'garment', back: 'a piece of clothing. “Each <b>garment</b> has a label.”' },
                  { front: 'ACCC', back: 'the <b>Australian Competition and Consumer Commission</b>: the government agency that protects consumers and checks that businesses follow the law.' },
                  { front: 'compromised (adj)', back: 'made weaker or less trustworthy. “Trust in green claims is <b>compromised</b>.”' },
                  { front: 'the Wild West', back: 'a situation with no rules or control, where people can do what they like.' },
                  { front: 'vague (adj) (in ‘vague terms’)', back: 'not clear or exact. “Eco-friendly” is a <b>vague</b> term.' },
                  { front: 'go under (‘went under’)', back: 'to fail; for a business, to close because it has no money.' },
                  { front: 'MyGov', back: 'the Australian Government website where people access government services online.' },
                  { front: 'third party certification', back: 'when an <b>independent</b> organisation (not the company itself) checks a claim and gives a certificate or label.' }
                ]
              },
              {
                type: 'bet',
                id: 'a2-bet',
                title: 'Quick check · bet your coins',
                coins: 10,
                items: [
                  { q: 'A label says “eco-friendly” but gives no facts. The term is …', options: ['vague', 'compromised', 'certified'], answer: 'vague', why: 'Vague = not clear or exact.' },
                  { q: 'An independent organisation checks a brand’s claim. This is …', options: ['the Wild West', 'third party certification', 'a garment'], answer: 'third party certification', why: 'Third party = not the company itself.' },
                  { q: 'A market with no rules or control is …', options: ['the Wild West', 'MyGov', 'the ACCC'], answer: 'the Wild West', why: 'No rules — people do what they like.' },
                  { q: 'An ethical brand <i>went under</i>. It …', options: ['grew quickly', 'failed and closed', 'moved overseas'], answer: 'failed and closed', why: 'Go under = fail, close because there is no money.' }
                ]
              }
            ]
          },
          /* ───────── a3 · Listening for gist (5) ───────── */
          {
            id: 'a3',
            short: 'Gist 0:00–0:52',
            minutes: 5,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-a3.svg',
            title: 'Listening for gist',
            goal: 'Listen to the first 52 seconds and find the focus.',
            blocks: [
              { type: 'zoom', mode: 'share', minutes: 5, who: 'Cameras on · listen only', text: 'Your teacher shares the video <b>with sound</b>. Do not play it on your own device at the same time — just listen.', steps: ['Predict (10 seconds).', 'Listen to <b>0:00–0:52</b> only.', 'Answer the Zoom poll, then write the focus.'] },
              { type: 'choose', id: 'a3-predict', title: 'Predict: the first 52 seconds are probably about …', options: ['how clothes are recycled', 'different types of consumers', 'new laws in Australia'] },
              { type: 'do', n: 1, who: 'alone', text: 'Listen to this section only (<b>0 – 0:52</b>). What is the focus of this part?' },
              { type: 'listening', source: 'ABC News (2023)', title: 'How to spot “greenwashing” terms in fashion, food and cosmetics', videoId: 'H5ZLVjSpMpU', audio: '', start: 0, clip: 'play 0:00–0:52 · speed 0.95', transcripts: [['abcgreen', 'Transcript']] },
              { type: 'fields', id: 'a3-f', fields: [{ id: 'a3-gist', label: 'The focus of this part is …', rows: 2 }] },
              { type: 'teacher', text: '<b>Important:</b> play the video at custom speed <b>0.95</b>. You might adjust the speed to 0.85/0.9/0.95 depending on your class. On Zoom, tick <b>“Share sound”</b> (and “Optimise for video clip”) when you share the screen. Launch poll ① after the clip.' }
            ],
            answers: { title: 'Sample answer (Teacher’s Book)', items: [['Focus', 'Different types of consumers. Those who are willing to pay more for sustainably produced products and those for whom the lower price point is the main consideration.']] }
          },
          /* ───────── a4 · Listening for detail (10) ───────── */
          {
            id: 'a4',
            short: 'Detail notes',
            minutes: 10,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-a4.svg',
            title: 'Listening for detail / note taking',
            goal: 'Watch the whole video and take notes under five headings.',
            blocks: [
              { type: 'zoom', mode: 'share', minutes: 10, who: 'Cameras on · mics off', text: 'Your teacher shares the <b>complete</b> video and pauses it two times. Keep this page next to Zoom and type your notes in the grid.' },
              { type: 'figure', src: A + 'f-video-map.svg', size: 'wide', alt: 'A map of the video. 0:00 to 0:52: gist, listen only. Then the whole video, with pauses at 2:22 and 5:06 to organise your notes. The five note-taking headings: types of consumers; greenwashing in the fashion industry; regulatory responses; consumer related roles and actions; the value of sustainable branding.', caption: 'When to listen and when to organise your notes.' },
              {
                type: 'squeeze',
                id: 'a4-sq',
                title: 'Warm-up: fast notes (1 minute)',
                hint: 'Not from the video — just practice. Use symbols (→ ↑ ↓ = ≠ +) and short forms.',
                items: [
                  { text: 'Many shoppers say they care about the environment, but they still choose the cheapest clothes.', max: 45, model: 'many shoppers: care env. BUT → cheapest ✓' },
                  { text: 'Governments should check green claims because some brands are not telling the truth.', max: 40, model: 'gov’t should check green claims ← brands ≠ truth' }
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: 'You will now watch the <b>complete</b> video. Take notes using the headings provided. You will refer to these notes in other activities over the week. Your teacher will pause the video two times, so you can organise your notes.' },
              { type: 'listening', source: 'ABC News (2023)', title: 'How to spot “greenwashing” terms in fashion, food and cosmetics', videoId: 'H5ZLVjSpMpU', audio: '', start: 0, clip: 'the whole video · speed 0.95 · pauses at 2:22 and 5:06', transcripts: [['abcgreen', 'Transcript']] },
              {
                type: 'table',
                id: 'a4-tab',
                title: 'Note-taking headings',
                columns: ['Heading', 'My notes'],
                fixed: ['Types of consumers', 'Greenwashing in the fashion industry', 'Regulatory responses', 'Consumer related roles and actions', 'The value of sustainable branding']
              },
              { type: 'key', title: 'Notes in the assessment', points: ['In the DEC Listening and Reading to Write assessment, you will use the notes from the listening in your <b>writing</b>, as an additional reference.', 'You will <b>not</b> use them to answer listening comprehension questions.'] },
              { type: 'teacher', text: 'Pause at <b>2 min 22 s</b> and at <b>5 min 06 s</b>. Students will use these notes in all their speaking tasks for the week, and the seminar group with fashion as their theme can also use them. Emphasise: in the assessment, notes are for the writing only. The squeeze warm-up is optional — skip it if time is short.' }
            ]
          },
          /* ───────── a5 · Building understanding (25) ───────── */
          {
            id: 'a5',
            short: 'Questions 1–7',
            minutes: 25,
            grouping: 'Pair → Alone',
            art: A + 'v-d10w7d4-a5.svg',
            title: 'Building Understanding',
            goal: 'Fill the gaps in your notes, then answer seven comprehension questions.',
            cowrite: true,
            blocks: [
              { type: 'zoom', mode: 'breakout', minutes: 7, who: 'Pairs', text: 'Compare your notes in a breakout room. Add what you missed to the shared room table below — your partner sees it live.', steps: ['Open “Write together” and choose your room number.', 'Go heading by heading: what did you both write? What is missing?', 'Write one question for the second listening.'], icq: ['Where do you add the missing ideas?', 'In the shared room table.'] },
              {
                type: 'steps',
                items: [
                  { who: 'pair', text: 'Compare your notes with the person next to you. Identify any gaps in your understanding of the content presented in the video.' },
                  { who: 'class', text: 'Your teacher can play the video again — revisit and edit your notes during the second listening.' },
                  { who: 'alone', text: 'Now answer these listening comprehension questions. For the purposes of this lesson, you can refer to your notes.' }
                ]
              },
              {
                type: 'table',
                id: 'a5-live',
                live: true,
                title: 'Our room · gaps we found',
                columns: ['Heading', 'What we missed / added', 'Question for the 2nd listening'],
                fixed: ['Types of consumers', 'Greenwashing in the fashion industry', 'Regulatory responses', 'Consumer related roles and actions', 'The value of sustainable branding']
              },
              { type: 'zoom', mode: 'solo', minutes: 15, who: 'On your own', text: 'Back in the main room: answer Questions 1–7 on your own. Your teacher will run a Zoom poll for Question 6.' },
              {
                type: 'quiz',
                id: 'a5-q12',
                title: 'Questions 1–2 · Choose the right answer',
                items: [
                  { q: 'Question 1 · Greenwashing in the fashion industry', options: ['increases the production costs for green garments', 'ensures stricter regulatory practices in the sector', 'leads to disengagement and mistrust', 'leads to more green packaging solutions'], answer: 'leads to disengagement and mistrust', why: 'C. Consumers stop trusting green claims and stop engaging.' },
                  { q: 'Question 2 · To address greenwashing, governments need to', options: ['incentivise sustainable brands', 'encourage consumers to spend less on fashion', 'hire external auditing services', 'verify garment certificates and labels'], answer: 'verify garment certificates and labels', why: 'D. The speakers want regulation and checking of claims, labels and certification.' }
                ]
              },
              {
                type: 'limit',
                id: 'a5-lim',
                rule: 'Write NO MORE THAN THREE WORDS for each answer.',
                max: 3,
                items: [
                  { q: '(3) Andrew advises to look out for phrases such as ______ or ‘be kind to the planet’.', accept: ['zero emissions', 'biodegradable', 'good for the environment'], model: 'zero emissions / biodegradable (“good for the environment” has 4 words — too many!)' },
                  { q: '(4) green ______', accept: ['packaging'], model: 'packaging' },
                  { q: '(5) products made from ______', accept: ['recycled materials'], model: 'recycled materials' }
                ]
              },
              {
                type: 'bet',
                id: 'a5-bet67',
                title: 'Questions 6–7 · Choose the right answer — and bet on it',
                coins: 6,
                items: [
                  { q: 'Question 6 · In discussing current regulations, Andrew expresses', options: ['cautious optimism', 'concerns about costs', 'frustration and disbelief', 'lack of hope'], answer: 'frustration and disbelief', why: 'Suggested: “We need to have government regulations in this space, and I’m surprised there’s not more, to be honest.”' },
                  { q: 'Question 7 · What is Lucienne’s overall message?', options: ['people need more education in fashion science', 'companies must change their marketing approach', 'consumers should be proactive, but supported by regulation', 'it’s primarily the consumer’s responsibility to take action'], answer: 'consumers should be proactive, but supported by regulation', why: 'Suggested: consumers should look for specific claims, but “I don’t believe that the onus should be on the consumer … let’s put some regulations in place.”' }
                ]
              },
              { type: 'tip', text: '<b>Word limits:</b> “good for the environment” is in the video, but it has <b>4 words</b>. In the assessment, an answer over the limit is wrong — even if the meaning is right.' },
              { type: 'teacher', text: 'Launch poll ② for Question 6 and share the results — a split vote is a good moment to replay the sentence “I’m surprised there’s not more, to be honest”. Open the answers switch after the poll.' }
            ],
            answers: {
              title: 'Answers',
              items: [
                ['1', 'C'],
                ['2', 'D'],
                ['3', 'zero emissions / biodegradable (good for the environment = 4 words)'],
                ['4', 'packaging'],
                ['5', 'recycled materials'],
                ['6', 'Suggested: C (frustration and disbelief)'],
                ['7', 'Suggested: C (consumers should be proactive, but supported by regulation)']
              ]
            }
          },
          /* ───────── a6 · Language focus (10) ───────── */
          {
            id: 'a6',
            short: 'Argue & persuade',
            minutes: 10,
            grouping: 'Alone → Pair',
            art: A + 'v-d10w7d4-a6.svg',
            title: 'Language focus: Building an argument and persuasion',
            goal: 'Analyse how the speakers build an argument and persuade — and say it in a more academic way.',
            blocks: [
              { type: 'zoom', mode: 'solo', minutes: 6, who: 'On your own', text: 'Read each video extract and its academic version. Tap “What changed?”. Then try the four questions.' },
              { type: 'do', n: 1, who: 'alone', text: 'Analyse the examples of language used to build an argument and persuade. Remember: this was a <b>news interview</b> — spoken, informal language.' },
              {
                type: 'pairs',
                title: 'From the video → a more academic discussion',
                hint: 'Read the video extract, then the academic version. Tap “What changed?”.',
                items: [
                  { from: 'So, there’s definitely, [[as Andrew was saying]], a rise in consciousness around sustainability... But [[on the flip side]], we’re also seeing a rise in ultra-fast fashion.', to: '[[As the previous speaker noted]], awareness of sustainability is increasing; [[however]], ultra-fast fashion is also growing.', tag: 'Refer to another speaker + contrast', note: '“As Andrew was saying” links your point to someone else’s — very useful in the Interactive Discussion.' },
                  { from: 'So, some of the terms to look at are [[things like]] saying zero emissions, or biodegradable, or it’s good for the environment...', to: '[[Specific examples of]] such terms [[include]] “zero emissions” and “biodegradable”.', tag: 'Give examples', note: '“things like” → “specific examples include”' },
                  { from: 'They’re [[playing on your emotional responses]] towards the brand and wanting to do something nice for the environment.', to: 'These claims [[appeal to]] consumers’ emotions [[but in reality]] may not be supported by evidence.', tag: 'Persuade: show the trick' },
                  { from: 'It’s [[really important]] when you’re a consumer to be looking for specificity... As detailed as possible.', to: '[[It is crucial for consumers to]] look for specific, detailed claims [[if they want to]] avoid greenwashing.', tag: 'Persuade: urge action' },
                  { from: 'We need to have government regulations in this space... there needs to be some enforcement there in place', to: '[[We need]] government regulation and enforcement [[in order to]] hold companies accountable.', tag: 'Persuade: call for change' }
                ]
              },
              {
                type: 'tabs',
                title: 'Sentence stems (same functions as the video extracts)',
                tabs: [
                  { label: 'Building an argument', blocks: [{ type: 'text', list: ['“It really depends on ...', '“There’s a rise in..., however, we also see...”', '“It’s important to consider... when...”', '“We know that..., but at the same time...”', '“Specific examples of this include...”'] }] },
                  { label: 'Persuasion', blocks: [{ type: 'text', list: ['“They are appealing to your..., but in reality...”', '“The best way to ensure... is to...”', '“It’s crucial for consumers to... if they want to...”', '“We need to... in order to...”', '“This approach encourages... even though...”', '“By doing this, consumers can...”'] }] }
                ]
              },
              {
                type: 'quiz',
                id: 'a6-q',
                title: 'Which stem fits?',
                items: [
                  { q: 'You want to show two opposite trends at the same time.', options: ['There’s a rise in …, however, we also see …', 'By doing this, consumers can …', 'Specific examples of this include …'], answer: 'There’s a rise in …, however, we also see …', why: 'Contrast two trends.' },
                  { q: 'You want to say what must happen and why.', options: ['We need to … in order to …', 'It really depends on …', 'We know that …'], answer: 'We need to … in order to …', why: 'A call for action + purpose.' },
                  { q: 'You want to show that an advert is manipulating people.', options: ['They are appealing to your …, but in reality …', 'It’s important to consider … when …', 'Specific examples of this include …'], answer: 'They are appealing to your …, but in reality …', why: 'Shows the trick, then the truth.' },
                  { q: 'You want to give a benefit of a solution for shoppers.', options: ['By doing this, consumers can …', 'There’s a rise in …', 'It really depends on …'], answer: 'By doing this, consumers can …', why: 'Explains the result for consumers.' }
                ]
              },
              { type: 'zoom', mode: 'chat', minutes: 2, who: 'Everyone', text: 'Chat waterfall: finish this sentence about fashion, then wait for “3, 2, 1 — send!”', steps: ['<b>“There’s a rise in …, however, we also see …”</b>'] },
              { type: 'teacher', text: 'TB: 25 minutes for the Language focus — leave more time for “Language in use”. Draw attention to differences between spoken and written language, and point out the function of “As Andrew was saying” (referring to another speaker). In the waterfall, read out two or three sentences and praise accurate use of “however”.' }
            ]
          },
          /* ───────── a7 · Language in use (15) ───────── */
          {
            id: 'a7',
            short: 'Use the stems',
            minutes: 15,
            grouping: 'Groups',
            art: A + 'v-d10w7d4-a7.svg',
            title: 'Language in use',
            goal: 'Discuss sustainable fashion using language from the video and the stems.',
            cowrite: true,
            blocks: [
              { type: 'zoom', mode: 'breakout', minutes: 10, who: 'Groups of 3–4', text: 'In your breakout room, spin the wheel: you get a <b>topic</b> and a <b>stem</b>. Answer the topic question using that stem. Then the next person spins.', steps: ['Spin → speak for about 30 seconds.', 'The others ask one follow-up question.', 'At the end, post your group’s <b>best sentence</b> on the class wall.'], icq: ['What do you post on the class wall?', 'One sentence — the group’s best one.'] },
              { type: 'do', n: 1, who: 'group', text: 'Work in groups. Based on what you already know, and referring to the notes you’ve made so far on the topic, discuss the points below. Use a combination of exact language from the video and the sentence stems.' },
              {
                type: 'cards',
                title: 'Discuss',
                items: [
                  { label: 'Solutions for Sustainable Fashion', text: 'How can fashion brands ensure they are genuinely sustainable, rather than just claiming to be? What specific actions could they take?' },
                  { label: 'Greenwashing', text: 'What are the most common tactics fashion companies use to greenwash their products? Why is it effective, and how can consumers be better informed?' },
                  { label: 'Corporate Responsibility', text: 'What could companies do to ensure sustainability in their supply chains? What can governments or consumers do to encourage this responsibility?' }
                ]
              },
              {
                type: 'spinner',
                id: 'a7-spin',
                title: 'Spin a topic and a stem',
                text: 'Answer the topic question with the stem. Use your notes from the video.',
                note: 'Spin, speak for about 30 seconds, then pass the turn.',
                reels: [
                  { label: 'Topic', items: ['Solutions for Sustainable Fashion', 'Greenwashing', 'Corporate Responsibility'] },
                  { label: 'Stem', items: ['It really depends on …', 'There’s a rise in …, however, we also see …', 'It’s important to consider … when …', 'We know that …, but at the same time …', 'Specific examples of this include …', 'They are appealing to your …, but in reality …', 'The best way to ensure … is to …', 'It’s crucial for consumers to … if they want to …', 'We need to … in order to …', 'This approach encourages … even though …', 'By doing this, consumers can …'] }
                ]
              },
              {
                type: 'model',
                title: 'Example stems for each point',
                text: '<b>Solutions:</b> “It’s important to consider … when designing sustainable solutions.”<br><b>Greenwashing:</b> “They are appealing to your …, but in reality …”<br><b>Corporate responsibility:</b> “We need to … in order to hold companies accountable.”'
              },
              {
                type: 'detect',
                id: 'a7-dt',
                label: 'Speaking prep',
                title: 'Prepare three sentences for your discussion',
                hint: 'One for each point. The lights turn on when you use a stem.',
                checks: [
                  { label: 'Contrast', color: '#2f7d6b', any: ['however, we also see', 'at the same time', 'on the flip side', 'depends on'] },
                  { label: 'Example', color: '#3a58a0', any: ['specific examples', 'for example', 'such as'] },
                  { label: 'Appeal / reality', color: '#c4562f', any: ['appealing to', 'in reality'] },
                  { label: 'Urge action', color: '#8a4f9e', any: ['crucial for', 'we need to', 'in order to', 'the best way to ensure', 'important to consider'] },
                  { label: 'Result', color: '#b07d12', any: ['by doing this', 'encourages'] }
                ],
                items: [{ task: 'My three sentences', rows: 5, placeholder: 'It’s important to consider … when designing sustainable solutions.', model: 'It’s important to consider the whole value chain when designing sustainable solutions — from materials to recycling. Brands are appealing to your emotions with green packaging, but in reality the product may not be sustainable. We need to have third party certification in order to hold companies accountable. By doing this, consumers can trust the claims they read.' }]
              },
              { type: 'teacher', text: 'Visit each breakout room for about one minute and listen for the stems. Back in the main room, open the class wall and read two or three of the best sentences aloud.' }
            ]
          },
          /* ───────── a8 · Criticality (30) ───────── */
          {
            id: 'a8',
            short: 'Stay flexible',
            minutes: 30,
            grouping: 'Groups',
            art: A + 'v-d10w7d4-a8.svg',
            title: 'Criticality',
            goal: 'Show flexibility while you discuss solutions and challenges for design for circularity.',
            cowrite: true,
            blocks: [
              { type: 'zoom', mode: 'poll', minutes: 1, who: 'Everyone', text: 'Before we start: vote in the Zoom poll (or use the scale below). Do consumers have the most power to make fashion sustainable? Remember your answer — you vote again at the end.' },
              {
                type: 'scale',
                id: 'a8-scale',
                title: 'Before the discussion',
                statement: 'Consumers have the most power to make fashion sustainable.',
                ends: ['Strongly disagree', 'Strongly agree']
              },
              {
                type: 'key',
                title: 'Flexibility',
                points: ['While engaging critically with sources, it is necessary to show <b>flexibility</b>.', 'This involves the ability to adapt one’s thinking, consider alternative viewpoints, and adjust conclusions when presented with new evidence.']
              },
              {
                type: 'flip',
                title: 'Seven aspects of flexibility',
                hint: 'Tap each card.',
                items: [
                  { front: 'Open-Mindedness', back: 'Being willing to listen to and consider different perspectives, even if they challenge your own views.' },
                  { front: 'Recognizing Bias', back: 'Identifying your own personal biases and assumptions and understanding how they can affect your thinking.' },
                  { front: 'Considering Multiple Perspectives', back: 'Exploring different sides of an argument or issue, acknowledging that there can be more than one valid interpretation.' },
                  { front: 'Evidence-Based Evaluation', back: 'Basing your conclusions on strong and relevant evidence and being willing to change your views when new or better evidence is presented.' },
                  { front: 'Self-Reflection', back: 'Regularly evaluating your own thinking, questioning your assumptions, and being open to changing your thought process if necessary.' },
                  { front: 'Creative Problem-Solving', back: 'Looking for innovative and unconventional solutions to problems, rather than relying on traditional methods or ideas.' },
                  { front: 'Adapting to New Information', back: 'Adjusting your conclusions or approach when you receive new information that challenges your original views, showing a willingness to change your position.' }
                ]
              },
              {
                type: 'rule',
                title: 'Rigid → flexible',
                explain: 'A flexible speaker still has a view — but shows they have <b>listened</b>, <b>weighed the evidence</b> and are <b>open to change</b>.',
                cols: ['Rigid', 'Flexible'],
                pairs: [
                  ['Consumers are to blame. Full stop.', 'While one might argue that consumers are to blame, it is also worth considering that they often lack information.'],
                  ['Brands will never change.', 'It could be argued that brands are slow to change, but there appears to be evidence suggesting some are trying.'],
                  ['I don’t agree with you.', 'Initially, I thought regulation was enough, but after listening to you, I might reconsider my position.']
                ],
                check: { q: 'What do the flexible sentences have that the rigid ones do not?', a: 'They acknowledge another view, hedge (could, might, appears) and show the speaker is open to changing their mind.' }
              },
              {
                type: 'language',
                title: 'Examples of language for showing flexibility',
                groups: [
                  { label: 'Acknowledging alternative views', phrases: ['While one might argue that..., it is also worth considering that...', 'Another perspective to take into account is...', 'Although initially it seems..., upon further consideration...'] },
                  { label: 'Hedging', phrases: ['It could be argued that...', 'There appears to be evidence suggesting...', 'This may imply that..., but it could also indicate...'] },
                  { label: 'Open to revision', phrases: ['Initially, I thought..., but after reviewing the evidence...', 'The data presented was quite convincing, but I am open to revisiting my position if new information arises.', 'Given the latest data, I might reconsider my position.'] },
                  { label: 'Questioning assumptions', phrases: ['Is it possible that we are overlooking a key factor in this argument?', 'What assumptions underlie this claim, and are they valid in this context?'] }
                ]
              },
              { type: 'zoom', mode: 'annotate', minutes: 4, who: 'Everyone', text: 'Your teacher shares the diagram. Use <b>Annotate → Stamp</b> to put a ✓ on one solution you like and a ? on one challenge you find hard.' },
              { type: 'do', n: 1, who: 'group', text: '<b>Activity 1.</b> Look at the diagram below. What does it show?' },
              {
                type: 'hotspot',
                src: A + 'd4-circularity.svg',
                size: 'wide',
                title: 'Design for circularity',
                hint: 'Tap a stakeholder to see its solutions and challenges.',
                alt: 'Design for circularity: a circular diagram with six stakeholders around the edge — fashion brands / designers, user / consumer, policy, textile collection and sorting, fibre manufacturers, and material suppliers. For each stakeholder there are possible solutions and almost as many challenges.',
                caption: 'Design for circularity: stakeholders, solutions and challenges.',
                spots: [
                  { x: 50, y: 4, label: '1', color: '#2b776e', title: 'Fashion brands / designers', text: '<b>Solutions:</b> educating designers · circular design software · changing mindset in design.<br><b>Challenges:</b> lacking knowledge of sustainable / circular design strategies · demands for sustainability under time and price pressure · products not optimised for recycling.' },
                  { x: 90, y: 27, label: '2', color: '#3a58a0', title: 'User / consumer', text: '<b>Solutions:</b> educating consumers · reverse supply chain intelligence (CircularFashion.ID).<br><b>Challenges:</b> lacking knowledge of best disposal practices · unpredictable user behaviour.' },
                  { x: 90, y: 73, label: '3', color: '#7a4a8c', title: 'Policy', text: '<b>Solutions:</b> favoring open source ideology.<br><b>Challenges:</b> fluctuant pricing system · missing EU-wide legislation on waste management & reprocessing · patenting.' },
                  { x: 50, y: 96, label: '4', color: '#c4562f', title: 'Textile collection & sorting', text: '<b>Solutions:</b> reverse supply chain intelligence · shipping vouchers to consumers.<br><b>Challenges:</b> missing take-back systems · lacking accurate material information · low volume of recyclable garments & logistical arrangements.' },
                  { x: 10, y: 73, label: '5', color: '#b07d12', title: 'Fibre manufacturers', text: '<b>Solutions:</b> monomaterial design · participation in material development · continuous exchange · separation of fibres.<br><b>Challenges:</b> fast speed of technological developments · multiplicity of technologies · impurities.' },
                  { x: 10, y: 27, label: '6', color: '#4c9a4a', title: 'Material suppliers', text: '<b>Solutions:</b> participation in material development · suppliers as partners.<br><b>Challenges:</b> lacking recyclable materials · missing transparency & lacking information · doubts of sharing information.' }
                ]
              },
              { type: 'zoom', mode: 'breakout', minutes: 15, who: 'Groups of 3–4 · one stakeholder each', text: 'Your teacher gives your room <b>one stakeholder</b>. Discuss the questions and fill in your row of the shared table. Every person says at least <b>one flexibility phrase</b>.', steps: ['Choose your stakeholder below.', 'Discuss questions 1–4.', 'Add your row: one solution, one challenge, one flexible sentence.'], icq: ['How many flexibility phrases does each person use?', 'At least one.'] },
              { type: 'do', n: 2, who: 'group', text: '<b>Activity 2.</b> Refer to the information in this diagram as you discuss the questions below. The focus is on <b>showing flexibility</b>, while engaging critically with the topic. Your teacher may give your group <b>one stakeholder</b>.' },
              { type: 'choose', id: 'a8-stake', title: 'Our stakeholder', options: ['Fashion brands / designers', 'User / consumer', 'Policy', 'Textile collection & sorting', 'Fibre manufacturers', 'Material suppliers'] },
              {
                type: 'talk',
                title: 'Discuss',
                prompts: [
                  'Can you consider why each stakeholder might find it hard to support or adopt sustainable practices?',
                  'Are some stakeholders facing more barriers than others?',
                  'Does this diagram support or contradict your existing views on the topic? In what way?',
                  'As you listen to others’ views, does this process influence your understanding of achieving sustainability in fashion? In what ways?'
                ]
              },
              {
                type: 'table',
                id: 'a8-live',
                live: true,
                title: 'Class table · one row per stakeholder',
                columns: ['Stakeholder', 'A solution', 'A challenge', 'Our flexible sentence'],
                fixed: ['Fashion brands / designers', 'User / consumer', 'Policy', 'Textile collection & sorting', 'Fibre manufacturers', 'Material suppliers']
              },
              { type: 'zoom', mode: 'chat', minutes: 3, who: 'Everyone', text: 'Back in the main room: vote again, then a chat waterfall. Complete the sentence and send it on “3, 2, 1”.', steps: ['<b>“Initially, I thought …, but after listening to …, I …”</b>'] },
              {
                type: 'scale',
                id: 'a8-scale2',
                title: 'After the discussion',
                statement: 'Consumers have the most power to make fashion sustainable.',
                ends: ['Strongly disagree', 'Strongly agree']
              },
              { type: 'fields', id: 'a8-f', fields: [{ id: 'a8-change', label: 'Did your view change after the discussion? Use one flexibility phrase.', rows: 2, placeholder: 'Initially, I thought …, but after listening to …, I …' }] },
              { type: 'teacher', text: 'The focus is for students to see that for each stakeholder there are possible solutions, but almost the same number of, if not more, challenges. Students should express flexibility / acknowledge the challenges using the language provided. You may wish to assign only <b>one section</b> of the diagram per group (e.g. material suppliers, fashion brands and designers, users/consumers). The Circular Economy is covered in more detail in Week 8. <br><b>Zoom:</b> run poll ③ before and after, and share both results — the change is the point. Short of time? Skip the annotate step.' }
            ],
            answers: {
              title: 'Answer (Teacher’s Book)',
              items: [['What does the diagram show?', 'The diagram outlines solutions and challenges in the process of creating a more sustainable approach to design, which focuses on circularity. It also shows a range of stakeholders. (Circular economy: reusing, repairing, refurbishing and recycling existing materials and products as long as possible.)']]
            }
          }
        ]
      },
      /* ═══════════════════════════════ 5A MEDIATION (online, Zoom) ═══════════════════════════════ */
      {
        id: 'mediation',
        number: '02',
        code: '5A',
        minutes: 90,
        tone: 'green',
        art: A + 's-d4-mediation.svg',
        title: 'Mediation',
        subtitle: 'Synthesise three sources on greenwashing',
        outcome: 'You identify the key steps needed for effective synthesis, extract main ideas in a text and take detailed notes, identify and synthesise ideas across multiple sources, and draw on ideas from multiple sources to support your position in a discussion.',
        activities: [
          {
            id: 'b1',
            short: 'Key concepts',
            minutes: 10,
            grouping: 'Pair',
            art: A + 'v-d10w7d4-b1.svg',
            title: 'Recap · Activity 1 Revising Key Concepts',
            goal: 'Explain eight key concepts in your own words.',
            blocks: [
              { type: 'zoom', mode: 'breakout', minutes: 8, who: 'Pairs · A and B', text: 'A guessing game in a breakout room. Open only <b>your</b> tab — do not look at your partner’s words!', steps: ['Student A explains a word without saying it. B guesses.', 'Swap after each word.', 'No notes — explain from memory.'], icq: ['Can you say the word on your card?', 'No — explain it, your partner guesses.'] },
              { type: 'do', n: 1, who: 'pair', text: '<b>Student A</b> — in your own words, explain the words on your list to Student B. Go into as much detail as you can remember. Student B tries to guess the word. Then Student B repeats the process. <b>Try not to read from your notes.</b>' },
              {
                type: 'tabs',
                title: 'Your list',
                tabs: [
                  { label: 'Student A', blocks: [{ type: 'cards', items: [{ text: 'Social commitment' }, { text: 'Digital product passport' }, { text: 'UN Sustainable Development Goals' }, { text: 'Transparency' }] }] },
                  { label: 'Student B', blocks: [{ type: 'cards', items: [{ text: 'Third party certification' }, { text: 'Recyclable and recycled' }, { text: 'EU Textile Strategy' }, { text: 'Value chain' }] }] }
                ]
              },
              {
                type: 'language',
                title: 'Explaining without saying the word',
                groups: [
                  { label: 'Describe', phrases: ['It’s a kind of … that …', 'It’s when a company …', 'It’s the opposite of …'] },
                  { label: 'Context', phrases: ['We read about it in …', 'The EU wants to introduce it so that …'] }
                ]
              },
              { type: 'teacher', text: 'Recap = 25 min in the TB (b1 + b2). Depending on how you’re going with time, you may wish to skip this activity. On Zoom, number the pairs and tell each room who is A (first name alphabetically).' }
            ]
          },
          {
            id: 'b2',
            short: 'Synthesis steps',
            minutes: 15,
            grouping: 'Alone → Pair',
            art: A + 'v-d10w7d4-b2.svg',
            title: 'Activity 2 Revising Academic Skills',
            goal: 'Match the key steps for effective synthesis with their explanations.',
            blocks: [
              { type: 'zoom', mode: 'main', minutes: 4, who: 'Everyone', text: 'Main room. Look at the picture: what is the difference between a <b>summary</b> and a <b>synthesis</b>? Unmute and tell us one difference.' },
              { type: 'figure', src: A + 'f-synthesis.svg', size: 'wide', alt: 'Summary versus synthesis. A summary: three separate boxes, “A says…”, “B says…”, “C says…”, with no links and no position. A synthesis: three threads from A, B and C join into one paragraph that links the ideas (both, however, taken together) and ends with your position.', caption: 'A summary lists sources. A synthesis connects them — and adds your position.' },
              {
                type: 'key',
                title: 'Synthesising ideas',
                points: [
                  'In previous weeks of DEC 10, you’ve looked at summarising, paraphrasing and synthesising strategies.',
                  'Synthesizing ideas means combining information and viewpoints from multiple sources to create a new, well-rounded understanding.',
                  'It involves identifying connections between different ideas, comparing and contrasting perspectives, and presenting them in a way that supports your argument or answer.',
                  'Instead of just summarizing each source, you blend the ideas to show how they relate to each other and to your own position.'
                ]
              },
              {
                type: 'rule',
                title: 'Summary → synthesis',
                explain: 'The same ideas — but the synthesis <b>links</b> the sources and <b>adds a position</b>.',
                cols: ['Summary', 'Synthesis'],
                pairs: [
                  ['Text A says fashion causes emissions and waste. Text C says fashion causes emissions and waste.', '<b>Both</b> Text A and Text C show that the fashion industry causes a large share of emissions and waste.'],
                  ['Text B talks about vague terms. Text C talks about greenwashing.', 'Text B’s warning about vague terms <b>is supported by</b> Text C, which shows how brands exaggerate their claims.'],
                  ['That is what the three texts say.', '<b>Taken together</b>, these sources suggest that stronger regulation is needed, <b>so in my view</b> …']
                ],
                check: { q: 'Which column shows how the sources relate to each other?', a: 'The synthesis column — it uses linking language (both, is supported by, taken together) and adds the writer’s position.' }
              },
              { type: 'zoom', mode: 'solo', minutes: 6, who: 'On your own', text: 'Match the eight steps on your own. Then check with the answers your teacher shows.' },
              {
                type: 'match',
                id: 'b2-match',
                title: 'Match the key steps for effective synthesis with their explanations',
                left: ['Understand your sources', 'Select and focus on relevant ideas', 'Combine ideas logically', 'Paraphrase effectively', 'Structure your synthesis clearly', 'Reference ideas from sources', 'Link synthesised ideas to your own arguments', 'Critically engage with the material'],
                right: [
                  'Read / listen carefully and identify key arguments. Make sure you grasp the overall message of each source.',
                  'Only include points that directly contribute to your argument / the task question',
                  'Show how different perspectives or sources relate (how do they complement and/or contrast each other)',
                  'Restate ideas in your own words to demonstrate understanding, accurately reflecting the author’s ideas',
                  'Organise ideas logically, using clear transitions to guide the reader through the synthesis',
                  'Follow proper referencing conventions (APA 7)',
                  'Show how the sources inform, support or challenge your position',
                  'Do not just summarise ideas – briefly evaluate the strength and limitations of the ideas presented. Make it clear to readers where you stand on the specific issues you have identified and why. Distinguish your ideas from others’ by showing your critical analysis and developing your voice.'
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: '<b>Before you read Text C:</b> five words from the text. Read the paragraph and choose the meaning.' },
              {
                type: 'text',
                title: 'Five words from Text C',
                text: 'Some brands are <b>overstating</b> their green efforts: they say they recycle everything, but the real numbers are small. The problem is <b>compounded by</b> weak rules, so it is easy to make claims without proof. These are <b>systemic issues</b> — they come from the whole industry, not one company. Factories also use <b>hazardous substances</b> such as some dyes. All of this can <b>undermine</b> consumer trust.'
              },
              {
                type: 'match',
                id: 'b2-words',
                title: 'Match the words',
                left: ['overstating', 'compounded by', 'systemic issues', 'hazardous substances', 'undermine'],
                right: ['saying something is bigger or better than it really is', 'made worse by', 'problems that come from the whole system, not one part', 'materials that are dangerous to people or the environment', 'to make something weaker, often gradually']
              }
            ]
          },
          {
            id: 'b3',
            short: 'Gist: Text C',
            minutes: 10,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-b3.svg',
            title: 'Reading for gist',
            goal: 'Read Text C once only and answer two questions.',
            blocks: [
              { type: 'zoom', mode: 'solo', minutes: 10, who: 'Cameras on · mics off', text: 'Read Text C <b>once only</b> — your teacher will tell you when time is up. Then answer the two questions.' },
              { type: 'do', n: 1, who: 'alone', text: 'Read the text <b>once only</b> and answer these questions.' },
              { type: 'sources', ids: ['adamk'] },
              {
                type: 'quiz',
                id: 'b3-q',
                title: 'Reading for gist',
                items: [
                  { q: 'Question 1: What is suggested as necessary for the fashion industry to move beyond vague environmental claims?', options: ['A ban on the use of chemicals in the production of clothing.', 'More rigorous certification systems with clear guidelines.', 'Mandatory eco-friendly material usage in fashion design.', 'A global tariff on all non-sustainable fashion products.'], answer: 'More rigorous certification systems with clear guidelines.', why: 'B.' },
                  { q: 'Question 2: Why do natural fibres like silk still pose environmental challenges?', options: ['They are treated with harmful chemicals during manufacturing.', 'They are not as durable as synthetic fibres, leading to quicker disposal and waste.', 'They require excessive use of natural resources', 'They are less available, causing increased pollution from transportation'], answer: 'They require excessive use of natural resources', why: 'C. Land, water and fertiliser use.' }
                ]
              }
            ],
            answers: { title: 'Answers', items: [['1', 'B'], ['2', 'C']] }
          },
          {
            id: 'b4',
            short: 'Note grid',
            minutes: 20,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-b4.svg',
            title: 'Reading for detail / note-taking',
            goal: 'Read Text C again and take notes in three columns.',
            blocks: [
              { type: 'zoom', mode: 'solo', minutes: 20, who: 'On your own · raise your hand if stuck', text: 'Read Text C again and fill in the grid. Keep the text and this page side by side. If a word stops you, raise your hand — your teacher can help you in a quick private chat.' },
              { type: 'do', n: 1, who: 'alone', text: 'Read the text again and take notes in the note-taking grid.' },
              { type: 'sources', ids: ['adamk'] },
              { type: 'table', id: 'b4-tab', title: 'Note-taking grid · Text C', columns: ['Environmental and Social Impact of the Fashion Industry', 'Sustainable Practices / Greenwashing', 'Consumer Behavior and Regulation'], rows: 5 },
              { type: 'teacher', text: 'Optional on Zoom: after 15 minutes, put students in pairs for 3 minutes to compare one column each, then show the possible notes.' }
            ],
            answers: {
              title: 'Possible notes (Teacher’s Book)',
              items: [
                ['Environmental and social impact', '- Fashion industry worth $2.4 trillion, 300 million employees globally<br>- Responsible for 2–8% of global GHG emissions and 20% of the world’s wastewater<br>- Fast fashion = 9% of annual microplastic pollution in oceans<br>- Fashion industry uses over 8,000 chemicals<br>- Disposal of used clothing is a challenge<br>- Assessing the full environmental impact is still a challenge'],
                ['Sustainable practices / greenwashing', '- In general, shift in mindset toward sustainable practices (recycling and circular economy initiatives) HOWEVER, greenwashing is prevalent<br>- Greenwashing: brands overstate environmental efforts, but still far from sustainable in reality<br>- Examples of greenwashing: exaggerated recycling claims, using eco-labels and certificates that lack transparency<br>- 96% of brands engaging in green marketing are accused of greenwashing'],
                ['Consumer behaviour and regulation', '- Millennials demand more ethical and environmentally friendly products, HOWEVER most consumers still prioritize convenience and price<br>- Sustainable consumption design focuses on materials like cotton, hemp and silk, but even they have environmental drawbacks (land, water, fertilizer use)<br>- EU’s REACH regulation promotes transparency about chemicals in fashion production, HOWEVER this is limited in scope (EU only)<br>- Industry needs stronger regulations and certification systems with clear guidelines for genuine change<br>- Combat greenwashing by building consumer awareness + stronger regulations']
              ]
            }
          },
          {
            id: 'b5',
            short: 'Across texts',
            minutes: 15,
            grouping: 'Alone → Pair',
            art: A + 'v-d10w7d4-b5.svg',
            title: 'Building understanding across texts',
            goal: 'Find which ideas come from which texts — then draw conclusions.',
            blocks: [
              { type: 'zoom', mode: 'solo', minutes: 10, who: 'On your own, then the class', text: 'Answer Questions 1–7 on your own. Then, in the main room, your teacher checks the answers on the Venn diagram.' },
              {
                type: 'key',
                title: 'Three sources',
                points: ['<b>Text A:</b> Giraldi et al. (2024), Fashion, consumption and sustainability (Monday).', '<b>Text B:</b> ABC News (2023), the greenwashing video (today, 4A).', '<b>Text C:</b> Adamkiewicz et al. (2022).']
              },
              { type: 'sources', ids: ['giraldi', 'abcgreen', 'adamk'] },
              { type: 'do', n: 1, who: 'alone', text: 'A student has identified the following information from Texts A, B and C. Match the information to the text / text combination. Some combinations may not be used at all.' },
              {
                type: 'quiz',
                id: 'b5-q',
                title: 'Questions 1–5 · Which text(s)?',
                items: [
                  { q: '1. The use of vague terms can mislead consumers into believing a product is environmentally friendly.', options: BOTH, answer: 'Texts B & C', why: 'Text B & C.' },
                  { q: '2. The fashion industry is responsible for a significant portion of global greenhouse gas emissions and waste.', options: BOTH, answer: 'Texts A & C', why: 'Text A & C.' },
                  { q: '3. Millennials are increasingly demanding more ethical and sustainable fashion products.', options: BOTH, answer: 'Text C', why: 'Text C.' },
                  { q: '4. Greenwashing allows companies to exaggerate their sustainability claims without making real improvements.', options: BOTH, answer: 'Texts B & C', why: 'Text B & C.' },
                  { q: '5. Global efforts to promote circular economy principles in the fashion industry are growing.', options: BOTH, answer: 'Text A', why: 'Text A.' }
                ]
              },
              {
                type: 'toggle',
                ref: true,
                title: 'Open after you check: the answers on a Venn diagram',
                blocks: [{ type: 'figure', src: A + 'f-venn.svg', size: 'wide', alt: 'Answers on a Venn diagram of Texts A, B and C. The numbers are the statements in Exercise 1. Statement 5 is in Text A only. Statement 2 is where A and C overlap. Statements 1 and 4 are where B and C overlap. Statement 3 is in Text C only.', caption: 'Where the ideas meet. The overlaps are where you can synthesise.' }]
              },
              { type: 'do', n: 2, who: 'alone', text: 'Having read the three texts, a student has made the following conclusions. Complete the conclusions by choosing the best option.' },
              {
                type: 'quiz',
                id: 'b5-q67',
                title: 'Questions 6–7 · Conclusions',
                items: [
                  { q: '6. The sustainability initiatives in the fashion industry', options: ['focus on increasing the durability and recyclability of textiles.', 'are slow because of complex green technologies.', 'have been widely implemented, but with some resistance.', 'are inadequately addressed through single eco-friendly lines.'], answer: 'focus on increasing the durability and recyclability of textiles.', why: 'Suggested: A — e.g. the EU Textile Strategy (Text A) and recycling and circular economy initiatives (Text C).' },
                  { q: '7. The adoption of circular economy principles in the fashion industry', options: ['is driven by consumer demand for lower prices.', 'has been implemented by exclusive fashion brands.', 'is difficult because of intricate recycling processes.', 'is currently more prevalent in developed countries.'], answer: 'is difficult because of intricate recycling processes.', why: 'Suggested: C — textile waste is hard to manage and recycle (Texts A and C).' }
                ]
              },
              { type: 'teacher', text: 'Share your screen with the Venn diagram when you check 1–5: the overlaps (1, 2, 4) are exactly the ideas students can synthesise in b6.' }
            ],
            answers: {
              title: 'Answers',
              items: [['1', 'Texts B & C'], ['2', 'Texts A & C'], ['3', 'Text C'], ['4', 'Texts B & C'], ['5', 'Text A'], ['6', 'Suggested: a'], ['7', 'Suggested: c']]
            }
          },
          {
            id: 'b6',
            short: 'Synthesise',
            minutes: 20,
            grouping: 'Alone → Groups',
            art: A + 'v-d10w7d4-b6.svg',
            title: 'Synthesizing',
            goal: 'Use ideas from all three texts to support your position in a short discussion.',
            cowrite: true,
            blocks: [
              { type: 'zoom', mode: 'solo', minutes: 10, who: 'Prepare on your own', text: 'Choose <b>one</b> question, mark your stance and plan your synthesis. The lights show when you cite a source and link ideas.' },
              { type: 'do', n: 1, who: 'alone', text: 'Drawing on the ideas presented in the three texts, you will have a short discussion about sustainability challenges and consumer behaviour in the fashion industry. Choose <b>one</b> of the two questions. <b>Prepare (10 minutes).</b>' },
              {
                type: 'cards',
                title: 'Choose a question',
                pick: 'b6-pick',
                items: [
                  { label: 'Question 1', text: 'To what extent do you believe that consumer behavior can influence the adoption of sustainable practices in the fashion industry?' },
                  { label: 'Question 2', text: 'Discuss the effectiveness of current regulatory frameworks like the EU’s Textile Strategy in combating greenwashing in the fashion industry.' }
                ]
              },
              {
                type: 'steps',
                title: 'Suggested steps to help you formulate your argument',
                items: [
                  { who: 'alone', text: 'Choose a stance on the effectiveness of current sustainable practices in the fashion industry.' },
                  { who: 'alone', text: 'Consider how consumer behavior impacts sustainability efforts.' },
                  { who: 'alone', text: 'Reflect on the role of regulations and certifications in promoting genuine sustainability.' }
                ]
              },
              {
                type: 'scale',
                id: 'b6-stance',
                title: 'My stance',
                statement: 'Current sustainable practices in the fashion industry are effective.',
                ends: ['Not at all effective', 'Very effective']
              },
              {
                type: 'table',
                id: 'b6-tab',
                title: 'My synthesis plan',
                columns: ['', 'My notes'],
                fixed: ['My stance', 'Text A (Giraldi et al., 2024)', 'Text B (ABC News, 2023)', 'Text C (Adamkiewicz et al., 2022)', 'How the sources connect (agree / contrast)']
              },
              {
                type: 'language',
                title: 'Language for synthesis in a discussion',
                groups: [
                  { label: 'Agree across sources', phrases: ['Both Giraldi et al. (2024) and Adamkiewicz et al. (2022) point out that …', 'This is supported by …, who …'] },
                  { label: 'Contrast', phrases: ['While Text A suggests …, Text C shows that …', 'However, the ABC report highlights …'] },
                  { label: 'Your position', phrases: ['Taken together, these sources suggest that …', 'So, in my view, …'] },
                  { label: 'Respond to others', phrases: ['As … was saying, …', 'Building on what … said, …', 'Initially, I thought …, but …'] }
                ]
              },
              {
                type: 'detect',
                id: 'b6-dt',
                label: 'Synthesis builder',
                title: 'Say it once in writing first',
                hint: 'Write your main point (3–4 sentences). Aim to turn on every light.',
                checks: [
                  { label: 'Source cited', color: '#2b776e', any: ['giraldi', 'adamkiewicz', 'abc', 'text a', 'text b', 'text c'] },
                  { label: 'Sources linked', color: '#3a58a0', any: ['both', 'supported by', 'similarly', 'while', 'however', 'whereas', 'in contrast'] },
                  { label: 'Position', color: '#c4562f', any: ['taken together', 'in my view', 'i believe', 'i would argue', 'this suggests'] }
                ],
                items: [{ task: 'My main point', rows: 5, placeholder: 'Both Giraldi et al. (2024) and Adamkiewicz et al. (2022) point out that …', model: 'Both Giraldi et al. (2024) and Adamkiewicz et al. (2022) point out that the fashion industry causes a large share of emissions and waste. However, the ABC report highlights that many green claims are vague, and Adamkiewicz et al. (2022) show that brands often exaggerate their efforts. Taken together, these sources suggest that consumers cannot do it alone, so in my view, stronger regulation and certification are needed.' }]
              },
              { type: 'zoom', mode: 'breakout', minutes: 10, who: 'Groups of 3–4', text: 'Discuss in a breakout room. Take a role — then swap so everyone speaks.', steps: ['<b>Speaker:</b> gives a stance with evidence from at least two sources.', '<b>Responder:</b> starts with “As … was saying, …” or “Building on what … said, …”.', '<b>Timekeeper:</b> 2 minutes per speaker, and notes which sources were used.'], icq: ['How many sources does each speaker use?', 'At least two.'] },
              { type: 'do', n: 2, who: 'group', text: '<b>Discuss (10 minutes)</b> in small groups. Each person gives their stance with evidence from at least <b>two sources</b>. Respond to each other’s ideas.' },
              { type: 'teacher', text: 'Students already have notes and have just answered questions across all three texts. Suggestion: 10 min prep and 10 min discussion. On Zoom, broadcast a message to all rooms at the halfway point (“Swap roles now”). The synthesis builder is optional for stronger groups.' }
            ]
          }
        ]
      },
      /* ═══════════════════════════════ 6A STAR MOMENT ═══════════════════════════════ */
      {
        id: 'star',
        number: '03',
        code: '6A',
        minutes: 30,
        tone: 'amber',
        art: 'group',
        title: 'STAR© moment',
        subtitle: 'Week 7: your questions, your needs',
        outcome: 'You have actively participated with your teacher in addressing your learning needs.',
        activities: [
          {
            id: 'd1',
            short: 'What is it?',
            minutes: 3,
            grouping: 'Class',
            title: 'What are Teachable STAR Moments?',
            goal: 'This time is for you.',
            blocks: [
              {
                type: 'key',
                title: 'Teachable STAR moments',
                points: [
                  'STAR moments are a key part of the DEC curriculum. They can last from an hour to a whole class.',
                  'They (a) tackle something that <b>most students need help with</b> at the moment, and (b) show how lessons apply directly to <b>your own</b> writing or learning challenges.',
                  'A STAR moment isn’t just any off-topic discussion. It is <b>chosen to meet your learning needs</b>.',
                  'You can and should <b>talk to your teacher</b> about what you’re struggling with and about your own learning needs.'
                ]
              }
            ]
          },
          {
            id: 'd2',
            short: 'My needs',
            minutes: 7,
            grouping: 'Alone',
            title: 'Reflect on your learning needs',
            goal: 'What went well this week? What do you still need help with — before Friday and before Week 10?',
            blocks: [
              {
                type: 'grid',
                id: 'd2-grid',
                title: 'Week 7: Sustainable fashion',
                rows: [
                  'Reading to speak: Giraldi et al. (2024) — gist, detail, questions',
                  'Persuasive sentence stems (Monday)',
                  'Finding limitations in an argument (Pucker, 2022)',
                  'Interactive Discussion: individual questions',
                  'Listening to speak: notes on the ABC News video',
                  'Showing flexibility in a discussion',
                  'Synthesising three sources',
                  'AI: critical thinking, context and bias',
                  'My Interactive Presentation: delivery and answering questions'
                ],
                columns: ['How do I feel?'],
                options: ['I’m confident', 'Getting there', 'I need help']
              },
              {
                type: 'fields',
                id: 'd2-f',
                fields: [
                  { id: 'd2-needs', label: 'My top two learning needs', placeholder: '1. … 2. …', rows: 2 },
                  { id: 'd2-q', label: 'A question I want to ask my teacher', placeholder: 'I’m still not sure how to …', rows: 2 }
                ]
              }
            ]
          },
          {
            id: 'd3',
            short: 'Ask',
            minutes: 10,
            grouping: 'Pair → Class',
            title: 'Talk to your teacher',
            goal: 'Ask clearly — and get the help you need.',
            blocks: [
              {
                type: 'language',
                title: 'Ask your teacher for help',
                groups: [
                  { label: 'Ask to explain', phrases: ['Could you <b>explain</b> … <b>again</b>, please?', 'What’s the <b>difference between</b> … and …?', 'Could you give us <b>an example of</b> …?'] },
                  { label: 'Say what is hard', phrases: ['I’m <b>not sure how to</b> …', 'I <b>get confused when</b> …', 'I <b>understand</b> …, <b>but not</b> …'] },
                  { label: 'Ask for practice', phrases: ['Could we have <b>more practice with</b> …?', 'Could you <b>check</b> my …?', 'Is it OK if we <b>go over</b> …?'] }
                ]
              },
              { type: 'do', n: 1, who: 'pair', text: 'Practise your question with a partner. Make it <b>specific</b>: say what you understand and what you don’t.' },
              {
                type: 'cards',
                title: 'Class vote: what should we practise now?',
                pick: 'd3-vote',
                items: [
                  { label: 'Presentation Q&amp;A', text: 'answering probing and AST questions', icon: 'chat' },
                  { label: 'Synthesis', text: 'combining sources in speaking and writing', icon: 'link' },
                  { label: 'Listening notes', text: 'notes under headings, word limits', icon: 'pen' },
                  { label: 'Critical reading', text: 'limitations, assumptions, flexibility', icon: 'search' }
                ]
              },
              { type: 'do', n: 2, who: 'class', text: 'Tell your teacher your vote and your question. Your teacher will use them for the rest of the STAR moment.' }
            ]
          },
          {
            id: 'd4',
            short: 'Practice',
            minutes: 10,
            grouping: 'Class',
            title: 'Our STAR moment',
            goal: 'Work on what the class chose.',
            blocks: [
              { type: 'do', n: 1, who: 'class', text: 'Your teacher works with the class on the most popular need. Take notes below.' },
              { type: 'fields', id: 'd4-f', fields: [{ id: 'd4-notes', label: 'What I learned / what I will do now', rows: 3 }] },
              { type: 'teacher', text: 'Use the class vote and questions to choose the focus. Many students will want Q&amp;A practice before Friday’s Interactive Presentation (day 2): try a quick round of probing and AST questions in pairs, using the Follow-up Questions sheet.' },
              { type: 'download', id: 'ip-questions', note: 'For Q&amp;A practice before Friday.' }
            ]
          }
        ]
      }
    ],
    glossary: [
      ['greenwashing', 'making a product or company look more environmentally friendly than it really is', 'Vague terms are a common greenwashing tactic.'],
      ['garment', 'a piece of clothing', 'Each garment should show what it is made of.'],
      ['ACCC', 'Australian Competition and Consumer Commission: the agency that protects consumers in Australia', 'The ACCC checked green claims online.'],
      ['compromised', 'made weaker or less trustworthy', 'Consumer trust is compromised.'],
      ['the Wild West', 'a situation with no rules or control', 'It’s the Wild West in terms of what brands can get away with.'],
      ['vague', 'not clear or exact', '“Eco-friendly” is a vague term.'],
      ['go under', 'to fail and close (a business)', 'Many small brands went under.'],
      ['third party certification', 'an independent check of a claim, with a certificate or label', 'Look for third party certification.'],
      ['circularity', 'keeping materials and products in use for as long as possible', 'Design for circularity starts with the designer.'],
      ['flexibility (in thinking)', 'being willing to change your view when you hear new evidence', 'Show flexibility in the discussion.'],
      ['synthesise', 'to combine ideas from several sources into one new understanding', 'Synthesise ideas from Texts A, B and C.'],
      ['overstate', 'to say something is bigger or better than it really is', 'Brands overstate their green efforts.'],
      ['compounded by', 'made worse by', 'The problem is compounded by weak rules.'],
      ['systemic', 'affecting the whole system, not just one part', 'Greenwashing is a systemic issue.'],
      ['hazardous', 'dangerous', 'Some dyes are hazardous substances.'],
      ['undermine', 'to make something weaker, often gradually', 'Greenwashing undermines trust.']
    ]
  };
})();
