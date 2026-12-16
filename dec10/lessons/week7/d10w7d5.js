/* DEC10 · Week 7 · Day 5 (Friday) — Interactive Presentation Assessment (day 2).
   Revised weekly map: W7 D5.12 Interactive Presentation Assessment. Teacher's Book 12A: no lesson content ("Interactive Presentation Assessment").
   This page has NO test content. It explains the assessment (from the Week 7 TB 10A review and the Week 3 check-in), helps students get
   ready and calm, reviews presentation and Q&A strategies, gives the audience a job, and a reflection after the presentation.
   Wednesday (d10w7d3) is day 1 of the same assessment; this page adds a week-in-review and a look ahead to the break and Week 8. Activity ids are the keys of saved work — never rename them. */
(function () {
  const A = 'dec10/assets/week7/';
  window.DEC15_LESSON = {
    id: 'd10w7d5',
    week: 7,
    day: 5,
    title: 'Interactive Presentation Assessment (day 2)',
    duration: 'Assessment day',
    question: 'How can I show what I really know — clearly, calmly and in 3 minutes?',
    questionKind: 'Focus question',
    questionLabel: 'Today’s focus · Interactive Presentation Assessment · day 2',
    journey: 'Today is day 2 of the Interactive Presentation Assessment. Check what it assesses, tick your checklist, warm up your voice and your opening, and refresh your strategies for answering questions. While others present, listen actively. After you present, reflect on how it went — and on how far you have come since Week 1.',
    image: A + 'hero-d10w7d5.svg',
    imageAlt: 'Illustration: assessment day 2. A student presents next to a slide with a 3:00 timer. Speech bubbles show C for a clarification question, P for a probing question and AST for an Academic Success Toolkit question. Four tiles show the criteria: content delivery, fluency and pronunciation, language use, and question and answer.',
    finish: { title: 'Week 8', text: 'After the break: the circular economy and the Interactive Discussion. Enjoy your holiday!' },
    goalShort: 'the Interactive Presentation Assessment',
    sections: [
      {
        id: 'ipa',
        number: '01',
        code: '12A',
        minutes: 180,
        tone: 'clay',
        art: 'assessment',
        title: 'Interactive Presentation Assessment',
        subtitle: 'Day 2 · get ready, stay calm, present — then reflect',
        outcome: 'You know what the Interactive Presentation Assessment checks, you are ready on the day, you use your presentation and question-answering strategies, and you reflect on how you did.',
        activities: [
          {
            id: 'a1',
            short: 'What is it?',
            minutes: 5,
            grouping: 'Alone → Pair',
            title: 'What is the Interactive Presentation Assessment?',
            goal: 'Know exactly what happens, so there are no surprises.',
            blocks: [
              {
                type: 'key',
                tone: 'warn',
                title: 'Your teacher gives the official instructions',
                points: [
                  'This page does <b>not</b> have the assessment. It helps you get ready, stay calm and reflect.',
                  'Follow your teacher’s instructions and the <b>presentation order</b> for today. Check Canvas for your group’s time.',
                  'Not sure about something? <b>Ask your teacher before the presentations start.</b>'
                ]
              },
              {
                type: 'key',
                title: 'The facts',
                points: [
                  '<b>Individual presentations put into a group:</b> you present your own strategy with your Seminar group, and you are marked individually.',
                  '<b>Up to 3 minutes</b> for each presenter.',
                  '<b>Then two sets of questions:</b> Set 1 on your <b>content</b> — one clarification and one probing question. Set 2 on the <b>Academic Success Toolkit</b> (AST).',
                  '<b>Four criteria:</b> Content delivery · Fluency &amp; pronunciation · Language use · Question &amp; Answer.',
                  '<b>It counts:</b> 12% of your final score.'
                ]
              },
              { type: 'figure', src: A + 'd2-ip-map.svg', size: 'wide', alt: 'The Interactive Presentation in one picture: individual presentations put into a group, up to 3 minutes each; then Set 1 content questions (one clarification, one probing) and Set 2, an Academic Success Toolkit question. Four criteria: content delivery, fluency and pronunciation, language use, question and answer.', caption: 'The Interactive Presentation in one picture.' },
              { type: 'text', title: 'Interactive Presentation rubric', text: '<a class="btn" href="https://canvas.sydney.edu.au/courses/76269/files/53414645?wrap=1" target="_blank" rel="noopener">Open the rubric on Canvas ↗</a>' },
              { type: 'do', n: 1, who: 'pair', text: 'Close the boxes. Explain the assessment to your partner in <b>three sentences</b>: what you do, how long, and what happens after.' }
            ]
          },
          {
            id: 'a2',
            short: 'Checklist',
            minutes: 5,
            grouping: 'Alone',
            title: 'Before you present: my checklist',
            goal: 'Check that everything is ready — your slides, your device and you.',
            blocks: [
              {
                type: 'checklist',
                id: 'a2-check',
                title: 'Tick each one',
                meter: ['ready', 'All set!'],
                items: [
                  'My slides are uploaded / open, and consistent with my group’s slides.',
                  'I know when my group presents today, and in what order.',
                  'I timed my part: 3 minutes or less.',
                  'I know my opening by heart (rhetorical question, hypothetical situation, fact or anecdote).',
                  'I can explain my strategy, my evidence and my evaluation without reading.',
                  'I know my sources and can say where my evidence comes from.',
                  'I have water, and my phone is on silent.'
                ]
              },
              { type: 'tip', text: '<b>Nervous? That’s normal.</b> Breathe in for 4, hold for 4, out for 6. Nerves mean you care. Your audience wants you to do well.' }
            ]
          },
          {
            id: 'a3',
            short: 'Warm-up',
            minutes: 10,
            grouping: 'Pair',
            title: 'Warm up your voice',
            goal: 'Speak English before you present, so your first sentence is not your first sentence of the day.',
            blocks: [
              {
                type: 'spinner',
                id: 'a3-spin',
                title: 'Easy talk — no wrong answers',
                text: 'Spin and talk with your partner for 1 minute.',
                reels: [
                  { label: 'Talk about', items: ['your favourite piece of clothing', 'the last thing you bought', 'a place in Sydney you love', 'your plans for the break', 'a skill you learned this term', 'something that made you laugh this week'] },
                  { label: 'And say', items: ['why', 'when', 'one surprising detail', 'how you felt', 'what you would change'] }
                ]
              },
              { type: 'do', n: 1, who: 'pair', text: '<b>Opening rehearsal.</b> Say your <b>first two sentences</b> to your partner. Look at them, not your notes. Then swap.' },
              {
                type: 'flip',
                title: 'Delivery reminders',
                hint: 'Tap each card.',
                items: [
                  { front: 'Chunk and pause', back: 'Pause after each idea, especially after a number or a key term. Silence is fine.' },
                  { front: 'Stress', back: 'Stress the key word in each sentence: “This strategy could <b>halve</b> emissions.”' },
                  { front: 'Eyes up', back: 'Look at the audience, not the slide. Glance at the slide, then turn back.' },
                  { front: 'Signpost', back: '“First, …”, “The main benefit is …”, “However, one challenge is …”, “To sum up, …”' }
                ]
              }
            ]
          },
          {
            id: 'a4',
            short: 'Q&A strategies',
            minutes: 10,
            grouping: 'Alone → Pair',
            title: 'Answering the questions',
            goal: 'Refresh how to answer clarification, probing and AST questions well.',
            blocks: [
              {
                type: 'cards',
                title: 'Three kinds of question',
                items: [
                  { label: 'Clarification', text: 'Checks the meaning of something you said. <i>“Could you explain what you mean by …?”</i> → Explain simply, with an example.' },
                  { label: 'Probing', text: 'Goes deeper: reasons, effects, challenges. <i>“What might stop this strategy from working?”</i> → Give your view + a reason + evidence.' },
                  { label: 'AST', text: 'About how you prepared and used your academic skills. <i>“How did you use feedback to prepare?”</i> → Talk about what <b>you did</b>, with a specific example.' }
                ]
              },
              {
                type: 'quiz',
                id: 'a4-q',
                title: 'Which answer is better?',
                items: [
                  {
                    q: 'Probing question: “What could be a challenge if Australia introduced this strategy?”',
                    options: ['Cost.', 'One challenge could be the cost, because companies would need to buy new equipment. For example, … However, government incentives could help with this.'],
                    answer: 'One challenge could be the cost, because companies would need to buy new equipment. For example, … However, government incentives could help with this.',
                    why: 'Relevant, coherent and <b>extended</b>: a direct answer + reason + example + evaluation.'
                  },
                  {
                    q: 'AST question: “How did you use feedback to prepare for this presentation?”',
                    options: ['Feedback is very important for students.', 'My peers said I read from my notes, so this time I practised five times with Rehearse with Coach and kept only key words on my slides.'],
                    answer: 'My peers said I read from my notes, so this time I practised five times with Rehearse with Coach and kept only key words on my slides.',
                    why: 'It talks about <b>what you did</b>, with a specific example — not general ideas.'
                  },
                  {
                    q: 'You don’t understand the question. What do you say?',
                    options: ['Sorry, could you repeat the question, please? / Do you mean …?', 'Say nothing and wait.'],
                    answer: 'Sorry, could you repeat the question, please? / Do you mean …?',
                    why: 'Asking for clarification is a skill, not a mistake.'
                  }
                ]
              },
              { type: 'download', id: 'ip-questions', note: 'Read the question types one more time.' },
              {
                type: 'language',
                title: 'Answering questions',
                groups: [
                  { label: 'Buy time', phrases: ['That’s a good question. Let me think …', 'So, if I understand correctly, you’re asking …'] },
                  { label: 'Answer', phrases: ['The main reason is that …', 'For example, …', 'One challenge could be …; however, …'] },
                  { label: 'AST', phrases: ['In my action plan, I wanted to …, so I …', 'The feedback I found most useful was …'] }
                ]
              }
            ]
          },
          {
            id: 'a5',
            short: 'Listen actively',
            minutes: 125,
            grouping: 'Class',
            title: 'While others present: listen actively',
            goal: 'Be a good audience — and learn from your classmates.',
            blocks: [
              {
                type: 'key',
                title: 'Be the audience you want',
                points: ['Phones away. Look at the presenter and show you are listening.', 'Do not talk or move around during a presentation.', 'Clap at the end of each group.']
              },
              {
                type: 'fields',
                id: 'a5-f',
                title: 'My listening notes (optional — for your own learning)',
                fields: [
                  { id: 'a5-open', label: 'The best opening I heard today, and why it worked', rows: 2 },
                  { id: 'a5-idea', label: 'One strategy or idea I found interesting', rows: 2 },
                  { id: 'a5-lang', label: 'Useful language I heard (a phrase I want to use)', rows: 2 }
                ]
              },
              { type: 'teacher', text: 'Follow the DEC team’s instructions for the assessment, the presentation order and the questions. Time each presenter (3 minutes). Groups who presented on Wednesday can listen, learn and complete the week review below.' }
            ]
          },
          {
            id: 'a6',
            short: 'Reflect',
            minutes: 15,
            grouping: 'Alone',
            title: 'After you present: reflection',
            goal: 'Think about what went well and what you will take into Week 10’s Interactive Discussion.',
            blocks: [
              {
                type: 'scale',
                id: 'a6-scale',
                title: 'How do you feel about your presentation?',
                statement: 'I showed what I can really do.',
                ends: ['Not at all', 'Completely']
              },
              {
                type: 'fields',
                id: 'a6-f',
                title: 'My reflection',
                fields: [
                  { id: 'a6-good', label: 'What went well? (Give one specific example.)', rows: 2 },
                  { id: 'a6-hard', label: 'What was difficult — the presentation or the questions? Why?', rows: 2 },
                  { id: 'a6-plan', label: 'One action for the Interactive Discussion (Week 10)', rows: 2, placeholder: 'In the discussion, I will …' }
                ]
              },
              {
                type: 'language',
                title: 'Reflection language',
                groups: [
                  { label: 'Went well', phrases: ['I was pleased that I …', 'My opening worked well because …'] },
                  { label: 'Difficult', phrases: ['I found it hard to … when …', 'I wasn’t expecting the question about …'] },
                  { label: 'Next time', phrases: ['Next time, I will …', 'In Week 10, I want to …'] }
                ]
              },
              { type: 'sticky', title: 'Well done!', text: 'You researched, planned, practised, received feedback and presented. That is exactly what university asks you to do. 🎉', color: 'green' }
            ]
          },
          {
            id: 'a7',
            short: 'Look ahead',
            minutes: 10,
            grouping: 'Pair → Class',
            title: 'Looking back, looking ahead',
            goal: 'Connect this week’s skills to the Interactive Discussion in Week 10.',
            blocks: [
              {
                type: 'talk',
                title: 'Talk with a partner',
                prompts: [
                  'Which skill from this week will help you most in the Interactive Discussion: questioning an argument, persuasive language, synthesising sources, or answering questions?',
                  'What is one thing you want to do over the break to keep your English active?'
                ]
              },
              {
                type: 'key',
                title: 'After the break (Week 8)',
                points: ['Classes start again on <b>Tuesday 5 January</b>.', 'Week 8 topic: <b>the circular economy</b> — you already know some key ideas from this week (Design for circularity).', 'The Interactive Discussion (Week 10) builds on today: listening, asking and answering questions, and responding to other people’s views.']
              },
              { type: 'teacher', text: 'Optional if time allows after the assessment. Skip it if presentations run late.' }
            ]
          }
        ]
      }
    ],
    glossary: [
      ['clarification question', 'a question that checks the meaning of something the presenter said', 'Could you explain what you mean by “upskilling”?'],
      ['probing question', 'a question that goes deeper: it asks for reasons, effects or challenges', 'What might stop this strategy from working?'],
      ['Academic Success Toolkit (AST)', 'the academic skills you practised in the course, e.g. feedback literacy, digital literacy and AI', 'Set 2 questions are about the AST.'],
      ['criteria', 'the standards used to judge your work', 'There are four criteria for the Interactive Presentation.'],
      ['signpost', 'a phrase that tells the audience where you are in your talk', '“To sum up, …” is a signpost.']
    ]
  };
})();
