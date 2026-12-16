/* DEC10 · Week 7 · Day 4 (Thursday) — Greenwashing: listen, combine, stay flexible.
   Built from the Week 7 Teacher's Book, ordered by the revised weekly map (each Day page holds what is TAUGHT that weekday).
   Taught on THURSDAY: W7 D2. 4A Listening to speak (120 min) · W7 D2. 5A Mediation (90 min) · W7 D2. 6A STAR moment (30 min).
   Texts: ABC News (2023) transcript "abcgreen" (Text B), Giraldi et al. (2024) "giraldi" (Text A), Adamkiewicz et al. (2022) "adamk" (Text C)
   in sources.js — never changed here. The TB "after class" Yoodli sign-up (5A) was moved to Monday, because Tuesday's 10A uses it.
   Answers the Teacher's Book does not give are marked "Suggested". Activity ids are the keys of saved work — never rename them. */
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
      /* ═══════════════════════════════ 4A LISTENING TO SPEAK ═══════════════════════════════ */
      {
        id: 'listening',
        number: '01',
        code: '4A',
        minutes: 120,
        tone: 'teal',
        art: 'listening',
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
            title: 'Warmer',
            goal: 'Discuss two or three of the EU Textile Strategy’s actions.',
            blocks: [
              { type: 'do', n: 1, who: 'pair', text: 'On Monday we looked at the EU’s Textile Strategy. See the points listed below. In pairs, share your ideas about <b>2 or 3</b> of the action points.' },
              {
                type: 'cards',
                title: 'EU Textile Strategy – actions',
                numbered: true,
                items: [
                  { text: 'Set design requirements for textiles to make them last longer, easier to repair and recycle, as well as requirements on minimum recycled content' },
                  { text: 'Introduce clearer information and a Digital Product Passport' },
                  { text: 'Reverse overproduction and overconsumption, and discourage the destruction of unsold or returned textiles' },
                  { text: 'Address the unintentional release of microplastics from synthetic textiles' },
                  { text: 'Tackle greenwashing to empower consumers and raise awareness about sustainable fashion' },
                  { text: 'Incentivise circular business models, including reuse and repair sectors' }
                ]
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
              { type: 'do', n: 2, who: 'class', text: 'Share your ideas with the rest of the class.' },
              { type: 'teacher', text: 'If students are struggling to think of examples, share the examples of <b>Burberry and Gucci</b> being caught and fined for burning unsold stock. They did this to ensure ‘exclusivity’ and ‘quality’ of their brand name (action 3).' }
            ]
          },
          /* ───────── a2 · Vocabulary (10) ───────── */
          {
            id: 'a2',
            short: 'Key words',
            minutes: 10,
            grouping: 'Pair',
            title: 'Vocabulary',
            goal: 'Check eight words and names from the video before you listen.',
            blocks: [
              { type: 'do', n: 1, who: 'pair', text: 'You will watch a short video called <b>“How to spot ‘greenwashing’ terms in fashion, food and cosmetics”</b> — a news segment on ABC News. Before you listen, check the meaning of these words and phrases. Guess, then turn the cards.' },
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
                type: 'match',
                id: 'a2-match',
                title: 'Quick check',
                left: ['vague terms', 'third party certification', 'the Wild West', 'went under'],
                right: ['words with no clear, exact meaning', 'an independent check of a claim', 'a situation with no rules', 'failed and closed']
              }
            ]
          },
          /* ───────── a3 · Listening for gist (5) ───────── */
          {
            id: 'a3',
            short: 'Gist 0:00–0:52',
            minutes: 5,
            grouping: 'Alone',
            title: 'Listening for gist',
            goal: 'Listen to the first 52 seconds and find the focus.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Listen to this section only (<b>0 – 0:52</b>). What is the focus of this part?' },
              { type: 'listening', source: 'ABC News (2023)', title: 'How to spot “greenwashing” terms in fashion, food and cosmetics', videoId: 'H5ZLVjSpMpU', audio: '', start: 0, clip: 'play 0:00–0:52 · speed 0.95', transcripts: [['abcgreen', 'Transcript']] },
              { type: 'fields', id: 'a3-f', fields: [{ id: 'a3-gist', label: 'The focus of this part is …', rows: 2 }] },
              { type: 'teacher', text: '<b>Important:</b> play the video at custom speed <b>0.95</b>. You might adjust the speed to 0.85/0.9/0.95 depending on your class.' }
            ],
            answers: { title: 'Sample answer (Teacher’s Book)', items: [['Focus', 'Different types of consumers. Those who are willing to pay more for sustainably produced products and those for whom the lower price point is the main consideration.']] }
          },
          /* ───────── a4 · Listening for detail (10) ───────── */
          {
            id: 'a4',
            short: 'Detail notes',
            minutes: 10,
            grouping: 'Alone',
            title: 'Listening for detail / note taking',
            goal: 'Watch the whole video and take notes under five headings.',
            blocks: [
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
              { type: 'teacher', text: 'Pause at <b>2 min 22 s</b> and at <b>5 min 06 s</b>. Students will use these notes in all their speaking tasks for the week, and the seminar group with fashion as their theme can also use them. Emphasise: in the assessment, notes are for the writing only.' }
            ]
          },
          /* ───────── a5 · Building understanding (25) ───────── */
          {
            id: 'a5',
            short: 'Questions 1–7',
            minutes: 25,
            grouping: 'Pair → Alone',
            title: 'Building Understanding',
            goal: 'Fill the gaps in your notes, then answer seven comprehension questions.',
            blocks: [
              {
                type: 'steps',
                items: [
                  { who: 'pair', text: 'Compare your notes with the person next to you. Identify any gaps in your understanding of the content presented in the video.' },
                  { who: 'class', text: 'Your teacher can play the video again — revisit and edit your notes during the second listening.' },
                  { who: 'alone', text: 'Now answer these listening comprehension questions. For the purposes of this lesson, you can refer to your notes.' }
                ]
              },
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
                type: 'quiz',
                id: 'a5-q67',
                title: 'Questions 6–7 · Choose the right answer',
                items: [
                  { q: 'Question 6 · In discussing current regulations, Andrew expresses', options: ['cautious optimism', 'concerns about costs', 'frustration and disbelief', 'lack of hope'], answer: 'frustration and disbelief', why: 'Suggested: “We need to have government regulations in this space, and I’m surprised there’s not more, to be honest.”' },
                  { q: 'Question 7 · What is Lucienne’s overall message?', options: ['people need more education in fashion science', 'companies must change their marketing approach', 'consumers should be proactive, but supported by regulation', 'it’s primarily the consumer’s responsibility to take action'], answer: 'consumers should be proactive, but supported by regulation', why: 'Suggested: consumers should look for specific claims, but “I don’t believe that the onus should be on the consumer … let’s put some regulations in place.”' }
                ]
              },
              { type: 'tip', text: '<b>Word limits:</b> “good for the environment” is in the video, but it has <b>4 words</b>. In the assessment, an answer over the limit is wrong — even if the meaning is right.' }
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
            title: 'Language focus: Building an argument and persuasion',
            goal: 'Analyse how the speakers build an argument and persuade — and say it in a more academic way.',
            blocks: [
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
              { type: 'teacher', text: 'TB: 25 minutes for the Language focus — leave more time for “Language in use”. Draw attention to differences between spoken and written language, and point out the function of “As Andrew was saying” (referring to another speaker).' }
            ]
          },
          /* ───────── a7 · Language in use (15) ───────── */
          {
            id: 'a7',
            short: 'Use the stems',
            minutes: 15,
            grouping: 'Groups',
            title: 'Language in use',
            goal: 'Discuss sustainable fashion using language from the video and the stems.',
            blocks: [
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
              }
            ]
          },
          /* ───────── a8 · Criticality (30) ───────── */
          {
            id: 'a8',
            short: 'Stay flexible',
            minutes: 30,
            grouping: 'Groups',
            title: 'Criticality',
            goal: 'Show flexibility while you discuss solutions and challenges for design for circularity.',
            blocks: [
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
                type: 'language',
                title: 'Examples of language for showing flexibility',
                groups: [
                  { label: 'Acknowledging alternative views', phrases: ['While one might argue that..., it is also worth considering that...', 'Another perspective to take into account is...', 'Although initially it seems..., upon further consideration...'] },
                  { label: 'Hedging', phrases: ['It could be argued that...', 'There appears to be evidence suggesting...', 'This may imply that..., but it could also indicate...'] },
                  { label: 'Open to revision', phrases: ['Initially, I thought..., but after reviewing the evidence...', 'The data presented was quite convincing, but I am open to revisiting my position if new information arises.', 'Given the latest data, I might reconsider my position.'] },
                  { label: 'Questioning assumptions', phrases: ['Is it possible that we are overlooking a key factor in this argument?', 'What assumptions underlie this claim, and are they valid in this context?'] }
                ]
              },
              { type: 'do', n: 1, who: 'group', text: '<b>Activity 1.</b> Look at the diagram below. What does it show?' },
              { type: 'figure', src: A + 'd4-circularity.svg', size: 'wide', alt: 'Design for circularity: a circular diagram with six stakeholders around the edge — fashion brands / designers, user / consumer, policy, textile collection and sorting, fibre manufacturers, and material suppliers. For each stakeholder there are possible solutions and almost as many challenges.', caption: 'Design for circularity: stakeholders, solutions and challenges.' },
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
                type: 'scale',
                id: 'a8-scale',
                title: 'Before and after',
                statement: 'Consumers have the most power to make fashion sustainable.',
                ends: ['Strongly disagree', 'Strongly agree']
              },
              { type: 'fields', id: 'a8-f', fields: [{ id: 'a8-change', label: 'Did your view change after the discussion? Use one flexibility phrase.', rows: 2, placeholder: 'Initially, I thought …, but after listening to …, I …' }] },
              { type: 'teacher', text: 'The focus is for students to see that for each stakeholder there are possible solutions, but almost the same number of, if not more, challenges. Students should express flexibility / acknowledge the challenges using the language provided. You may wish to assign only <b>one section</b> of the diagram per group (e.g. material suppliers, fashion brands and designers, users/consumers). The Circular Economy is covered in more detail in Week 8.' }
            ],
            answers: {
              title: 'Answer (Teacher’s Book)',
              items: [['What does the diagram show?', 'The diagram outlines solutions and challenges in the process of creating a more sustainable approach to design, which focuses on circularity. It also shows a range of stakeholders. (Circular economy: reusing, repairing, refurbishing and recycling existing materials and products as long as possible.)']]
            }
          }
        ]
      },
      /* ═══════════════════════════════ 5A MEDIATION ═══════════════════════════════ */
      {
        id: 'mediation',
        number: '02',
        code: '5A',
        minutes: 90,
        tone: 'green',
        art: 'critical',
        title: 'Mediation',
        subtitle: 'Synthesise three sources on greenwashing',
        outcome: 'You identify the key steps needed for effective synthesis, extract main ideas in a text and take detailed notes, identify and synthesise ideas across multiple sources, and draw on ideas from multiple sources to support your position in a discussion.',
        activities: [
          {
            id: 'b1',
            short: 'Key concepts',
            minutes: 10,
            grouping: 'Pair',
            title: 'Recap · Activity 1 Revising Key Concepts',
            goal: 'Explain eight key concepts in your own words.',
            blocks: [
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
              { type: 'teacher', text: 'Recap = 25 min in the TB (b1 + b2). Depending on how you’re going with time, you may wish to skip this activity.' }
            ]
          },
          {
            id: 'b2',
            short: 'Synthesis steps',
            minutes: 15,
            grouping: 'Alone → Pair',
            title: 'Activity 2 Revising Academic Skills',
            goal: 'Match the key steps for effective synthesis with their explanations.',
            blocks: [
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
            title: 'Reading for gist',
            goal: 'Read Text C once only and answer two questions.',
            blocks: [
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
            title: 'Reading for detail / note-taking',
            goal: 'Read Text C again and take notes in three columns.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Read the text again and take notes in the note-taking grid.' },
              { type: 'sources', ids: ['adamk'] },
              { type: 'table', id: 'b4-tab', title: 'Note-taking grid · Text C', columns: ['Environmental and Social Impact of the Fashion Industry', 'Sustainable Practices / Greenwashing', 'Consumer Behavior and Regulation'], rows: 5 }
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
            title: 'Building understanding across texts',
            goal: 'Find which ideas come from which texts — then draw conclusions.',
            blocks: [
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
              { type: 'do', n: 2, who: 'alone', text: 'Having read the three texts, a student has made the following conclusions. Complete the conclusions by choosing the best option.' },
              {
                type: 'quiz',
                id: 'b5-q67',
                title: 'Questions 6–7 · Conclusions',
                items: [
                  { q: '6. The sustainability initiatives in the fashion industry', options: ['focus on increasing the durability and recyclability of textiles.', 'are slow because of complex green technologies.', 'have been widely implemented, but with some resistance.', 'are inadequately addressed through single eco-friendly lines.'], answer: 'focus on increasing the durability and recyclability of textiles.', why: 'Suggested: A — e.g. the EU Textile Strategy (Text A) and recycling and circular economy initiatives (Text C).' },
                  { q: '7. The adoption of circular economy principles in the fashion industry', options: ['is driven by consumer demand for lower prices.', 'has been implemented by exclusive fashion brands.', 'is difficult because of intricate recycling processes.', 'is currently more prevalent in developed countries.'], answer: 'is difficult because of intricate recycling processes.', why: 'Suggested: C — textile waste is hard to manage and recycle (Texts A and C).' }
                ]
              }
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
            title: 'Synthesizing',
            goal: 'Use ideas from all three texts to support your position in a short discussion.',
            blocks: [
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
              { type: 'do', n: 2, who: 'group', text: '<b>Discuss (10 minutes)</b> in small groups. Each person gives their stance with evidence from at least <b>two sources</b>. Respond to each other’s ideas.' },
              { type: 'teacher', text: 'Students already have notes and have just answered questions across all three texts. Suggestion: 10 min prep and 10 min discussion.' }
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
