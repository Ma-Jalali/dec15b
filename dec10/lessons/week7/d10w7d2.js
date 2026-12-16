/* DEC10 · Week 7 · Day 2 (Tuesday) — Get ready to present.
   Built from the Week 7 Teacher's Book, ordered by the revised weekly map (each Day page holds what is TAUGHT that weekday).
   Taught on TUESDAY: W7 D3. 8A AST: Digital literacy and AI: Critical engagement with AI-generated output HW follow up (30 min)
                      W7 D3. 9A Presentation skills – getting the audience's attention (30 min)
                      W7 D3. 10A Interactive Presentation practice videos – Peer feedback, reflection and planning (180 min)
   The homework for 8A (7A) and the practice video for 10A (3A) were set on Monday (d10w7d1).
   Activity ids are the keys of saved work — never rename them. */
(function () {
  const A = 'dec10/assets/week7/';

  /* Peer and Teacher Presentation Feedback Tool (the same tool as all class presentations) */
  const TOOL = [
    { label: 'CONTENT DELIVERY', items: ['The problem was clearly stated.', 'The cause/s were clearly stated.', 'Evidence for the cause/s was given.', 'The effect/s were clearly stated.', 'Evidence for the effect/s was given.', 'A solution was clearly stated.', 'Solution was evaluated.'] },
    { label: 'Structure & Coherence', items: ['We could follow the presentation easily: the ideas were clearly and logically connected.', 'Each group member’s turn flowed naturally and logically from the previous member.', 'Each group member’s contribution was equal in time and content.', 'Visuals were consistent for each group member and across all group members.'] },
    { label: 'Engagement', items: ['Body language and eye contact engaged the audience.', 'Visuals were clear and helped the audience understand the main ideas.', 'The presenters engaged the audience.'] },
    { label: 'FLUENCY and PRONUNCIATION', items: ['Pronunciation was clear and could be easily understood.', 'We could hear the presenters using chunking, pausing and stress in their language.', 'We could hear the presenters using intonation in their speaking (speaking was not ‘flat’).'] },
    { label: 'LANGUAGE USE', items: ['The grammar used was largely accurate and we could understand the meaning.', 'The vocabulary used was largely accurate and we could understand the meaning.', 'We could hear functional language (EG evaluating; explaining cause /effect; explaining problem)'] },
    { label: 'QUESTION & ANSWER', items: ['Presenters answered questions clearly.', 'Answers were relevant to the question.', 'Answers were extended with reasons and/or examples.'] }
  ];

  window.DEC15_LESSON = {
    id: 'd10w7d2',
    week: 7,
    day: 2,
    title: 'Get ready to present',
    duration: 'About 4 hours',
    question: 'What will make my Interactive Presentation better than my practice video?',
    questionKind: 'Focus question',
    questionLabel: 'Interactive Presentation week · practice, feedback, a plan',
    journey: 'Start with a short discussion about the limits of AI, using your homework notes. Then learn four ways to get your audience’s attention in the first seconds of a presentation and try them in your own introduction. Next, watch another group’s practice video, give feedback with the Feedback Tool and ask your questions. Finish with a clear plan for your Interactive Presentation — and two AI tools that can coach you at home.',
    image: A + 'hero-d10w7d2.svg',
    imageAlt: 'Illustration: a student presents next to a slide while a classmate films on a phone. A feedback form with ticks and a speech-coach app on a laptop show charts for pace and eye contact.',
    finish: { title: 'Wednesday and Friday', text: 'Interactive Presentation Assessment. Practise with Rehearse with Coach or Yoodli tonight.' },
    goalShort: 'your Interactive Presentation (Wednesday or Friday)',
    sections: [
      /* ═══════════════════════════════ 8A AST: AI HOMEWORK FOLLOW-UP ═══════════════════════════════ */
      {
        id: 'aifollow',
        number: '01',
        code: '8A',
        minutes: 30,
        tone: 'blue',
        art: 'ai',
        title: 'AST: Digital literacy and AI: Critical engagement with AI-generated output Homework follow-up',
        subtitle: 'Critical thinking, context and bias — discuss your three readings',
        outcome: 'You explain what bias in AI is and why it happens, and discuss your opinions on the issue of bias in AI with your classmates, basing your arguments in the notes you took in the homework module.',
        activities: [
          {
            id: 'a1',
            short: 'Notes & pairs',
            minutes: 10,
            grouping: 'Alone → Pair',
            title: 'Activity 1 Revise your notes · Activity 2 Compare your notes',
            goal: 'Get your homework notes ready and compare them with a partner.',
            blocks: [
              {
                type: 'key',
                title: 'For homework, you completed 3 readings',
                points: [
                  'You took notes on some of the shortcomings of AI: <b>critical thinking</b> (Source 1), <b>context</b> (Source 2) and <b>bias</b> (Source 3).',
                  'Today you discuss them. Use your notes — not the AI. 😉'
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: '<b>Revise your notes (2 minutes).</b> Quickly review your notes in preparation for the following steps. Your Monday notes are below.' },
              {
                type: 'toggle',
                ref: true,
                title: 'My notes from the homework (Monday, 7A)',
                hint: 'Open My notebook for all of them',
                blocks: [{ type: 'text', title: 'Discussion questions', list: ['<b>Source 1 · Critical thinking</b>', 'What are some of the limitations of AI?', 'Why is critical thinking still key? Do you agree with this view?', 'Is there any idea discussed in the reading that you find surprising?', '<b>Source 2 · Context</b>', 'The importance of context', 'AI’s reliance on limited data sets', 'Unintended consequences of lack of context', '<b>Source 3 · Bias</b>', 'What is bias in artificial intelligence?', 'What is the source of bias?', 'What are some examples of bias in real life?', 'What are the implications of this for society as a whole?'] }]
              },
              { type: 'do', n: 2, who: 'pair', text: '<b>Compare your notes.</b> In pairs, discuss these questions.' },
              {
                type: 'talk',
                title: 'Pair discussion',
                prompts: ['What was the most surprising fact you learned about AI?', 'Share one new word / phrase you learned.']
              },
              {
                type: 'language',
                title: 'Useful language',
                groups: [
                  { label: 'Surprise', phrases: ['What surprised me most was that …', 'I didn’t realise that …', 'I was shocked to read that …'] },
                  { label: 'New words', phrases: ['One phrase I learned is “…”. It means …', 'The writer used the word “…” to describe …'] }
                ]
              }
            ]
          },
          {
            id: 'a2',
            short: 'Be the expert',
            minutes: 12,
            grouping: 'Groups of 3',
            title: 'Activity 3 Be the expert',
            goal: 'Summarise the most important points of one reading for your group.',
            blocks: [
              {
                type: 'steps',
                items: [
                  { who: 'group', text: 'Your teacher will set you up in <b>groups of three</b>. Make sure each group member is allocated a <b>different reading</b>.' },
                  { who: 'alone', text: 'Take <b>two minutes</b> to prepare a short summary of the most important points of your reading.' },
                  { who: 'group', text: 'Take turns to share your summary with your group. Listeners: ask one question.' }
                ]
              },
              { type: 'choose', id: 'a2-pick', title: 'I am the expert on …', options: ['Source 1 · Critical thinking (Forbes, 2024)', 'Source 2 · Context (Forbes, 2023)', 'Source 3 · Bias (IBM)'] },
              { type: 'fields', id: 'a2-f', fields: [{ id: 'a2-sum', label: 'My summary (3–4 key points)', rows: 4, placeholder: 'The reading explains that … · One example is … · The writer concludes that …' }] },
              {
                type: 'language',
                title: 'Summarising a reading',
                groups: [
                  { label: 'Start', phrases: ['My reading was about …', 'The main point the writer makes is that …'] },
                  { label: 'Key points', phrases: ['The writer also explains that …', 'One example in the reading is …'] },
                  { label: 'Finish', phrases: ['Overall, the reading suggests that …', 'So the main message is …'] }
                ]
              }
            ]
          },
          {
            id: 'a3',
            short: 'Take-aways',
            minutes: 8,
            grouping: 'Class',
            title: 'Activity 4 Take-aways',
            goal: 'Discuss the implications of the three readings as a class.',
            blocks: [
              { type: 'do', n: 1, who: 'class', text: '<b>Class discussion:</b> What are the implications of what the readings discuss around critical thinking, the importance of context and AI bias?' },
              {
                type: 'cards',
                title: 'Think about the implications for …',
                items: [
                  { icon: 'book', label: 'You as a student', text: 'How should you use and check AI output in your assignments?' },
                  { icon: 'users', label: 'Employers and jobs', text: 'What skills will employers value more because of AI?' },
                  { icon: 'chat', label: 'Society', text: 'Who could be treated unfairly when AI is biased?' }
                ]
              },
              { type: 'fields', id: 'a3-f', fields: [{ id: 'a3-take', label: 'My take-away: one thing I will do differently when I use AI', rows: 2, placeholder: 'I will always check … because …' }] },
              { type: 'teacher', text: 'Teachers should read the three sources before class (TB). The sustainability issues related to AI were discussed in more detail in Week 2 — link to them if students raise them. <b>Short on time?</b> Skip the cards and take two or three take-aways from the class.' }
            ],
            answers: {
              title: 'Suggested take-aways',
              items: [['Implications', 'Suggested: AI output can be wrong, biased or missing context, so users must question and check it (critical thinking). Employers will value people who can judge AI output. Biased training data can discriminate against groups of people, so developers need diverse data and human checks, and users need to know the limits of the tools.']]
            }
          }
        ]
      },
      /* ═══════════════════════════════ 9A GETTING THE AUDIENCE'S ATTENTION ═══════════════════════════════ */
      {
        id: 'hooks',
        number: '02',
        code: '9A',
        minutes: 30,
        tone: 'amber',
        art: 'discussion',
        title: 'Presentation skills - getting the audience’s attention',
        subtitle: 'Four ways to start strong',
        outcome: 'You are aware of techniques for getting the audience’s attention in an academic presentation, and apply this knowledge in practice of a presentation.',
        activities: [
          {
            id: 'b1',
            short: 'Lead-in',
            minutes: 10,
            grouping: 'Pairs / small groups',
            title: 'Lead-In: Discussion',
            goal: 'Think about why the first seconds of a presentation matter.',
            blocks: [
              {
                type: 'talk',
                title: 'Discuss',
                prompts: [
                  'Why is it important to get the audience’s attention early in a presentation?',
                  'Think of a good presentation that you have seen. Did the presenter use any specific techniques to get the audience’s attention?',
                  'What are some other techniques that presenters could use to get the audience’s attention and generate interest in their topic?'
                ]
              },
              { type: 'teacher', text: 'Students discuss in pairs or small groups. Ask some students to share their ideas for question 2. Possible answers to question 3 are given in the next activity.' }
            ],
            answers: {
              title: 'Answers (Teacher’s Book)',
              items: [
                ['1', 'It creates a good first impression and sets the tone for the rest of the presentation. If a speaker doesn’t engage the audience early in a presentation, it’s hard to get their interest later.'],
                ['2', 'Students’ own experiences.'],
                ['3', 'Possible answers are given in the following activity.']
              ]
            }
          },
          {
            id: 'b2',
            short: 'Four techniques',
            minutes: 8,
            grouping: 'Alone → Pair',
            title: 'Getting the audience interested in a presentation',
            goal: 'Match eight phrases to four techniques for getting the audience’s interest.',
            blocks: [
              { type: 'figure', src: A + 'd2-hooks.svg', size: 'wide', alt: 'Four techniques for getting the audience’s attention, each in a coloured card: 1 ask the audience a rhetorical question (a question mark); 2 ask the audience to imagine a hypothetical situation (a thought bubble); 3 present an interesting fact or statistic (a bar chart); 4 tell a funny story or a personal anecdote (an open book with a smile).', caption: 'Four techniques for getting the audience’s attention.' },
              {
                type: 'flip',
                title: 'Check the meaning',
                hint: 'What do these mean? Guess, then turn the card.',
                items: [
                  { front: 'a rhetorical question', back: 'a question you ask to make people think — you do <b>not</b> expect an answer. “Have you ever wondered where your old T-shirts go?”' },
                  { front: 'a hypothetical situation', back: 'an imagined situation that is not real (yet). “Imagine that every phone you bought was made of recycled parts.”' },
                  { front: 'a personal anecdote', back: 'a short, true story from your own life. “One time I was on a bus in Sydney when …”' }
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: 'Match the phrases below with the four techniques for getting the audience’s interest.' },
              {
                type: 'sort',
                id: 'b2-sort',
                title: 'Which technique does each phrase start?',
                hint: 'Drag or tap each phrase into the right technique. Two phrases go in each.',
                buckets: [
                  { label: 'Technique 1: Ask the audience a rhetorical question', letter: '1' },
                  { label: 'Technique 2: Ask the audience to imagine a hypothetical situation', letter: '2' },
                  { label: 'Technique 3: Present an interesting fact or statistic', letter: '3' },
                  { label: 'Technique 4: Tell a funny story or a personal anecdote', letter: '4' }
                ],
                items: [
                  { text: 'What would you do/say if….', answer: 1 },
                  { text: 'Recent research shows that…', answer: 2 },
                  { text: 'One time I was…', answer: 3 },
                  { text: 'Have you ever….?', answer: 0 },
                  { text: 'Imagine…', answer: 1 },
                  { text: 'Do you think…?', answer: 0 },
                  { text: 'Did you know that…..?', answer: 2 },
                  { text: 'I was once in a difficult situation when…', answer: 3 }
                ]
              },
              { type: 'tip', text: '<b>“Did you know that …?”</b> is a question, but it is not a rhetorical question: it introduces a <b>fact</b>. Always follow it with a real statistic and its source.' }
            ],
            answers: {
              title: 'Answers (Teacher’s Book)',
              items: [
                ['Technique 1', '-Do you think…? · -Have you ever….?'],
                ['Technique 2', '-Imagine… · -What would you do/say if….'],
                ['Technique 3', '-Did you know that..? · -Recent research shows that…'],
                ['Technique 4', '-One time I was… · -I was once in a difficult situation when…']
              ]
            }
          },
          {
            id: 'b3',
            short: 'Practise',
            minutes: 12,
            grouping: 'Pair / small group',
            title: 'Practice',
            goal: 'Try different openings for your own Interactive Presentation and choose the best one.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: '<b>Consider:</b> Which of these techniques will work best with your Interactive Presentation? Take a few minutes to take notes (e.g. think of a personal anecdote or find a statistic).' },
              {
                type: 'model',
                title: 'Example openings (a strategy for “reducing the digital carbon footprint”)',
                text: '<b>1</b> “Have you ever thought about how much energy one Google search uses?”<br><b>2</b> “Imagine that every data centre in Australia ran on solar power.”<br><b>3</b> “Did you know that data centres use about 1–2% of the world’s electricity?”<br><b>4</b> “One time I was charging three devices at once and I wondered …”'
              },
              {
                type: 'fields',
                id: 'b3-f',
                title: 'My openings',
                fields: [
                  { id: 'b3-q', label: '1 · A rhetorical question', rows: 2, placeholder: 'Have you ever …?' },
                  { id: 'b3-h', label: '2 · A hypothetical situation', rows: 2, placeholder: 'Imagine …' },
                  { id: 'b3-fact', label: '3 · A fact or statistic (with its source)', rows: 2, placeholder: 'Recent research shows that …' },
                  { id: 'b3-a', label: '4 · A personal anecdote', rows: 2, placeholder: 'One time I was …' }
                ]
              },
              { type: 'do', n: 2, who: 'pair', text: 'Work with a partner or small group and <b>practise your introduction</b> for your Interactive Presentation. Practise a few times using <b>different techniques</b> to decide which one works best. Ask your classmates which one they preferred.' },
              { type: 'choose', id: 'b3-best', title: 'The opening I will use', options: ['A rhetorical question', 'A hypothetical situation', 'A fact or statistic', 'A personal anecdote'] },
              { type: 'teacher', text: 'Give students a few minutes to think and take notes. Encourage them to try different techniques and to ask classmates which they preferred. Remind them: the opening must lead quickly to their strategy — they only have 3 minutes.' }
            ]
          }
        ]
      },
      /* ═══════════════════════════════ 10A PRACTICE VIDEOS: PEER FEEDBACK, REFLECTION AND PLANNING ═══════════════════════════════ */
      {
        id: 'ipvideos',
        number: '03',
        code: '10A',
        minutes: 180,
        tone: 'plum',
        art: 'feedback',
        title: 'Interactive Presentation practice videos - Peer feedback, reflection and planning',
        subtitle: 'Watch, give feedback, ask questions — then plan your final presentation',
        outcome: 'You reflect on feedback to show how it will help you improve your next presentation, and describe what actions you will take to further develop your speaking and presentation skills.',
        activities: [
          {
            id: 'c1',
            short: 'IP review',
            minutes: 10,
            grouping: 'Pair',
            title: 'Interactive Presentation Assessment review',
            goal: 'Check that you know exactly what the assessment asks for.',
            blocks: [
              { type: 'do', n: 1, who: 'pair', text: 'Look again at the assessment description and answer these questions.' },
              {
                type: 'quiz',
                id: 'c1-q',
                title: 'What do you know about the Interactive Presentation?',
                items: [
                  { q: 'a. Is it …', options: ['(a) a group presentation', '(b) individual presentations put into a group'], answer: '(b) individual presentations put into a group', why: 'Each person presents their own strategy and is marked individually — but the presentations are put together in a group.' },
                  { q: 'b. What is the maximum speaking time for each presenter?', options: ['2 minutes', '3 minutes', '5 minutes'], answer: '3 minutes', why: '3 minutes. Then you answer questions.' },
                  { q: 'c. How many questions will each presenter be asked and what type of questions will they be?', options: ['One set: two questions on content', 'Two sets: Set 1 on content (one clarification, one probing question); Set 2 relating to the Academic Success Toolkit', 'Three questions from classmates on any topic'], answer: 'Two sets: Set 1 on content (one clarification, one probing question); Set 2 relating to the Academic Success Toolkit', why: 'After each individual presentation: Set 1 — content (clarification + probing); Set 2 — the Academic Success Toolkit (AST).' },
                  { q: 'd. What are the four main criteria for assessment?', options: ['Content delivery of presentation | Fluency & pronunciation | Language use | Question & Answer', 'Slides | Grammar | Vocabulary | Timing', 'Research | Teamwork | Visuals | Confidence'], answer: 'Content delivery of presentation | Fluency & pronunciation | Language use | Question & Answer', why: 'The four criteria on the rubric.' }
                ]
              },
              { type: 'figure', src: A + 'd2-ip-map.svg', size: 'wide', alt: 'The Interactive Presentation in one picture: individual presentations put into a group, up to 3 minutes each; then Set 1 content questions (one clarification, one probing) and Set 2, an Academic Success Toolkit question. Four criteria: content delivery, fluency and pronunciation, language use, question and answer.', caption: 'The Interactive Presentation in one picture.' },
              { type: 'do', n: 2, who: 'pair', text: '<b>e.</b> What do you need to do specifically to do well in these four areas? Refer to the <b>rubric</b>.' },
              { type: 'text', title: 'Interactive Presentation rubric', text: '<a class="btn" href="https://canvas.sydney.edu.au/courses/76269/files/53414645?wrap=1" target="_blank" rel="noopener">Open the rubric on Canvas ↗</a>' },
              {
                type: 'table',
                id: 'c1-tab',
                title: 'To do well, I need to …',
                columns: ['Criterion', 'What I need to do (from the rubric)'],
                fixed: ['Content delivery', 'Fluency &amp; pronunciation', 'Language use', 'Question &amp; Answer']
              }
            ],
            answers: {
              title: 'Answers (Teacher’s Book)',
              items: [
                ['a', 'Individual presentations put into a group.'],
                ['b', '3 minutes.'],
                ['c', 'After each individual presentation, students will be asked 2 sets of questions: Set 1 – on content (2 questions: one clarification, one probing question). Set 2 – relating to the Academic Success Toolkit.'],
                ['d', 'Content delivery of presentation | Fluency &amp; pronunciation | Language use | Question &amp; Answer'],
                ['e', 'Refer to the rubric.']
              ]
            }
          },
          {
            id: 'c2',
            short: 'Peer feedback',
            minutes: 30,
            grouping: 'Presentation groups',
            title: 'Feedback',
            goal: 'Watch another group’s practice video and give each presenter feedback.',
            blocks: [
              {
                type: 'steps',
                title: 'Instructions',
                items: [
                  { who: 'group', text: 'Your teacher puts you in your <b>presentation group</b> and gives you <b>another group’s video</b> to watch. Open the video presentations on the Canvas Discussion Board.' },
                  { who: 'alone', text: 'Download the <b>Presentation Feedback Tool</b>. Complete a <b>different</b> feedback sheet for <b>each</b> individual presenter. It is the same feedback tool we’ve been using for all the presentations.' },
                  { who: 'alone', text: 'Watch your allocated video and add your feedback for each presenter, including your suggestions in the <b>Actions for further improvement</b> section.' },
                  { who: 'alone', text: 'While you are watching, think about <b>three questions</b> to ask each presenter: one <b>clarification</b> question; one <b>probing</b> question; one <b>AST feedback literacy</b> question. Select your questions from the list of individual question types and examples.' },
                  { who: 'group', text: 'Share your feedback with each other: send your feedback tool forms to the presenters.' }
                ]
              },
              { type: 'download', id: 'feedback-tool', note: 'One form for <b>each</b> presenter.' },
              { type: 'download', id: 'ip-questions', note: 'Choose your three questions for each presenter from this sheet.' },
              {
                type: 'form',
                id: 'c2-form',
                title: 'Quick feedback · one presenter',
                intro: 'Use this for one presenter, or use the PDF. Choose Yes, Mostly or Needs work. (Q&amp;A: rate it after the questions.)',
                observe: 'Which presenter?',
                sections: TOOL,
                fields: [{ id: 'c2-act', label: 'Actions for further improvement', rows: 3, placeholder: 'Next time, try to …' }],
                send: true
              },
              {
                type: 'fields',
                id: 'c2-qs',
                title: 'My three questions for this presenter',
                fields: [
                  { id: 'c2-clar', label: 'Clarification question', rows: 2, placeholder: 'Could you explain what you mean by …?' },
                  { id: 'c2-prob', label: 'Probing question', rows: 2, placeholder: 'What might be a challenge if Australia introduced …?' },
                  { id: 'c2-ast', label: 'AST feedback literacy question', rows: 2, placeholder: 'How did you use the feedback from your Seminar to prepare this presentation?' }
                ]
              },
              {
                type: 'language',
                title: 'Giving feedback kindly and clearly',
                groups: [
                  { label: 'Strength', phrases: ['One thing you did really well was …', 'Your … was very clear, especially when …'] },
                  { label: 'Action', phrases: ['Next time, you could try to …', 'It might help to … because …'] }
                ]
              },
              { type: 'teacher', text: 'Allocate each group another group’s video (TB). Students complete one form per presenter. If a group did not upload a video, let them watch with another group and give feedback only.' }
            ]
          },
          {
            id: 'c3',
            short: 'Ask & answer',
            minutes: 25,
            grouping: 'Groups → Class',
            title: 'Individual questions',
            goal: 'Ask the questions you prepared — and practise answering them.',
            blocks: [
              { type: 'do', n: 1, who: 'group', text: 'Take turns to ask the individual questions you prepared. Your teacher organises this: one group at a time at the front, or two groups who watched each other’s videos together.' },
              {
                type: 'key',
                title: 'Answering well',
                points: [
                  'Listen to the whole question. If you are not sure, <b>ask to repeat or clarify</b>: “Do you mean …?”',
                  'Give a <b>direct answer</b> first, then a <b>reason</b> and an <b>example</b> (relevant, coherent, extended).',
                  'AST question: talk about <b>what you did</b> to prepare (e.g. how you used feedback from your action plans).'
                ]
              },
              {
                type: 'language',
                title: 'Answering questions',
                groups: [
                  { label: 'Buy time', phrases: ['That’s a good question. Let me think …', 'So, if I understand correctly, you’re asking …'] },
                  { label: 'Answer', phrases: ['The main reason is that …', 'For example, in Australia …', 'One challenge could be …; however, …'] },
                  { label: 'AST', phrases: ['In my last action plan, I wanted to …, so this time I …', 'The feedback I found most useful was …, because …'] }
                ]
              },
              { type: 'teacher', text: 'Organise as you think best (TB): one group at a time at the front with the reviewing group asking, OR two groups who viewed each other’s video together. Provide feedback.' }
            ]
          },
          {
            id: 'c4',
            short: 'Reflect & plan',
            minutes: 100,
            grouping: 'Groups → Alone',
            title: 'Reflection and planning',
            goal: 'Use today’s feedback and your action plans to decide exactly what to improve.',
            blocks: [
              {
                type: 'steps',
                title: 'Instructions',
                items: [
                  { who: 'alone', text: 'On your computer/device, open your <b>Research &amp; Seminar Presentations – Feedback &amp; Action Plans</b> folder.' },
                  { who: 'group', text: 'Look back at your <b>Action Plans (1) (2) and (3)</b> and discuss in your Research Summary Presentation groups the three questions below.' },
                  { who: 'alone', text: 'Use today’s peer evaluation and your reflections on your action plans to identify <b>specific areas and actions</b> for improvement for your Interactive Presentation assessment.' },
                  { who: 'alone', text: 'Continue planning and practising your presentation.' }
                ]
              },
              {
                type: 'talk',
                title: 'Discuss in your groups',
                prompts: ['Did you achieve your goals?', 'Are there any goals that you still want to work on?', 'What do you need to do to achieve these goals next time?']
              },
              { type: 'tip', text: 'Look at your <b>Monday goals</b> for the practice video (3A, saved in <b>My notebook</b> · Week 7 Day 1) and your <b>self-evaluation</b>. Did the peer feedback say the same?' },
              {
                type: 'table',
                id: 'c4-plan',
                title: 'My action plan for the Interactive Presentation',
                columns: ['Area', 'What the feedback says', 'My specific action'],
                fixed: ['Content delivery', 'Fluency &amp; pronunciation', 'Language use', 'Question &amp; Answer']
              },
              {
                type: 'rule',
                title: 'Make every action specific',
                explain: 'A good action says <b>what</b> you will do, <b>when</b> and <b>how you will check</b> it.',
                cols: ['✗ Too general', '✓ Specific'],
                pairs: [
                  ['Speak more clearly.', 'Stress one key word in each sentence; record myself tonight and check.'],
                  ['Use better grammar.', 'Check the past simple in my slides 2 and 3 before Wednesday.'],
                  ['Be more confident.', 'Practise my opening 5 times so I can say it without notes.'],
                  ['Answer questions better.', 'Answer each question with a direct answer + reason + example.']
                ]
              },
              {
                type: 'checklist',
                id: 'c4-check',
                title: 'My presentation is ready when …',
                meter: ['ready', 'Ready to present!'],
                items: ['It is 3 minutes or less (I timed it).', 'My opening gets the audience’s attention.', 'I state my strategy and evaluate it with evidence.', 'I can present without reading my notes.', 'I have practised answering clarification, probing and AST questions.', 'My slides are clear and consistent with my group’s.']
              },
              { type: 'teacher', text: 'Up to 180 minutes are available in total for peer feedback and planning (TB). Use the remaining time for practice: students present to a partner and time each other.' }
            ]
          },
          {
            id: 'c5',
            short: 'AI coaches',
            minutes: 15,
            grouping: 'Class',
            title: 'AI tools mini-demo',
            goal: 'Meet two tools you can use at home to get more feedback on your presentation skills.',
            blocks: [
              {
                type: 'tabs',
                title: 'Two AI speech coaches',
                tabs: [
                  {
                    label: '1 · Rehearse with Coach (PowerPoint)',
                    blocks: [
                      { type: 'key', title: 'Rehearse with Coach in PowerPoint (with body language enabled)', points: ['If you sign in with your <b>university email</b>, you get Microsoft 365 Education for free, which includes PowerPoint and this feature.'] },
                      {
                        type: 'cards',
                        title: 'It can give you …',
                        items: [
                          { icon: 'users', label: 'Body language feedback', text: '<b>Eye contact</b> – are you looking at the audience (camera)? · <b>Distance</b> – are you too close or too far? · <b>Gestures</b> – are your movements natural?' },
                          { icon: 'chat', label: 'Speaking feedback', text: '<b>Pace</b> – too fast or too slow? · <b>Filler words</b> like “um” or “uh” · <b>Inclusive language</b> – avoiding biased terms · <b>Pitch and tone</b> – clear and varied.' }
                        ]
                      },
                      {
                        type: 'steps',
                        title: 'How to use it (PowerPoint for the web)',
                        items: [
                          { who: 'alone', text: 'Step 1: Open your PPT, go to <b>Slide Show</b> and click on <b>Rehearse with Coach</b>.' },
                          { who: 'alone', text: 'Step 2: Enable the <b>Body Language</b> feature.' },
                          { who: 'alone', text: 'Step 3: Enable microphone and camera.' },
                          { who: 'alone', text: 'Step 4: When Coach pops up in the bottom right corner, opt out of <b>Show real time feedback</b> (it’s distracting while presenting).' },
                          { who: 'alone', text: 'Step 5: Deliver your presentation. Coach will generate a report.' }
                        ]
                      },
                      { type: 'tip', text: 'If you stop presenting mid-way, Coach still gives you a report. A delivery of <b>at least 1 minute</b> generates more meaningful feedback. Practise at home — class may be too noisy.' }
                    ]
                  },
                  {
                    label: '2 · Yoodli',
                    blocks: [
                      { type: 'key', title: 'Yoodli', points: ['Yoodli is an AI-powered speech coach that helps you practise presentations, interviews and conversations.', 'With a free account you can <b>upload up to 5 files</b> for feedback. You can also present <b>live</b>, using your slides.', 'Not signed up yet? Use your university email at yoodli.ai.'] },
                      { type: 'listening', source: 'Yoodli (YouTube)', title: 'How to upload videos', videoId: 'QUgLuXuvMic', audio: '', start: 0, clip: 'short video', transcripts: [] },
                      { type: 'listening', source: 'Yoodli (YouTube)', title: 'How to do a “live” practice using your slides', videoId: 'vEh6Fhx_ffE', audio: '', start: 0, clip: 'short video', transcripts: [] }
                    ]
                  }
                ]
              },
              {
                type: 'key',
                tone: 'warn',
                title: 'After class today',
                points: ['Use <b>Rehearse with Coach</b> (or Yoodli) to practise delivering your presentation in a quiet environment.', 'Compare the AI feedback with your peers’ feedback. Remember 7A: AI feedback is useful, but <b>you</b> decide what to change.']
              },
              { type: 'fields', id: 'c5-f', fields: [{ id: 'c5-ai', label: 'After I practise: what did the AI coach say, and do I agree?', rows: 3, placeholder: 'Coach said my pace was … I agree / don’t agree because …' }] },
              { type: 'teacher', text: 'If time permits, do a live mini demo of Rehearse with Coach — use the sample presentation PPT from W2 D5 (Interactive Presentation – analysis of a sample video) or a simple 2-slide mock PPT. Students signed up for Yoodli on Monday; they can still sign up today.' }
            ]
          }
        ]
      }
    ],
    glossary: [
      ['bias (in AI)', 'when an AI system produces results that unfairly favour or harm certain groups of people', 'AI bias can come from the training data.'],
      ['context', 'the information around something that helps to explain its meaning', 'Without context, AI can misunderstand a question.'],
      ['critical thinking', 'questioning, analysing and evaluating information before you make a judgement', 'In the age of AI, critical thinking is more needed than ever.'],
      ['rhetorical question', 'a question asked to make people think, with no answer expected', '“Have you ever wondered where your old clothes go?”'],
      ['hypothetical', 'imagined; not real (yet)', 'Imagine a hypothetical city with no cars.'],
      ['anecdote', 'a short, true and often funny story about something that happened to you', 'She started with a personal anecdote.'],
      ['clarification question', 'a question that checks the meaning of something the presenter said', 'Could you explain what you mean by “upskilling”?'],
      ['probing question', 'a question that goes deeper: it asks for reasons, effects or challenges', 'What might stop this strategy from working?'],
      ['filler words', 'sounds or words like “um”, “uh” or “like” that fill silence', 'Coach counts your filler words.'],
      ['action plan', 'a list of specific steps you will take to improve', 'Look back at your Action Plans (1)–(3).']
    ]
  };
})();
