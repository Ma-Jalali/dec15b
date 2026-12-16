/* DEC10 · Week 7 · Day 1 (Monday) — Fashion: read it, question it.
   Built from the Week 7 Teacher's Book, ordered by the revised weekly map (each Day page holds what is TAUGHT that weekday).
   Taught on MONDAY: W7 D1. 1A Reading to speak (190 min) · W7 D1. 2A Interactive Discussion individual questions practice (30 min).
   After class (homework for Tuesday):
     3A Interactive Presentation practice video set-up — not on the revised map, but Tuesday's 10A needs the videos
        ("Your video must be uploaded before class on Day 3"; Day 3 is now Tuesday), so it is set as Monday homework.
     7A AST: Digital literacy and AI: Critical engagement with AI-generated output Homework — the map shows it after class on
        Tuesday (cell not updated when D2 and D3 swapped), but its follow-up 8A is taught on Tuesday, so it is set here.
     The Yoodli sign-up (TB: after 5A) is also moved here: Tuesday's 10A uses it.
   Texts: Giraldi et al. (2024) "giraldi" and Pucker (2022) "pucker" in sources.js — never changed here.
   Answers the Teacher's Book does not give are marked "Suggested". Activity ids are the keys of saved work — never rename them. */
(function () {
  const A = 'dec10/assets/week7/';

  /* Peer and Teacher Presentation Feedback Tool, without Question & Answer (TB 3A: self-evaluation “excluding the last section”) */
  const TOOL_NO_QA = [
    { label: 'CONTENT DELIVERY', items: ['The problem was clearly stated.', 'The cause/s were clearly stated.', 'Evidence for the cause/s was given.', 'The effect/s were clearly stated.', 'Evidence for the effect/s was given.', 'A solution was clearly stated.', 'Solution was evaluated.'] },
    { label: 'Structure & Coherence', items: ['We could follow the presentation easily: the ideas were clearly and logically connected.', 'Each group member’s turn flowed naturally and logically from the previous member.', 'Each group member’s contribution was equal in time and content.', 'Visuals were consistent for each group member and across all group members.'] },
    { label: 'Engagement', items: ['Body language and eye contact engaged the audience.', 'Visuals were clear and helped the audience understand the main ideas.', 'The presenters engaged the audience.'] },
    { label: 'FLUENCY and PRONUNCIATION', items: ['Pronunciation was clear and could be easily understood.', 'We could hear the presenters using chunking, pausing and stress in their language.', 'We could hear the presenters using intonation in their speaking (speaking was not ‘flat’).'] },
    { label: 'LANGUAGE USE', items: ['The grammar used was largely accurate and we could understand the meaning.', 'The vocabulary used was largely accurate and we could understand the meaning.', 'We could hear functional language (EG evaluating; explaining cause /effect; explaining problem)'] }
  ];

  window.DEC15_LESSON = {
    id: 'd10w7d1',
    week: 7,
    day: 1,
    title: 'Fashion: read it, question it',
    duration: 'About 3½ hours + homework',
    question: 'Can fashion ever be truly sustainable — and who should make it happen?',
    questionKind: 'Focus question',
    questionLabel: 'This week’s topic · sustainable fashion · Interactive Presentation week',
    journey: 'Talk about famous fashion brands, watch a short EU video, then read “Fashion, consumption and sustainability” for gist and detail. Learn six sentence stems that make an argument persuasive and use them to present data from an EU infographic. Then read an authentic Harvard Business Review article and find the limits in its argument — and practise Interactive Discussion individual questions. After class: film your practice Interactive Presentation and prepare for Tuesday’s AI discussion.',
    image: A + 'hero-d10w7d1.svg',
    imageAlt: 'Illustration: a clothes rail with colourful T-shirts, a dress and a jacket. A big magnifying glass looks at a swing tag that says “100% sustainable?”. On the left, an open reading with highlighted lines and a note “fact or opinion?”. On the right, a pile of thrown-away clothes and a Digital Product Passport label with a QR code.',
    finish: { title: 'Tuesday', text: 'Bring your 7A notes on AI, and make sure your group’s practice video is on the Canvas Discussion Board before class.' },
    goalShort: 'your Interactive Presentation (Wednesday or Friday) and the Interactive Discussion (Week 10)',
    sections: [
      /* ═══════════════════════════════ 1A READING TO SPEAK ═══════════════════════════════ */
      {
        id: 'reading',
        number: '01',
        code: '1A',
        minutes: 190,
        tone: 'teal',
        art: 'reading',
        title: 'Reading to speak',
        subtitle: 'Fashion, consumption and sustainability',
        outcome: 'You identify key ideas from a text and take detailed notes, answer comprehension questions that need higher-order thinking, use persuasive language to present data from an infographic, and identify and explain the limitations in arguments.',
        activities: [
          /* ───────── a1 · Warmer (20) ───────── */
          {
            id: 'a1',
            short: 'Brands & a video',
            minutes: 20,
            grouping: 'Pairs → Class',
            title: 'Warmer',
            goal: 'Talk about six fashion brands and watch a short European Commission video on the EU Textile Strategy.',
            blocks: [
              {
                type: 'key',
                title: 'This week',
                points: [
                  'Week 7 is about <b>sustainable fashion</b>. It is also your <b>Interactive Presentation</b> week (Wednesday and Friday).',
                  'Today you read, take notes, learn persuasive language and question an author’s argument. You will use all of this when you <b>speak</b>: in your presentation Q&amp;A and in the Interactive Discussion (Week 10).'
                ]
              },
              { type: 'do', n: 1, who: 'pair', text: '<b>Part 1 (8 minutes).</b> Look at the six brands. Do you know them? Talk about each one with your partner.' },
              {
                type: 'cards',
                title: 'Do you recognise these brands?',
                items: [
                  { label: 'Veja', text: 'Sneakers' },
                  { label: 'H&amp;M', text: 'High-street clothing' },
                  { label: 'Uniqlo', text: 'Everyday basics' },
                  { label: 'Burberry', text: 'Luxury fashion' },
                  { label: 'Balenciaga', text: 'Luxury fashion' },
                  { label: 'Shein', text: 'Online ultra-fast fashion' }
                ]
              },
              {
                type: 'talk',
                title: 'Talk about each company',
                prompts: [
                  'What do you know about each company (e.g. customer base, popularity, price point)?',
                  'Based on what you already know, would you classify these companies as examples of ‘sustainable fashion’? Why / Why not?'
                ]
              },
              {
                type: 'language',
                title: 'Useful language',
                groups: [
                  { label: 'What you know', phrases: ['As far as I know, … is popular with …', 'Their clothes are quite cheap / expensive.', 'I’ve bought something from … — the quality was …'] },
                  { label: 'Sustainable or not?', phrases: ['I wouldn’t call … sustainable, because …', 'I’m not sure. They say …, but I don’t know if it’s true.', 'It’s probably more sustainable than …, because …'] }
                ]
              },
              { type: 'do', n: 2, who: 'pair', text: '<b>Part 2 · Before you watch.</b> Discuss what these words mean. Guess first, then turn the cards. Look up any words you still do not know.' },
              {
                type: 'flip',
                title: 'Four words from the video',
                hint: 'Guess, then turn the card.',
                items: [
                  { front: 'incineration', back: 'burning waste until it is destroyed. “Less <b>incineration</b> and use of landfills.”' },
                  { front: 'pioneering (in ‘pioneering strategy’)', back: 'the first of its kind; leading the way with new ideas.' },
                  { front: 'recyclable and recycled', back: '<b>recyclable</b> = can be made into something new later · <b>recycled</b> = has already been made from used material.' },
                  { front: 'resilient (in ‘resilient sector’)', back: 'strong enough to deal with problems and recover quickly.' }
                ]
              },
              { type: 'do', n: 3, who: 'alone', text: '<b>While you watch</b>, answer the question below. The video is short — it is an introduction to the topic, so you do not need every detail.' },
              { type: 'listening', source: 'European Commission (YouTube)', title: 'EU Textile Strategy', videoId: 'yieU6XOkl6U', audio: '', start: 0, clip: 'the whole video', transcripts: [] },
              {
                type: 'fields',
                id: 'a1-f',
                fields: [
                  { id: 'a1-prob', label: 'What is the problem the speaker describes?', rows: 2, placeholder: 'The problem is that …' },
                  { id: 'a1-sol', label: 'What solution does he offer?', rows: 2, placeholder: 'He suggests …' }
                ]
              },
              { type: 'do', n: 4, who: 'pair', text: '<b>After you watch.</b> The video mentions a <b>digital product passport</b>. Discuss what this could be and suggest ways in which a digital product passport could be implemented.' },
              { type: 'fields', id: 'a1-dpp', fields: [{ id: 'a1-pass', label: 'A digital product passport could be … It could be implemented by …', rows: 3, placeholder: 'e.g. a QR code on the label that shows …' }] },
              {
                type: 'teacher',
                text: '<b>Keep the warmer to 20 minutes</b> (TB): about 8 for the brands, 12 for the video. The video is an intro to the topic — no detailed analysis. The TB shows the six logos; the page names the brands instead. Possible answers to the passport question: a QR code or chip in the label that shows where the fibres come from, where the garment was made, what it is made of and how to repair or recycle it.'
              }
            ],
            answers: {
              title: 'Suggested answers',
              items: [
                ['Problem', 'Suggested: textiles are often used for a short time and then thrown away, burned or sent to landfill; production and waste harm the environment.'],
                ['Solution', 'Suggested: the EU Textile Strategy — clothes that last longer and can be repaired and recycled, clearer information (a Digital Product Passport), less overproduction and a stronger, more sustainable textile sector.'],
                ['Digital product passport', 'Suggested: digital information about a product (e.g. through a QR code on the label): its materials, origin, production, repair and recycling. Brands would have to add it to every product sold in the EU.']
              ]
            }
          },
          /* ───────── a2 · Vocabulary (10) ───────── */
          {
            id: 'a2',
            short: 'Key words',
            minutes: 10,
            grouping: 'Alone → Pair',
            title: 'Vocabulary',
            goal: 'Check the meaning of seven words and concepts before you read.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Read the short story about Mia. Guess the meaning of each word in <b>bold</b> from the sentence around it.' },
              {
                type: 'text',
                title: 'Mia changes her mind about clothes',
                text: 'In her first year at university, Mia bought new clothes every month. Then she joined a student club with a strong <b>social commitment</b> to the environment, and her <b>mindset</b> changed: she started to ask where her clothes came from. She learnt that the <b>value chain</b> of one T-shirt goes from cotton farms to factories, ships, shops and, finally, rubbish bins. She also saw how some adverts <b>distort</b> the truth by showing green fields next to cheap clothes. Buying cheap clothes every month only leads to the <b>perpetuation</b> of bad habits. Luckily, second-hand shopping is <b>gaining momentum</b> on her campus, and the university now <b>incentivises</b> students to swap clothes by giving them free coffee vouchers.'
              },
              { type: 'do', n: 2, who: 'pair', text: 'Match each word to its meaning. Then check with a partner.' },
              {
                type: 'match',
                id: 'a2-match',
                title: 'Match the words to their meanings',
                hint: 'Tap a word, then its meaning.',
                left: ['perpetuation', 'distort (v.)', 'gaining momentum', 'social commitment', 'mindset', 'value chain', 'incentivise'],
                right: [
                  'making something (often bad) continue for a long time',
                  'to change information so that it is no longer true or accurate',
                  'becoming stronger, more popular or faster',
                  'a promise or duty to help society and people',
                  'a person’s way of thinking; their attitudes',
                  'all the steps a product goes through, from raw materials to the customer and beyond',
                  'to encourage someone to do something by giving them a reward'
                ]
              },
              {
                type: 'language',
                title: 'Word families and collocations',
                tabs: false,
                groups: [
                  { label: 'Word family', phrases: ['perpetuate (v.) → <b>perpetuation</b> (n.)', 'distort (v.) → <b>distortion</b> (n.)', 'incentive (n.) → <b>incentivise</b> (v.)', 'commit (v.) → <b>commitment</b> (n.) → committed (adj.)'] },
                  { label: 'Collocations', phrases: ['<b>gain / lose</b> momentum', 'a <b>change in</b> mindset · a <b>new</b> mindset', '<b>across</b> the whole value chain', '<b>distort</b> the truth / the facts'] }
                ]
              }
            ]
          },
          /* ───────── a3 · Reading for gist (15) ───────── */
          {
            id: 'a3',
            short: 'Gist: A & B',
            minutes: 15,
            grouping: 'Alone → Pair',
            title: 'Reading for gist',
            goal: 'Find the key ideas in paragraphs A and B — the basis for any discussion on sustainable fashion.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Spend a couple of minutes reading <b>paragraphs A and B</b>. These paragraphs introduce key ideas needed as a basis for any discussion on sustainable fashion.' },
              { type: 'sources', ids: ['giraldi'] },
              { type: 'passage', id: 'a3-pa', title: 'Paragraph A · Giraldi et al. (2024)', text: 'A. Consumption is one of the main drivers of the world economy, yet there is substantial evidence that it continues to impact the health of the planet. In recent years, the fast fashion phenomenon has emerged as a central issue connected to sustainability, positioning it as the second most environmentally damaging industry after oil (Bailey et al., 2022). A major global challenge is the growing amount of textile waste, as most clothing ends up in landfills. This happens even though many textile products could be recycled or reused.' },
              { type: 'passage', id: 'a3-pb', title: 'Paragraph B · Giraldi et al. (2024)', text: 'B. Many consumers are not fully aware of how unsustainable the fashion industry is. This is often due to poor or unclear messages from brands about how their clothes are made. This includes where the raw materials come from, how the clothes are produced, and how they are transported and thrown away. It is imperative to consider, too, the effect of greenwashing practices in this process. Some companies try to look more sustainable than they really are. This makes the problem worse (Peña et al., 2023), because greenwashing confuses the public and may distort how seriously people view environmental problems. This leads to the perpetuation of harmful production and consumption habits.' },
              { type: 'do', n: 2, who: 'alone', text: 'What are the key ideas presented in these two paragraphs? Write them in bullet form. Use symbols and short notes.' },
              {
                type: 'fields',
                id: 'a3-f',
                fields: [
                  { id: 'a3-a', label: 'Paragraph A: key ideas', rows: 3, placeholder: '• consumption → economy, BUT …' },
                  { id: 'a3-b', label: 'Paragraph B: key ideas', rows: 3, placeholder: '• consumers often unaware …' }
                ]
              },
              { type: 'do', n: 3, who: 'pair', text: 'Compare your bullets with a partner. Did you find the same key ideas? Then open the answers.' }
            ],
            answers: {
              title: 'Key ideas (Teacher’s Book)',
              items: [
                ['Paragraph A', '• Consumption drives the global economy, but with negative impacts on the environment.<br>• Fast fashion is a major sustainability issue. It is the second most environmentally harmful industry after oil.<br>• Textile waste is hard to manage. The biggest challenge: textiles put into landfills even though they could be recycled.'],
                ['Paragraph B', '• Consumers are often unaware just how unsustainable fashion is >> often because of poor or misleading brand communication about their processes.<br>• Greenwashing only makes matters worse – companies falsely present themselves as sustainable > this causes confusion.']
              ]
            }
          },
          /* ───────── a4 · Reading for detail / note-taking (25) ───────── */
          {
            id: 'a4',
            short: 'Detail notes',
            minutes: 25,
            grouping: 'Alone → Pair',
            title: 'Reading for detail / note taking',
            goal: 'Read the whole text again and take detailed notes in two columns.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Now, read the text again. Take notes in the table provided. Trends are mostly in paragraphs <b>D–F</b>; the EU Textile Strategy is in paragraph <b>G</b>.' },
              { type: 'sources', ids: ['giraldi'] },
              {
                type: 'table',
                id: 'a4-tab',
                title: 'My notes · Fashion, consumption and sustainability',
                columns: ['Trends (in clothing and consumption)', 'EU Textile strategy'],
                rows: 5
              },
              { type: 'tip', text: '<b>Notes, not sentences.</b> Use symbols (→ = cause/result, ↑ ↓, ≠) and short forms. Split the EU Strategy column into <b>aims</b> and <b>planned actions</b>.' },
              { type: 'do', n: 2, who: 'pair', text: 'Compare your notes with a partner. Add anything you missed. Then check the sample notes.' }
            ],
            answers: {
              title: 'Sample notes (Teacher’s Book)',
              items: [
                ['Trends (clothing and consumption)', '• Fast fashion plays a significant role in the industry by releasing multiple new collections each year at low prices, often linked to exploitative practices.<br>• Clothing has served as a channel of communication, reflecting social values like inclusion and diversity since the 1960s.<br>• New generational dynamics and digital technology are shifting consumption patterns towards more eco-friendly practices.'],
                ['EU Textile Strategy', '• to overhaul the textile industry to create a sustainable ecosystem by the end of this decade.<br>• Key objectives: ensuring all textile products on the EU market are durable, repairable, and recyclable; free from hazardous substances; and produced in a way that respects social rights and the environment.<br>• promoting the use of long-lasting, high-quality, and affordable textiles<br>• promoting profitable reuse and repair services to become widely available<br>• aiming for minimal incineration and landfilling.'],
                ['Planned actions', '• setting design requirements to extend the lifecycle of textiles<br>• introducing a Digital Product Passport<br>• discouraging overproduction and the destruction of unsold or returned textiles<br>• addressing the release of microplastics from synthetic textiles<br>• combating greenwashing<br>• giving incentives to companies with a circular business model.']
              ]
            }
          },
          /* ───────── a5 · Building understanding (15) ───────── */
          {
            id: 'a5',
            short: 'Questions 1–6',
            minutes: 15,
            grouping: 'Alone → Pair',
            title: 'Building Understanding',
            goal: 'Answer questions that need you to combine ideas from paragraphs B, D, E and F.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Answer these questions based on information from <b>Paragraphs B, D, E and F</b>.' },
              { type: 'sources', ids: ['giraldi'] },
              {
                type: 'quiz',
                id: 'a5-q1',
                title: 'Question 1 · Choose the best option',
                items: [
                  {
                    q: 'Based on the information presented in paragraphs B and D, we can conclude that consumers',
                    options: ['often speak out against exploitative and unsustainable practices in fashion.', 'are largely uninformed about the unsustainability of fast fashion.', 'support sustainability, but greenwashing and low prices make it harder for them.', 'actively prioritise lower price points and new designs over the environment.'],
                    answer: 'support sustainability, but greenwashing and low prices make it harder for them.',
                    why: 'You need <b>both</b> paragraphs: B (greenwashing confuses the public) + D (very low prices influence choices). Option b is only partly true (“not fully aware” ≠ “largely uninformed”); a and d are not in the text.'
                  }
                ]
              },
              { type: 'do', n: 2, who: 'alone', text: '<b>Questions 2–6.</b> Based on the information in Paragraphs E and F, complete these “student notes”. Choose the right answer from the list. There are <b>two extra options</b>.' },
              {
                type: 'cloze',
                id: 'a5-cl',
                title: 'Questions 2–6 · Complete the student notes (gap 1 = Question 2)',
                options: [
                  ['legislation', 'advancements', 'sociology', 'hopes and ideas', 'attitudes', 'inclusivity', 'urgent demand'],
                  ['legislation', 'advancements', 'sociology', 'hopes and ideas', 'attitudes', 'inclusivity', 'urgent demand'],
                  ['legislation', 'advancements', 'sociology', 'hopes and ideas', 'attitudes', 'inclusivity', 'urgent demand'],
                  ['legislation', 'advancements', 'sociology', 'hopes and ideas', 'attitudes', 'inclusivity', 'urgent demand'],
                  ['legislation', 'advancements', 'sociology', 'hopes and ideas', 'attitudes', 'inclusivity', 'urgent demand']
                ],
                text: 'Since the 1960s, clothing has functioned as a tool for communicating {{1}}. It was also a medium of expressing attitudes. Today, values such as {{2}} are motivating some consumers to choose some brands over others. The modern fashion sector shows a shift in {{3}} towards fashion. These are largely driven by factors such as {{4}} in technology. The current fashion industry is being reshaped, creating {{5}} for more environmentally friendly practices.',
                answers: ['hopes and ideas', 'inclusivity', 'attitudes', 'advancements', 'urgent demand'],
                why: [
                  'Q2 · hopes and ideas — paragraph E: “to send messages, share ideas, and express their hopes”.',
                  'Q3 · inclusivity — paragraph E: “social values tied to inclusion”.',
                  'Q4 · attitudes — paragraph F: “a new mindset in society” (= a new way of thinking about fashion).',
                  'Q5 · advancements — paragraph F: “factors, such as digital technology”.',
                  'Q6 · urgent demand — paragraph F: “more pressure on the industry … The demand for change is growing.”'
                ]
              },
              { type: 'tip', text: '<b>Exam skill:</b> notes in a test often <b>paraphrase</b> the text (inclusion → inclusivity; mindset → attitudes). Look for the same <b>meaning</b>, not the same word. The two extra options (legislation, sociology) are distractors.' }
            ],
            answers: { title: 'Answers', items: [['1', 'C'], ['2', 'hopes and ideas'], ['3', 'inclusivity'], ['4', 'attitudes'], ['5', 'advancements'], ['6', 'urgent demand']] }
          },
          /* ───────── a6 · Language focus: persuasive language (20 of 35) ───────── */
          {
            id: 'a6',
            short: 'Persuasive stems',
            minutes: 10,
            grouping: 'Alone → Pair',
            title: 'Language Focus: Building an argument / Persuading',
            goal: 'Find the language writers use to build an argument and persuade — and learn six sentence stems you can reuse.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: '<b>Activity 1 Persuasive language.</b> Look at the sentences extracted from the text. Writers often use similar sentence structures to build / strengthen their argument or to persuade their readers. <b>Tap</b> the language the writers have used to do this.' },
              {
                type: 'spot',
                id: 'a6-spot',
                title: 'Find the persuasive language',
                hint: 'Tap the words that make each sentence stronger or more persuasive. There is one main phrase in each sentence.',
                label: 'Persuasive language',
                paras: [
                  '“… yet [[*there is substantial evidence that]] it continues to impact the health of the planet.”',
                  '“In recent years, the fast fashion phenomenon has emerged as [[a central issue]] connected to sustainability, [[*positioning it as the second most environmentally damaging industry after oil]] (Bailey et al., 2022).”',
                  '“[[*It is imperative to consider]], too, the effect of greenwashing practices in this process.”',
                  '“[[*The data is compelling]]: in 2018, the fashion industry was responsible for emitting 2.1 billion tons of greenhouse gasses, accounting for about 4% of worldwide emissions (Berg et al., 2020)—a process in which the spread of globalization has [[greatly exacerbated]] the issue (Diddi et al., 2019).”',
                  '“[[*A closer look reveals that]] this significantly low price point [[*likely comes from]] exploitative practices—exploiting people and the environment.”',
                  '“Initiatives like the EU Textile Strategy and actions by the United Nations [[*exemplify strategic approaches aimed at mitigating]] impacts of unsustainable practices in the fashion industry.”'
                ]
              },
              { type: 'group', title: 'Six stems for building an argument and persuading', label: 'Present', goal: 'Each stem does a job. Learn the job, the pattern and the examples — then practise.' },
              {
                type: 'rule',
                n: 1,
                title: 'Show that the evidence is strong',
                explain: 'Tell your listener that many sources or data support your point — before you give the point. It makes your claim sound <b>researched</b>, not just your opinion.',
                form: '“<b>There is substantial evidence to suggest that</b> …” · “<b>The evidence / data presented is</b> [compelling / convincing / alarming] …”',
                cols: ['Weak', 'Persuasive'],
                pairs: [
                  ['I think fast fashion is bad for the planet.', '<b>There is substantial evidence to suggest that</b> fast fashion harms the planet.'],
                  ['Lots of students skip breakfast, I guess.', '<b>The data is clear</b>: 40% of students in our survey skip breakfast.'],
                  ['Phones might be bad for sleep.', '<b>There is substantial evidence to suggest that</b> phone use at night reduces sleep quality.'],
                  ['Some numbers say clothes cause emissions.', '<b>The data presented is alarming</b>: fashion produces about 4% of worldwide emissions.']
                ],
                check: { q: 'Can you say “There is substantial evidence to suggest that …” if you have no source?', a: 'No. “Substantial evidence” promises data or research — give a source or a number after it.' }
              },
              {
                type: 'rule',
                n: 2,
                title: 'Rank it against something worse',
                explain: 'Compare your topic with a well-known, worse example. Your listener already knows the worse example is serious — so your topic suddenly sounds serious too.',
                form: '“<b>This positions</b> [topic] <b>as one of the most</b> [negative adjective] [category] <b>after</b> [well-known worse example].”',
                cols: ['Weak', 'Persuasive'],
                pairs: [
                  ['Fashion is quite bad for the environment.', 'Its emissions <b>position</b> fashion <b>as the second most</b> environmentally damaging industry <b>after</b> oil.'],
                  ['Plastic in the ocean is a big problem.', 'This <b>positions</b> plastic <b>as one of the most</b> serious threats to sea life <b>after</b> climate change.'],
                  ['Our city has a lot of traffic.', 'This <b>positions</b> our city <b>as one of the most</b> congested cities in the country <b>after</b> Sydney.']
                ],
                check: { q: 'Why does the writer say “after oil”?', a: 'Everyone knows oil is very damaging. Being “second after oil” makes fashion’s impact sound very serious.' }
              },
              {
                type: 'rule',
                n: 3,
                title: 'Say it is urgent and necessary',
                explain: '<b>Imperative</b> = extremely important; it must be done. Use it to tell the listener that something cannot be ignored.',
                form: '“<b>It is imperative to consider</b> …” · “<b>It is imperative that we consider</b> …” (that + subject + base verb)',
                cols: ['✗ Not correct / weak', '✓ Correct and persuasive'],
                pairs: [
                  ['We should maybe think about greenwashing too.', '<b>It is imperative to consider</b> the effect of greenwashing too.'],
                  ['It is imperative that we <b>considers</b> the costs.', 'It is imperative that we <b>consider</b> the costs.'],
                  ['It is imperative <b>considering</b> the workers.', 'It is imperative <b>to consider</b> the workers.'],
                  ['Think about the price as well.', '<b>It is imperative that</b> brands <b>explain</b> their prices.']
                ],
                check: { q: 'Which is correct: “It is imperative that the government acts” or “… that the government act”?', a: 'Formal academic English prefers the base verb: “that the government act”. (“acts” is common in everyday English.)' }
              },
              {
                type: 'rule',
                n: 4,
                title: 'Reveal a hidden cause',
                explain: 'Show that you looked carefully and found the real reason behind a fact. <b>likely</b> is a hedge: you are confident, but you do not claim 100%.',
                form: '“<b>A closer examination reveals that</b> [outcome] <b>likely stems from</b> [cause].”',
                cols: ['Weak', 'Persuasive'],
                pairs: [
                  ['Clothes are cheap because of bad stuff.', '<b>A closer examination reveals that</b> very low prices <b>likely stem from</b> exploitative practices.'],
                  ['People don’t trust green claims.', '<b>A closer examination reveals that</b> low consumer trust <b>likely stems from</b> the lack of regulation.'],
                  ['Students are tired in class.', '<b>A closer examination reveals that</b> tiredness <b>likely stems from</b> late-night phone use.']
                ],
                check: { q: 'In this stem, which comes first: the result or the cause?', a: 'The result (outcome) comes first; the cause comes after “stems from”.' }
              },
              {
                type: 'rule',
                n: 5,
                title: 'Show that solutions exist',
                explain: 'Name real initiatives as examples of a strategy. It shows that a solution is possible and gives your argument a positive, practical end.',
                form: '“<b>Initiatives such as</b> [initiatives] <b>exemplify strategic approaches aimed at mitigating</b> [the impacts of …] <b>in</b> [industry / sector].”',
                cols: ['Weak', 'Persuasive'],
                pairs: [
                  ['The EU is doing some things about clothes.', '<b>Initiatives such as</b> the EU Textile Strategy <b>exemplify strategic approaches aimed at mitigating</b> the impacts of fast fashion.'],
                  ['Some cities have bikes to help traffic.', '<b>Initiatives such as</b> city bike-share schemes <b>exemplify strategic approaches aimed at mitigating</b> congestion in urban transport.'],
                  ['Some cafés give a discount for your own cup.', '<b>Initiatives such as</b> reusable-cup discounts <b>exemplify strategic approaches aimed at mitigating</b> waste in the food sector.']
                ],
                check: { q: 'What does “mitigating” mean?', a: 'Making something bad less serious or less harmful. (Not removing it completely.)' }
              },
              {
                type: 'teacher',
                text: '<b>Timing (TB: 35 min for the whole Language Focus):</b> spot + stems 10 min (one rule card each: read the form, say one ✓ sentence aloud) → practice 10 min → Language in use 15 min. <b>Short on time?</b> Do only the “Find the mistake” quiz in the practice and go straight to Language in use. The TB stems are deliberately few — do not add more until all groups have practised these. If you make extra stems, use the same table format and share them with the DEC team.'
              }
            ],
            answers: {
              title: 'The language in each sentence',
              items: [
                ['1', '“there is substantial evidence that” — shows the claim is supported by evidence.'],
                ['2', '“positioning it as the second most environmentally damaging industry after oil” — ranks fashion against a well-known worse example.'],
                ['3', '“It is imperative to consider” — says something is urgent and necessary.'],
                ['4', '“The data is compelling” — says the evidence is strong (then gives the numbers).'],
                ['5', '“A closer look reveals that … likely comes from” — reveals a hidden cause (with a hedge, “likely”).'],
                ['6', '“exemplify strategic approaches aimed at mitigating” — presents initiatives as examples of solutions.']
              ]
            }
          },
          /* ───────── a7 · Practice (15) ───────── */
          {
            id: 'a7',
            short: 'Practise stems',
            minutes: 10,
            grouping: 'Alone → Pair',
            title: 'Practice: choose, complete, correct',
            goal: 'Recognise the right stem, complete it, then correct common mistakes.',
            blocks: [
              {
                type: 'toggle',
                ref: true,
                title: 'The six stems',
                blocks: [{ type: 'text', list: ['There is substantial evidence to suggest that …', 'This positions (topic/phenomenon) as one of the most (negative attribute) + (categories) after (well-known worse example)', 'It is imperative to consider … OR It is imperative that we consider …', 'The evidence / data presented is (adjective describing the strength or impact of the evidence).', 'A closer examination reveals that (specific characteristic or outcome) likely stems from (cause) …', 'Initiatives such as (specific initiatives) exemplify strategic approaches aimed at mitigating impacts of (specific issue or practice) in (specific industry or sector).'] }]
              },
              { type: 'do', n: 1, who: 'alone', text: '<b>Choose.</b> Which stem does the job best?' },
              {
                type: 'quiz',
                id: 'a7-q',
                title: 'Which stem fits?',
                items: [
                  { q: 'You want to show that many studies support your point about microplastics.', options: ['There is substantial evidence to suggest that …', 'It is imperative to consider …', 'Initiatives such as … exemplify …'], answer: 'There is substantial evidence to suggest that …', why: 'Stem 1: it signals strong evidence.' },
                  { q: 'You found the real reason why second-hand clothes are popular with students.', options: ['A closer examination reveals that … likely stems from …', 'This positions … as one of the most … after …', 'The data presented is compelling.'], answer: 'A closer examination reveals that … likely stems from …', why: 'Stem 4: it reveals a cause.' },
                  { q: 'You want your audience to see that a repair-café scheme is an example of a solution.', options: ['Initiatives such as … exemplify strategic approaches aimed at mitigating …', 'It is imperative that we consider …', 'There is substantial evidence to suggest that …'], answer: 'Initiatives such as … exemplify strategic approaches aimed at mitigating …', why: 'Stem 5: initiatives as examples of solutions.' },
                  { q: 'You compare textile waste with plastic waste, which everyone knows is a huge problem.', options: ['This positions … as one of the most … after …', 'A closer examination reveals that …', 'It is imperative to consider …'], answer: 'This positions … as one of the most … after …', why: 'Stem 2: rank against a well-known worse example.' },
                  { q: 'You want the audience to accept that workers’ rights cannot be ignored.', options: ['It is imperative to consider …', 'The data presented is compelling.', 'Initiatives such as … exemplify …'], answer: 'It is imperative to consider …', why: 'Stem 3: urgency and necessity.' }
                ]
              },
              { type: 'do', n: 2, who: 'alone', text: '<b>Complete.</b> Choose the missing word in each stem.' },
              {
                type: 'cloze',
                id: 'a7-cl',
                title: 'Complete the stems',
                list: true,
                options: [
                  ['substantial', 'imperative', 'strategic'],
                  ['positions', 'reveals', 'stems'],
                  ['to consider', 'considering', 'consider'],
                  ['compelling', 'compel', 'compelled'],
                  ['stems from', 'stems to', 'reveals from'],
                  ['mitigating', 'mitigate', 'mitigated']
                ],
                text: 'There is {{1}} evidence to suggest that most clothes are worn fewer than ten times.\nThis {{2}} textile waste as one of the most urgent environmental problems after plastic.\nIt is imperative {{3}} the people who make our clothes.\nThe data presented is {{4}}: about 4% of worldwide emissions come from fashion.\nA closer examination reveals that low trust likely {{5}} vague green claims.\nInitiatives such as clothes-swap events exemplify strategic approaches aimed at {{6}} waste in the fashion sector.',
                answers: ['substantial', 'positions', 'to consider', 'compelling', 'stems from', 'mitigating'],
                why: ['substantial evidence = a lot of strong evidence', 'positions X as … after …', 'imperative + to + base verb', 'an adjective after “is”: compelling = very convincing', 'stem from = come from / be caused by', 'aimed at + -ing']
              },
              { type: 'do', n: 3, who: 'pair', text: '<b>Find the mistake.</b> Each sentence has one mistake. Decide with your partner, then check.' },
              {
                type: 'quiz',
                id: 'a7-err',
                title: 'Which version is correct?',
                items: [
                  { q: 'There is substantial evidence …', options: ['There is substantial evidence to suggest that fast fashion harms workers.', 'There are substantial evidences to suggest that fast fashion harms workers.'], answer: 'There is substantial evidence to suggest that fast fashion harms workers.', why: '<b>evidence</b> is uncountable: no -s, and use “is”.' },
                  { q: 'It is imperative …', options: ['It is imperative that we considers the workers.', 'It is imperative that we consider the workers.'], answer: 'It is imperative that we consider the workers.', why: 'that + we + base verb (consider).' },
                  { q: 'A closer examination …', options: ['A closer examination reveals that waste likely stems from overproduction.', 'A closer examination reveals that waste likely stems by overproduction.'], answer: 'A closer examination reveals that waste likely stems from overproduction.', why: 'The preposition is always <b>from</b>: stem from.' },
                  { q: 'Initiatives such as …', options: ['Initiatives such as, repair cafés, exemplify strategic approaches.', 'Initiatives such as repair cafés exemplify strategic approaches.'], answer: 'Initiatives such as repair cafés exemplify strategic approaches.', why: 'No comma after <b>such as</b>.' },
                  { q: 'The data …', options: ['The data presented is compelling.', 'The data presented is compelled.'], answer: 'The data presented is compelling.', why: '<b>compelling</b> (-ing adjective) describes the data; “compelled” means forced.' }
                ]
              }
            ]
          },
          /* ───────── a8 · Language in use (20–25) ───────── */
          {
            id: 'a8',
            short: 'Present the data',
            minutes: 15,
            grouping: 'Pair',
            title: 'Language in use · Activity 1 Using persuasive language',
            goal: 'Use the stems to present data from the European Commission’s infographic on greenwashing.',
            blocks: [
              {
                type: 'key',
                title: 'The task',
                points: [
                  'Below are excerpts from the European Commission’s <b>infographic on “greenwashing”</b>. Tackling greenwashing is one focus of the EU’s Textile Strategy.',
                  'Work with a partner. <b>Each person focuses on one excerpt.</b> Take a few minutes to study your excerpt. Then use the sentence stems to <b>present the data</b> to your partner.'
                ]
              },
              {
                type: 'model',
                title: 'Example',
                text: '“<b>A closer examination reveals that</b> extremely low consumer trust in green claims <b>likely stems from</b> the current lack of regulation.”'
              },
              {
                type: 'tabs',
                title: 'Choose your excerpt',
                tabs: [
                  { label: 'Student A · Excerpt 1', blocks: [{ type: 'figure', src: A + 'd1-greenclaims-1.svg', size: 'wide', alt: 'Excerpt 1 of the European Commission infographic (22 March 2023): the Commission is proposing new rules to stop misleading environmental claims. Greenwashing, a problem for EU consumers: 53% of green claims on products and services give vague, misleading or unfounded information; 40% of claims have no supporting evidence; consumer trust in green claims is extremely low. Expected benefits for consumers and for businesses are listed.', caption: 'Excerpt 1 · Greenwashing: a problem for EU consumers' }] },
                  { label: 'Student B · Excerpt 2', blocks: [{ type: 'figure', src: A + 'd1-greenclaims-2.svg', size: 'wide', alt: 'Excerpt 2 of the European Commission infographic: key measures (common criteria to substantiate claims, clear requirements for labels, independent verification and support to SMEs); examples of green claims (packaging made of 30% recycled plastic; CO2 emissions halved compared to 2020); untrustworthy sustainability labels — half of green labels in the EU lack verification and some 230 labels are in use with very different transparency — resulting in consumer confusion, an uneven playing field and costs to businesses.', caption: 'Excerpt 2 · Key measures and untrustworthy labels' }] }
                ]
              },
              {
                type: 'toggle',
                ref: true,
                title: 'The six stems',
                blocks: [{ type: 'text', list: ['There is substantial evidence to suggest that …', 'This positions … as one of the most … after …', 'It is imperative to consider … / It is imperative that we consider …', 'The evidence / data presented is (compelling / alarming / convincing).', 'A closer examination reveals that … likely stems from …', 'Initiatives such as … exemplify strategic approaches aimed at mitigating impacts of … in …'] }]
              },
              { type: 'do', n: 1, who: 'alone', text: '<b>Prepare (5 minutes).</b> Write <b>three</b> sentences about your excerpt. Use a different stem in each one. The lights turn on when you use a stem.' },
              {
                type: 'detect',
                id: 'a8-dt',
                label: 'Persuasion studio',
                title: 'Present the data in three persuasive sentences',
                hint: 'Use at least three different stems. Include a number from the infographic in at least one sentence.',
                checks: [
                  { label: 'Substantial evidence', color: '#2f7d6b', any: ['substantial evidence'] },
                  { label: 'Positions … after', color: '#8a4f9e', any: ['position'] },
                  { label: 'Imperative', color: '#c4562f', any: ['imperative'] },
                  { label: 'Data is …', color: '#3a58a0', any: ['data is', 'data presented', 'evidence presented', 'evidence is', 'figures are'] },
                  { label: 'Closer examination', color: '#b07d12', any: ['closer examination', 'closer look', 'stems from', 'stem from'] },
                  { label: 'Initiatives such as', color: '#a3416a', any: ['initiatives such as', 'exemplify'] }
                ],
                items: [
                  {
                    task: 'My three sentences about the infographic:',
                    rows: 6,
                    placeholder: 'The data presented is alarming: 53% of green claims …',
                    model: 'Excerpt 1: The data presented is alarming: 53% of green claims on products and services give vague, misleading or unfounded information, and 40% have no supporting evidence at all. A closer examination reveals that extremely low consumer trust in green claims likely stems from the current lack of regulation. It is imperative that we consider new rules that allow consumers to make informed environmental choices.<br>Excerpt 2: There is substantial evidence to suggest that sustainability labels are not trustworthy: half of all green labels in the EU lack verification. It is imperative to consider the effect of having some 230 different labels, which results in consumer confusion and a lack of trust. Initiatives such as common criteria for environmental claims and independent verification exemplify strategic approaches aimed at mitigating the impacts of greenwashing in the fashion industry.'
                  }
                ]
              },
              { type: 'do', n: 2, who: 'pair', text: '<b>Present (2 × 2 minutes).</b> Present your excerpt to your partner <b>without reading</b> — look at your partner and use the numbers. Your partner listens and ticks the stems they hear. Then swap.' },
              { type: 'checklist', id: 'a8-check', title: 'Listener: which stems did you hear?', meter: true, items: ['substantial evidence', 'positions … as one of the most … after …', 'it is imperative to consider / that we consider', 'the data presented is …', 'a closer examination reveals … likely stems from …', 'initiatives such as … exemplify …'] },
              { type: 'tip', text: '<b>Use it again:</b> these stems work in your <b>Interactive Presentation</b> (Wednesday or Friday) — e.g. to present a statistic about your strategy, or to show that a solution exists.' }
            ]
          },
          /* ───────── a9 · Criticality: skim the text (25 of 70) ───────── */
          {
            id: 'a9',
            short: 'Read like a critic',
            minutes: 25,
            grouping: 'Alone → Pair',
            title: 'Criticality · Activity 1 Skim the text',
            goal: 'Learn seven ways to find limitations in an argument, then skim an authentic article and explain its key ideas.',
            blocks: [
              {
                type: 'key',
                title: 'Identifying limitations in an argument',
                points: [
                  'Critical reading involves many aspects, and this is a skill that takes time to develop. An important aspect of critical reading is <b>identifying limitations in the argument</b>.',
                  'At university you will read authentic research. You need to judge how strong an argument is <b>before</b> you use it in your own work.'
                ]
              },
              {
                type: 'flip',
                title: 'Seven tips to guide the process',
                hint: 'Read the name of each tip. What question would you ask? Then turn the card.',
                items: [
                  { front: 'Distinguishing Fact from Opinion', back: 'Is the writer clear about what is a fact and what is just their opinion? Facts can be proven; opinions are personal views. Does the argument separate them?' },
                  { front: 'Using Evidence to Support Arguments', back: 'Is there evidence to back up the argument? How strong is it? Are all the claims supported with facts, data, or examples? Beware of arguments that lack solid support.' },
                  { front: 'Evaluating Sample Size and Statistics', back: 'In research studies, check if the sample size is large enough and if the statistics are reliable. Small or poorly done studies can lead to weak conclusions.' },
                  { front: 'Identifying Unsupported Points', back: 'Are there any points without evidence? If so, are they common knowledge or widely accepted opinions? Unsupported points weaken the argument.' },
                  { front: 'Identifying Beliefs and Values', back: 'Does the writer’s argument reveal their personal beliefs or values? Are these openly discussed or hidden? Personal values can affect how an argument is presented.' },
                  { front: 'Questioning Assumptions', back: 'What assumptions has the writer made? Are they reasonable or biased? Check if the argument depends on unproven or hidden assumptions.' },
                  { front: 'Evaluating Conclusions', back: 'Are the conclusions reasonable based on the evidence given? If the evidence doesn’t lead logically to the conclusion, the argument may be flawed.' }
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: '<b>Read the article</b>, published in <i>Harvard Business Review</i>. The author is a professor of practice at The Fletcher School at Tufts University and was formerly the <b>chief operating officer of Timberland</b> (a fashion company). The article has been shortened, but the language has <b>not</b> been adapted. You can use digital devices to help you understand any vocabulary you find challenging.' },
              { type: 'sources', ids: ['pucker'] },
              { type: 'tip', text: '<b>Translation tools are OK here</b> — to understand the text overall. After that, go back to the <b>English</b> text for the group discussion.' },
              { type: 'do', n: 2, who: 'alone', text: '<b>Fact or opinion?</b> A quick first check. Sort these sentences from the article.' },
              {
                type: 'sort',
                id: 'a9-sort',
                title: 'Fact or opinion?',
                hint: 'Fact = can be checked or proven. Opinion = the writer’s view or judgement. Drag or tap each card.',
                buckets: [{ label: 'Fact (can be checked)', letter: 'F' }, { label: 'Opinion (the writer’s view)', letter: 'O' }],
                items: [
                  { text: 'Less than 1% of all clothing is recycled into new garments.', answer: 0 },
                  { text: 'When Timberland issued its first corporate social responsibility report (CSR) in 2002, it was an outlier.', answer: 0 },
                  { text: 'To their credit, Patagonia no longer uses the term [sustainability].', answer: 0, why: 'That Patagonia no longer uses the term can be checked. “To their credit” is the writer’s positive judgement of it.' },
                  { text: 'Recycling is oversold.', answer: 1 },
                  { text: 'Recycling bins in H&amp;M and Zara stores are a guilt-free placebo that encourages ever more consumption.', answer: 1 },
                  { text: 'Less unsustainable is not sustainable.', answer: 1 },
                  { text: 'It is time to shift.', answer: 1 }
                ]
              },
              { type: 'do', n: 3, who: 'pair', text: '<b>Tell your partner what the key ideas are in the text.</b> One minute each. Use the headings in the article to organise what you say.' },
              { type: 'fields', id: 'a9-f', fields: [{ id: 'a9-key', label: 'Key ideas (notes)', rows: 4, placeholder: 'The writer argues that … · Two steps are not working: … · He suggests …' }] },
              {
                type: 'language',
                title: 'Talking about a writer’s argument',
                groups: [
                  { label: 'Main claim', phrases: ['The writer’s main claim is that …', 'Pucker argues that …', 'According to the writer, …'] },
                  { label: 'Support', phrases: ['To support this, he gives the example of …', 'He uses the statistic that …'] },
                  { label: 'Solutions', phrases: ['He suggests that companies should …', 'His solution is to …'] }
                ]
              },
              {
                type: 'teacher',
                text: '<b>Criticality = 70 min in the TB</b> (a9 25 + a10 45). We are not mining language here but identifying limitations in the argument. The text was minimally adapted and may be challenging: translation devices can be used to understand it overall; then groups work in English. You may wish to explicitly address the author’s personal connection to <b>Timberland</b> (beliefs and values; he criticises the industry he worked in — insider knowledge, but also possible bias). <b>Short on time?</b> Skip the fact/opinion sort and go straight to the pair summary.'
              }
            ],
            answers: {
              title: 'Suggested key ideas',
              items: [['Key ideas', 'Suggested: 25 years of voluntary “sustainability” efforts in fashion have not reduced its impact on the planet. Transparency reports and recycling are not working (reports are unaudited; less than 1% of clothing is recycled). The writer suggests retiring the word “sustainability”, mandatory audited reports and disclosure of lobbying, and redefining progress beyond GDP. Voluntary, market-based approaches and asking consumers to pay more are not enough.']]
            }
          },
          /* ───────── a10 · Criticality: group discussion (45 of 70) ───────── */
          {
            id: 'a10',
            short: 'Find the limits',
            minutes: 45,
            grouping: 'Small groups → Class',
            title: 'Criticality · Activity 2 Group discussion',
            goal: 'Identify and explain limitations in the writer’s argument, then share them with the class.',
            blocks: [
              { type: 'do', n: 1, who: 'group', text: 'In small groups, focus on <b>2 of the questions below</b> only to identify and explain any limitations in the writer’s argument. The questions are there to help guide your discussion. (Fast groups: try a third.)' },
              {
                type: 'cards',
                title: 'Discussion questions',
                numbered: true,
                items: [
                  { label: 'Evidence', text: 'The author claims that all the experimentation and innovation in the fashion industry have failed to reduce its impact on the planet. What evidence does the author provide to support this claim? Is this evidence sufficient?' },
                  { label: 'Statistics', text: 'The text mentions that less than 1% of all clothing is recycled into new items. How does this statistic contribute to the author’s argument about the inefficacy of recycling efforts in the fashion industry?' },
                  { label: 'Example', text: 'Consider the example of Nike mentioned in the text. The author criticizes Nike for opposing regulatory proposals despite saying they are committed to sustainability. Is this example effectively used to illustrate a broader issue within the fashion industry? Why or why not?' },
                  { label: 'Assumptions', text: 'The author suggests no longer using the term “sustainability”, but instead using regulated and mandatory measures of reporting. What assumptions are made here about the effectiveness of terminology and regulatory measures?' },
                  { label: 'Solution', text: 'The text proposes redefining progress by moving away from GDP and towards other markers like “wellbeing”. Is this solution feasible? What are the potential impact of this solution? What challenges might arise in implementing it?' },
                  { label: 'Conclusion', text: 'The author concludes that the fashion industry has a significant role in demonstrating that creativity and respect for boundaries can lead to authentic sustainability. Is this conclusion logically derived from the arguments and evidence presented earlier in the text?' }
                ]
              },
              { type: 'choose', id: 'a10-pick', title: 'Our group’s questions', options: ['Question 1', 'Question 2', 'Question 3', 'Question 4', 'Question 5', 'Question 6'] },
              { type: 'sources', ids: ['pucker'] },
              {
                type: 'toggle',
                ref: true,
                title: 'The seven tips',
                blocks: [{ type: 'text', list: ['Fact or opinion?', 'Evidence: is there enough, and how strong is it?', 'Sample size and statistics: are they reliable? Do they prove the whole claim?', 'Unsupported points: are some points without evidence?', 'Beliefs and values: what does the writer believe? Is it hidden?', 'Assumptions: what does the argument take for granted?', 'Conclusions: do they follow logically from the evidence?'] }]
              },
              {
                type: 'fields',
                id: 'a10-f',
                title: 'Our analysis',
                fields: [
                  { id: 'a10-q1', label: 'Question … · The limitation we found', rows: 3, placeholder: 'One limitation is that the writer … This weakens the argument because …' },
                  { id: 'a10-q2', label: 'Question … · The limitation we found', rows: 3, placeholder: 'The writer assumes that … However, …' }
                ]
              },
              {
                type: 'language',
                title: 'Explaining limitations',
                groups: [
                  { label: 'Name the limitation', phrases: ['One limitation of the argument is that …', 'The writer does not provide (specific data / case studies) to show …', 'This is more of an assertion than a well-supported conclusion.'] },
                  { label: 'Generalising', phrases: ['The statistic is compelling, but it is used to make a broad generalisation about …', 'One example does not necessarily prove that all …'] },
                  { label: 'Assumptions', phrases: ['The writer assumes that …', 'This overlooks …', 'It is not clear how this could be implemented in practice.'] },
                  { label: 'Be fair', phrases: ['To be fair, the writer does show that …', 'This is an innovative idea; however, …'] }
                ]
              },
              { type: 'do', n: 2, who: 'class', text: '<b>Share (10 minutes).</b> Be prepared to share your ideas with the rest of the class. Each group explains <b>one</b> limitation and which tip helped them find it.' },
              {
                type: 'scale',
                id: 'a10-scale',
                title: 'Your view now',
                statement: 'Pucker’s argument that “sustainable fashion is a myth” is convincing.',
                ends: ['Not convincing at all', 'Completely convincing']
              },
              { type: 'teacher', text: 'Ideally, groups answer 3 or more questions, but the number itself is not as important as the <b>process</b> of identifying the limitations in the argument. Students might come up with other good ideas than the key — accept anything they can justify from the text.' }
            ],
            answers: {
              title: 'Answer key (students might also come up with other ideas)',
              items: [
                ['1', 'The author provides generalized statements about the failure of the fashion industry’s voluntary efforts to mitigate environmental impact but lacks specific data or case studies that show direct causation rather than correlation. This makes the argument more of an assertion rather than a well-supported conclusion.'],
                ['2', 'While the statistic about recycling is compelling, it is used to make a broad generalization about the entire industry’s sustainability efforts. This is a flaw because it does not account for other dimensions of sustainability initiatives that might be more successful.'],
                ['3', 'The Nike example highlights corporate hypocrisy but it does not necessarily prove that all efforts in the fashion industry are ineffective.'],
                ['4', 'The suggestion to retire “sustainability” assumes that merely changing terminology or increasing regulation will lead to substantial progress. This overlooks the complex nature of global supply chains and consumer behaviour which also play critical roles.'],
                ['5', 'Proposing to redefine progress by moving away from GDP to wellbeing is an innovative idea. However, it lacks a detailed explanation on how this could be practically implemented across different global economies. The assumption that a new marker could easily replace GDP overlooks existing economic systems and interests which are likely very strong.'],
                ['6', 'The conclusion is fairly optimistic and assumes that the fashion industry can lead change towards sustainability. Comparing this to the rest of the text and the arguments used, the conclusion looks more of a hopeful vision than a derived outcome.']
              ]
            }
          }
        ]
      },
      /* ═══════════════════════════════ 2A INTERACTIVE DISCUSSION INDIVIDUAL QUESTIONS ═══════════════════════════════ */
      {
        id: 'idq',
        number: '02',
        code: '2A',
        minutes: 30,
        tone: 'plum',
        art: 'discussion',
        title: 'Interactive Discussion individual questions practice',
        subtitle: 'Explain the writers’ views — then respond',
        outcome: 'You explain and respond to the writer’s views.',
        activities: [
          {
            id: 'b1',
            short: 'Prepare',
            minutes: 8,
            grouping: 'Alone',
            title: 'Activity 1 Prepare for individual questions',
            goal: 'Review paragraphs E and F of Giraldi et al. (2024) and understand the key points the writers make.',
            blocks: [
              {
                type: 'key',
                title: 'Two kinds of individual question',
                points: [
                  'A question about the <b>ideas in the text</b>: explain what the writers mean — in your own words, with an example.',
                  'A question about your <b>personal response</b>: give your position, a reason and an example.',
                  'The aim is responses that are <b>relevant, coherent and extended</b> — not simply paraphrased ideas from the text.'
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: 'Review <b>Paragraphs E and F</b>. Focus on understanding the key points the writers are making. You have <b>5 minutes</b>.' },
              { type: 'passage', id: 'b1-pe', title: 'Paragraph E · Giraldi et al. (2024)', text: 'E. Since the 1960s, clothing has been a way for young people to send messages, share ideas, and express their hopes (Giraldi, 2022). It has also been the vehicle for expression of social and personal attitudes. Currently, clothing expresses social values tied to inclusion and social commitment, among others. These values reflect the growing awareness of social responsibility among consumers, prompting them to seek out brands and products that align with their values and beliefs.' },
              { type: 'passage', id: 'b1-pf', title: 'Paragraph F · Giraldi et al. (2024)', text: 'F. The way younger generations see the fashion industry shows a new mindset in society. Several factors, such as digital technology, are helping new fashion habits grow. These new habits are already changing the contemporary fashion world. As a result, there is more pressure on the industry to use eco-friendly practices to reduce harm. The demand for change is growing. In response, the United Nations Department of Economic and Social Affairs for Sustainable Development is working to reduce the environmental and social costs of fashion. They are doing this by supporting the Sustainable Development Goals.' },
              {
                type: 'language',
                title: 'Explaining the writers’ view',
                groups: [
                  { label: 'Start', phrases: ['The writers believe that …', 'What they mean is that …', 'In other words, …'] },
                  { label: 'Add an example', phrases: ['For example, people who dress in K-pop style or Goth style …', 'A good example is wearing traditional clothes at a festival to show …'] }
                ]
              }
            ]
          },
          {
            id: 'b2',
            short: 'Answer',
            minutes: 22,
            grouping: 'Pair',
            title: 'Activity 2 Answer the individual questions',
            goal: 'Answer one question of each type, as in the Interactive Discussion.',
            blocks: [
              {
                type: 'steps',
                items: [
                  { who: 'class', text: 'Follow your teacher’s instructions: a <b>demo</b> with volunteers, OR <b>pair practice</b>.' },
                  { who: 'pair', text: 'Pair practice: one person is the <b>interlocutor</b> (asks) and the other is the <b>participant</b> (answers). Ask <b>one question of each type</b>: ideas in the text, then personal response. Then swap.' },
                  { who: 'pair', text: 'If you can, <b>video</b> your answers on your phone so you can review your performance in your own time.' }
                ]
              },
              {
                type: 'tabs',
                title: 'Interlocutor’s questions',
                tabs: [
                  { label: 'Ideas in the text', blocks: [{ type: 'cards', numbered: true, items: [{ text: 'In Paragraph E, the writers say that “clothing expresses social values tied to inclusion”. What do the writers mean by this?' }, { text: 'In Paragraph F, what do the writers mean by “a new mindset in society” and what has been the outcome of this?' }] }] },
                  { label: 'Personal response', blocks: [{ type: 'cards', items: [{ label: '3', text: 'The writers believe that there is a growing awareness of social responsibility among people who buy clothes. Do you agree that this is the case?' }, { label: '4', text: 'Do you think this new mindset is enough to address sustainability issues in the fashion industry? Why or why not?' }] }] }
                ]
              },
              {
                type: 'language',
                title: 'Personal response language',
                groups: [
                  { label: 'Position', phrases: ['I largely agree with the writers, because …', 'To some extent, yes — but …', 'I don’t believe this shift is enough, because …'] },
                  { label: 'Reason + example', phrases: ['The main reason is that …', 'Look at the rise of companies like …', 'In my country, for example, …'] },
                  { label: 'Buy time', phrases: ['That’s an interesting question. Let me think …', 'There are a few ways to look at this.'] }
                ]
              },
              {
                type: 'form',
                id: 'b2-form',
                title: 'Interlocutor’s feedback',
                intro: 'Interlocutor: listen to your partner, then give quick feedback. Choose Yes, Mostly or Needs work.',
                observe: 'Who are you giving feedback to?',
                sections: [
                  { label: 'Ideas in the text', items: ['Explained the writers’ view in their own words (did not just repeat the text)', 'Added an example to make the meaning clear'] },
                  { label: 'Personal response', items: ['Gave a clear position', 'Gave a reason and a specific example', 'The answer was relevant, coherent and extended'] }
                ],
                fields: [{ id: 'b2-tip', label: 'One tip for next time', rows: 2 }],
                send: true
              },
              { type: 'teacher', text: 'Two ways to use the questions (TB): (1) <b>teacher-directed demo</b> — ask one or two volunteers one question of each type and give feedback; (2) <b>pairs</b> — one student is interlocutor as well as participant. Encourage students to video their responses to review later.' }
            ],
            answers: {
              title: 'Suggested responses (Teacher’s Book)',
              items: [
                ['1', 'The clothes we wear say we belong to a certain group, or we identify with a certain group. (Give examples, e.g. dressing K-Pop style or Goth style; dressing in a traditional cultural style.)'],
                ['2', 'The new generation is rethinking their views on fashion. While clothing has always been a vehicle for self-expression, serving as a powerful tool for individuals to convey their identities, beliefs, and feelings, there has been a shift in how consumers view the industry. More consumers are wanting to support brands that are committing to socially responsible practices. This, in turn, is encouraging companies to adopt these practices and has prompted the development of Sustainable Development Goals for the industry.'],
                ['3', 'Students’ own responses. The aim is responses that are relevant, coherent and extended and not simply paraphrased ideas from the text.'],
                ['4', 'It could be provided that enough consumers value and support the companies that are genuinely adopting eco-friendly practices. There is a lot of misinformation out there and it can get very confusing for consumers. They may think they are supporting ‘good’ brands but in reality that is not the case. It requires them to do some research and be prepared to pay more.<br>OR: I don’t believe this shift in consumer mindset is enough because the fashion industry is just too profit-driven. There is a lot of greenwashing and at the end of the day, consumers will go for the cheapest price as we have seen with the incredible rise of companies like Shein.']
              ]
            }
          }
        ]
      },
      /* ═══════════════════════════════ 3A PRACTICE VIDEO SET-UP (HOMEWORK) ═══════════════════════════════ */
      {
        id: 'ipvideo',
        number: '03',
        code: '3A',
        minutes: 60,
        tone: 'amber',
        art: 'group',
        title: 'Interactive Presentation practice video set-up Homework',
        subtitle: 'Film your group’s draft presentation — upload it before Tuesday’s class',
        outcome: 'You set goals and apply strategies for delivering a good presentation, and evaluate your performance.',
        activities: [
          {
            id: 'c1',
            short: 'Your goals',
            minutes: 10,
            grouping: 'Alone',
            title: 'Introduction · Review your action plans',
            goal: 'Decide what you will do better in this practice video.',
            blocks: [
              {
                type: 'key',
                tone: 'warn',
                title: 'Deadline: before class on Tuesday',
                points: [
                  'Your Seminar Presentation group is going to <b>video your group’s draft Interactive Presentation (IP)</b>. This gives you the chance to practise delivering your IP and get feedback <b>before</b> the final IP assessment.',
                  'On Tuesday (10A) another group watches your video and gives you feedback. So your video must be on the Discussion Board <b>before Tuesday’s class</b>.',
                  'You may not be able to finish drafting your full presentation before making this practice video. Do as much as you can.'
                ]
              },
              { type: 'figure', src: A + 'd2-ip-map.svg', size: 'wide', alt: 'The Interactive Presentation in one picture: individual presentations put into a group, up to 3 minutes each; then Set 1 content questions (one clarification, one probing) and Set 2, an Academic Success Toolkit question. Four criteria: content delivery, fluency and pronunciation, language use, question and answer.', caption: 'The Interactive Presentation in one picture.' },
              { type: 'do', n: 1, who: 'alone', text: 'On your computer, open your <b>Research &amp; Seminar Presentations – Feedback &amp; Action Plans</b> folder. Review <b>Action Plans (1) – (3)</b>. Write down specific actions you will take in this practice video to improve on your earlier presentations.' },
              {
                type: 'fields',
                id: 'c1-f',
                fields: [
                  { id: 'c1-a1', label: 'Action 1 (what I will do differently in this video)', rows: 2, placeholder: 'I will look at the camera, not my notes, when I give my main point.' },
                  { id: 'c1-a2', label: 'Action 2', rows: 2, placeholder: 'I will pause after each statistic.' },
                  { id: 'c1-a3', label: 'Action 3', rows: 2 }
                ]
              },
              { type: 'tip', text: '<b>Specific, not general:</b> “I will speak more clearly” is too general. “I will stress the key word in each sentence and pause at every full stop” is specific.' }
            ]
          },
          {
            id: 'c2',
            short: 'Film it',
            minutes: 30,
            grouping: 'Group',
            title: 'Filming your presentation',
            goal: 'Record every member of your group in one video.',
            blocks: [
              {
                type: 'checklist',
                id: 'c2-check',
                title: 'Filming checklist',
                meter: true,
                items: [
                  'Work in your presentation group.',
                  'Find a room in which you can project your presentation slides.',
                  'Check the audio is clear and loud enough before you start videoing.',
                  'Each group member presents standing near their slides, while another group member videos them.',
                  'Both the presenter and the slides can be seen in the video.',
                  'The presentations are individual, but they are all made in ONE video recording.'
                ]
              },
              { type: 'tip', text: '<b>Time yourself.</b> In the assessment each presenter has up to <b>3 minutes</b>. If your part is much longer, cut a detail — don’t speak faster.' }
            ]
          },
          {
            id: 'c3',
            short: 'Self-evaluate',
            minutes: 15,
            grouping: 'Alone',
            title: 'Self-evaluation',
            goal: 'Watch your video and evaluate your own performance with the Presentation Feedback Tool.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'After you make your video, watch it and evaluate your own performance using the <b>Presentation Feedback Tool</b> we have used for our class presentations (excluding the last section: Question &amp; Answer).' },
              { type: 'download', id: 'feedback-tool', note: 'Fill in the PDF, or use the quick form below.' },
              {
                type: 'form',
                id: 'c3-form',
                title: 'My self-evaluation · practice video',
                intro: 'Choose Yes, Mostly or Needs work. Skip a line if it does not apply.',
                sections: TOOL_NO_QA,
                fields: [{ id: 'c3-top', label: 'My two most important points to work on', rows: 2, placeholder: '1 … 2 …' }]
              },
              { type: 'tip', text: 'In class on Tuesday, you will <b>compare your self-evaluation with the peer feedback</b> you receive, plan which points to work on and practise them before the assessment.' }
            ]
          },
          {
            id: 'c4',
            short: 'Upload',
            minutes: 5,
            grouping: 'One group member',
            title: 'Uploading your video',
            goal: 'One group member posts the group’s video to the Discussion Board.',
            blocks: [
              {
                type: 'steps',
                title: 'STEP 1 · Upload the video to Studio in Canvas',
                items: [
                  { who: 'alone', text: 'A. Click on the <b>Studio</b> icon in the dark grey Canvas menu on the left of your page.' },
                  { who: 'alone', text: 'B. Click on <b>+</b> in the top right, then click on <b>Add Media</b>.' },
                  { who: 'alone', text: 'C. Choose the video file and upload it. When you’re done, you will see it in your Studio list.' }
                ]
              },
              {
                type: 'steps',
                title: 'STEP 2 · Embed the video in a Discussion Board post',
                items: [
                  { who: 'alone', text: 'A. Open the Discussion Board post for the practice videos and click on <b>Write a reply</b>.' },
                  { who: 'alone', text: 'B. Type: your <b>presentation group number</b>, and the <b>full names and nicknames</b> (if you have one) of the people in your group.' },
                  { who: 'alone', text: 'C. Find your video by clicking the icon for <b>Studio</b>.' },
                  { who: 'alone', text: 'D. Click on your video. Leave <b>allow comments</b> on and click on <b>Embed</b>.' },
                  { who: 'alone', text: 'E. Now hit <b>Reply</b>.' }
                ]
              },
              { type: 'key', tone: 'warn', title: 'Deadline', points: ['Your video must be uploaded <b>before class on Tuesday</b> (Week 7).'] },
              { type: 'do', n: 1, who: 'alone', text: '<b>One more thing for Tuesday:</b> create a free account on <b>yoodli.ai</b> using your university email. You will try this AI speech coach in class on Tuesday.' },
              { type: 'checklist', id: 'c4-check', title: 'Ready for Tuesday?', items: ['Our video is on the Discussion Board.', 'I filled in my self-evaluation.', 'I created my Yoodli account with my university email.'] },
              { type: 'teacher', text: 'The revised weekly map does not list 3A, but Tuesday’s 10A needs the practice videos (TB: “uploaded before class on Day 3” — Day 3 is now Tuesday). It is therefore set as Monday homework, together with the Yoodli sign-up (TB: after 5A). Post the Discussion Board thread before class and check on Tuesday morning which groups have uploaded.' }
            ]
          }
        ]
      },
      /* ═══════════════════════════════ 7A AST: CRITICAL ENGAGEMENT WITH AI-GENERATED OUTPUT (HOMEWORK) ═══════════════════════════════ */
      {
        id: 'aihw',
        number: '04',
        code: '7A',
        minutes: 60,
        tone: 'blue',
        art: 'ai',
        title: 'AST: Digital literacy and AI: Critical engagement with AI-generated output Homework',
        subtitle: 'Three short readings on the limits of AI — bring your notes to Tuesday’s class',
        outcome: 'You explain what bias is in artificial intelligence and why it happens, and take detailed notes from complex sources, organising main ideas, supporting arguments and relevant evidence.',
        activities: [
          {
            id: 'd1',
            short: 'Three words',
            minutes: 5,
            grouping: 'Alone',
            title: 'Activity 1 Match the word to the right definition',
            goal: 'Know three key words before you read.',
            blocks: [
              {
                type: 'key',
                title: 'Why this matters',
                points: [
                  'Digital literacy and AI skills prepare you for an academic and professional world where these skills are a given. In Week 5 you used AI for <b>feedback</b>.',
                  'This week you learn — and prepare to discuss — some of the <b>shortcomings</b> of AI. You will discuss the three sources in class on <b>Tuesday</b> (8A).'
                ]
              },
              {
                type: 'match',
                id: 'd1-match',
                title: 'Match the word to the right definition',
                left: ['Critical thinking', 'Context', 'Bias'],
                right: [
                  'It is when you question, analyse, interpret, evaluate and make a judgement about what you read, hear, say, or write. It is about making reliable judgements based on reliable information.',
                  'All the facts, opinions, situations, etc relating to a particular thing or event. Or: the text or speech that comes immediately before and after a particular phrase or piece of text and helps to explain its meaning.',
                  'The action of supporting or opposing a particular person or thing in an unfair way, because of allowing personal opinions to influence your judgment.'
                ]
              }
            ]
          },
          {
            id: 'd2',
            short: 'Source 1',
            minutes: 18,
            grouping: 'Alone',
            title: 'Activity 2 Prepare to discuss · Source 1',
            goal: 'Read Source 1 and take notes to answer the questions.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Read <b>Source 1</b> and make notes to answer the questions. Bring your notes to class.' },
              { type: 'text', title: 'Source 1 · In the age of AI, critical thinking is more needed than ever', text: 'Forbes (2024) · article · <a class="btn" href="https://www.forbes.com/sites/roncarucci/2024/02/06/in-the-age-of-ai-critical-thinking-is-more-needed-than-ever/" target="_blank" rel="noopener">Read the article on Forbes ↗</a> (internet needed)' },
              {
                type: 'fields',
                id: 'd2-f',
                title: 'My notes · Source 1',
                fields: [
                  { id: 'd2-lim', label: 'What are some of the limitations of AI?', rows: 3 },
                  { id: 'd2-ct', label: 'Why is critical thinking still key? Do you agree with this view?', rows: 3 },
                  { id: 'd2-sur', label: 'Is there any idea discussed in the reading that you find surprising?', rows: 2 }
                ]
              },
              {
                type: 'quiz',
                id: 'd2-tf',
                title: 'Check before you go on',
                items: [
                  {
                    q: 'Critical thinking is defined as questioning, analysing, interpreting, evaluating and making judgements about what you read, hear, say, or write. It is about making reliable judgements based on reliable information. Would the author of the text agree with this definition of critical thinking?',
                    options: ['Yes', 'No'],
                    answer: 'Yes',
                    why: 'YES. The author also highlights the increased importance of developing critical thinking skills for future employment.'
                  }
                ]
              }
            ]
          },
          {
            id: 'd3',
            short: 'Source 2',
            minutes: 18,
            grouping: 'Alone',
            title: 'Activity 2 Prepare to discuss · Source 2',
            goal: 'Read Source 2 and take notes on context in AI.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Read <b>Source 2</b>. What does the reading say about the three points below?' },
              { type: 'text', title: 'Source 2 · Leaders looking to leverage AI need to think about context', text: 'Forbes (2023) · article · <a class="btn" href="https://www.forbes.com/sites/brycehoffman/2023/03/31/leaders-looking-to-leverage-ai-need-to-think-about-context/" target="_blank" rel="noopener">Read the article on Forbes ↗</a> (internet needed)' },
              {
                type: 'fields',
                id: 'd3-f',
                title: 'My notes · Source 2',
                fields: [
                  { id: 'd3-imp', label: 'The importance of context', rows: 3 },
                  { id: 'd3-data', label: 'AI’s reliance on limited data sets', rows: 3 },
                  { id: 'd3-cons', label: 'Unintended consequences of lack of context', rows: 3 }
                ]
              },
              {
                type: 'quiz',
                id: 'd3-tf',
                title: 'Check before you go on · Are either of these definitions applicable to ‘context’ in AI?',
                items: [
                  { q: 'Definition 1: all the facts, opinions, situations, etc. relating to a particular thing or event.', options: ['Correct for AI', 'Incorrect for AI'], answer: 'Incorrect for AI', why: 'Incorrect.' },
                  { q: 'Definition 2: the text or speech that comes immediately before and after a particular phrase or piece of text and helps to explain its meaning.', options: ['Correct for AI', 'Incorrect for AI'], answer: 'Correct for AI', why: 'Correct. In artificial intelligence (AI), context is the information that helps machines understand a situation or task.' }
                ]
              }
            ]
          },
          {
            id: 'd4',
            short: 'Source 3',
            minutes: 19,
            grouping: 'Alone',
            title: 'Activity 2 Prepare to discuss · Source 3',
            goal: 'Read Source 3 and take notes on bias in AI.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Read <b>Source 3</b> and make notes to answer the discussion questions.' },
              { type: 'text', title: 'Source 3 · Shedding light on AI bias with real world examples', text: 'IBM · article · <a class="btn" href="https://www.ibm.com/think/topics/shedding-light-on-ai-bias-with-real-world-examples" target="_blank" rel="noopener">Read the article on IBM ↗</a> (internet needed)' },
              {
                type: 'fields',
                id: 'd4-f',
                title: 'My notes · Source 3',
                fields: [
                  { id: 'd4-what', label: 'What is bias in artificial intelligence?', rows: 2 },
                  { id: 'd4-src', label: 'What is the source of bias?', rows: 2 },
                  { id: 'd4-eg', label: 'What are some examples of bias in real life?', rows: 3 },
                  { id: 'd4-imp', label: 'What are the implications of this for society as a whole?', rows: 3 }
                ]
              },
              {
                type: 'quiz',
                id: 'd4-tf',
                title: 'Final check',
                items: [
                  {
                    q: 'Would the author of the reading agree with this definition? “AI bias is when an AI system produces biased results that systematically discriminate against certain groups of people. AI bias can be caused by the data used for training, the design of the algorithm and the unconscious biases of the people designing or interpreting the AI models.”',
                    options: ['Yes', 'No'],
                    answer: 'Yes',
                    why: 'Yes.'
                  }
                ]
              },
              { type: 'tip', text: '<b>Bring your notes to class on Tuesday.</b> They are saved in <b>My notebook</b>. In 8A you will be the “expert” on one of the three readings.' },
              { type: 'teacher', text: 'The revised map lists 7A after class on Tuesday, but its follow-up (8A) is now taught on Tuesday, so it is set here as Monday homework. Teachers: read the three sources before class (TB). The TB asks for a “hurdle task” after each reading — the true/false check at the end of each source.' }
            ]
          }
        ]
      }
    ],
    glossary: [
      ['fast fashion', 'cheap, trendy clothes made quickly and sold in many new collections each year', 'Fast fashion is the second most environmentally damaging industry after oil.'],
      ['greenwashing', 'making a product or company look more environmentally friendly than it really is', 'Greenwashing confuses the public.'],
      ['perpetuation', 'making something (often bad) continue for a long time', 'This leads to the perpetuation of harmful habits.'],
      ['distort', 'to change information so that it is no longer true or accurate', 'Adverts can distort how people see a problem.'],
      ['gaining momentum', 'becoming stronger, more popular or faster', 'The circular economy is gaining momentum in fashion.'],
      ['social commitment', 'a promise or duty to help society and people', 'Clothing can express social commitment.'],
      ['mindset', 'a person’s way of thinking; their attitudes', 'Young people show a new mindset about fashion.'],
      ['value chain', 'all the steps a product goes through, from raw materials to the customer and beyond', 'Companies must take responsibility across the whole value chain.'],
      ['incentivise', 'to encourage someone to do something by giving them a reward', 'The EU wants to incentivise repair services.'],
      ['incineration', 'burning waste until it is destroyed', 'The strategy aims for less incineration and landfill.'],
      ['circular economy', 'an economy that keeps materials in use as long as possible: reuse, repair, recycle', 'A circular business model repairs clothes instead of throwing them away.'],
      ['imperative', 'extremely important; it must be done', 'It is imperative to consider the workers.'],
      ['compelling', 'very convincing', 'The data is compelling.'],
      ['mitigate', 'to make something bad less serious or harmful', 'The strategy aims at mitigating the impacts of fast fashion.'],
      ['limitation (in an argument)', 'a weakness that makes an argument less convincing', 'One limitation is that the writer gives no data.'],
      ['assumption', 'something that is accepted as true without proof', 'The writer assumes that new rules will work.'],
      ['bias', 'supporting or opposing someone or something in an unfair way', 'AI bias can come from the training data.'],
      ['interlocutor', 'the person who asks the questions in a speaking test', 'The interlocutor asked me two individual questions.']
    ]
  };
})();
