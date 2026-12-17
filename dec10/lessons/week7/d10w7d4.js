/* DEC10 · Week 7 · Day 4 (Thursday) — Greenwashing: listen, combine, stay flexible.
   Built from the Week 7 Teacher's Book, ordered by the revised weekly map (each Day page holds what is TAUGHT that weekday).
   Taught on THURSDAY: W7 D2. 4A Listening to speak (120 min) · W7 D2. 5A Mediation (90 min) · W7 D2. 6A STAR moment (30 min).
   Texts: ABC News (2023) transcript "abcgreen" (Text B), Giraldi et al. (2024) "giraldi" (Text A), Adamkiewicz et al. (2022) "adamk" (Text C)
   in sources.js — never changed here. The TB "after class" Yoodli sign-up (5A) was moved to Monday, because Tuesday's 10A uses it.
   Answers the Teacher's Book does not give are marked "Suggested".
   4A and 5A (v9.22): plain English in four stages — Lead-in · Before you listen/read (blocking words) · While you listen/read (TB tasks, unchanged) ·
   After you listen/read (bingo, shop role play, open-mind ping-pong, talk show, Jeopardy team quiz).
   Students also share ideas on the page (Class discussion under each activity, Write together, shared tables) and in live class votes (type 'vote', js/wall.js) and sorting puzzles. Activity ids are the keys of saved work — never rename them. */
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
    journey: 'Play clothes bingo and talk about your own shopping. Learn six key words, then watch a short TV report on “greenwashing” (when brands pretend to be green) and take notes. Act out a role play in a clothes shop and practise keeping an open mind. After the break, read one more short text, mix ideas from three sources like a smoothie, and run a TV talk show. Finish with a team quiz and a STAR moment.',
    image: A + 'hero-d10w7d4.svg',
    imageAlt: 'Illustration: a TV shows a news report about greenwashing. A clothing label is being painted green. Three source cards — Text A, Text B and Text C — are joined by arrows into one synthesis card.',
    finish: { title: 'Friday', text: 'Interactive Presentation Assessment · day 2' },
    goalShort: 'the Interactive Discussion (Week 10) and your integrated writing',
    sections: [
      /* ═══════════════════════════════ 4A LISTENING TO SPEAK ═══════════════════════════════
         v9.22: plain English and four clear stages — Lead-in (a1) · Before you listen (a2) · While you listen (a3–a5) ·
         After you listen (a6–a8). The TB listening tasks (gist, notes, Questions 1–7) are unchanged. */
      {
        id: 'listening',
        number: '01',
        code: '4A',
        minutes: 120,
        tone: 'teal',
        art: A + 's-d4-listening.svg',
        title: 'Listening to speak',
        subtitle: 'Watch a TV report: how do brands trick shoppers with “green” words?',
        outcome: 'You can take notes while you watch a video, answer questions about it, use simple phrases to give your opinion and persuade people, and say when you change your mind.',
        activities: [
          /* ───────── a1 · Lead-in (15) ───────── */
          {
            id: 'a1',
            short: 'Lead-in',
            minutes: 15,
            grouping: 'Class → Pairs',
            art: A + 'v-d10w7d4-a1.svg',
            title: 'Lead-in: you and your clothes',
            goal: 'Talk about your own clothes and shopping. Then choose the best EU idea for greener clothes.',
            blocks: [
              { type: 'do', n: 1, who: 'class', text: 'Stand up and walk around. Ask your classmates the questions. When someone says <b>yes</b>, write their name in the box. Get four names in a row and shout <b>BINGO!</b>' },
              {
                type: 'bingo',
                id: 'a1-bingo',
                title: 'Clothes bingo',
                hint: 'Ask a question, listen, then ask one more: “Why?” or “Tell me more!”. One name per box.',
                squares: [
                  { text: 'bought clothes online this month', ask: 'Did you buy any clothes online this month?' },
                  { text: 'has clothes they have <b>never</b> worn', ask: 'Do you have any clothes you’ve never worn?' },
                  { text: 'has fixed (repaired) a piece of clothing', ask: 'Have you ever fixed your clothes?' },
                  { text: 'gave old clothes to a friend or a charity shop', ask: 'What do you do with your old clothes?' },
                  { text: 'reads the label before they buy', ask: 'Do you read the label before you buy?' },
                  { text: 'has bought second-hand clothes', ask: 'Have you ever bought second-hand clothes?' },
                  { text: 'has a favourite clothes brand', ask: 'What’s your favourite brand? Why?' },
                  { text: 'thinks they have too many clothes', ask: 'Do you have too many clothes?' },
                  { text: 'would pay more for clothes that are good for the planet', ask: 'Would you pay more for “green” clothes?' },
                  { text: 'has a piece of clothing that is more than 5 years old', ask: 'What is your oldest piece of clothing?' },
                  { text: 'knows where their T-shirt was made', ask: 'Where was your T-shirt made? Check the label!' },
                  { text: 'buys clothes when they feel bored or sad', ask: 'Do you ever shop when you’re bored?' },
                  { text: 'has swapped or rented clothes', ask: 'Have you ever swapped or rented clothes?' },
                  { text: 'saw a “green” or “eco” label this week', ask: 'Have you seen an “eco” label this week?' },
                  { text: 'usually buys the cheapest option', ask: 'Is price the most important thing for you?' },
                  { text: 'bought something on sale and never used it', ask: 'Have you ever bought something on sale and never used it?' }
                ]
              },
              { type: 'talk', title: 'Tell your partner', prompts: ['Who did you find? Tell your partner one <b>surprising</b> answer.', 'Are you a careful shopper or a fast shopper? Why?'] },
              { type: 'do', n: 2, who: 'pair', text: 'On Monday you read about the EU’s plan for clothes (the Textile Strategy). Here are its six actions in simple words. Tap a number to read each one.' },
              {
                type: 'hotspot',
                src: A + 'f-eu-actions.svg',
                size: 'wide',
                title: 'The EU’s six actions for clothes',
                hint: 'Tap a number to read the action.',
                alt: 'The EU’s six actions for clothes, in six tiles: clothes that last longer, clear information and a digital passport, stop making too many clothes, stop microplastics, stop greenwashing, help reuse and repair.',
                spots: [
                  { x: 7, y: 32, label: '1', color: '#e9a23b', title: 'Action 1 · Clothes that last', text: 'Make clothes that last longer and are easy to repair and recycle. Use more recycled material.' },
                  { x: 38, y: 32, label: '2', color: '#14293a', title: 'Action 2 · Clear information', text: 'Give shoppers clear information, with a <b>digital passport</b> for each product: scan it and see what it is made of and where it comes from.' },
                  { x: 69, y: 32, label: '3', color: '#c4562f', title: 'Action 3 · Make less', text: 'Stop making (and buying) too many clothes. Don’t destroy clothes that nobody bought or that people sent back.' },
                  { x: 7, y: 67, label: '4', color: '#3a8fc6', title: 'Action 4 · Microplastics', text: 'Stop tiny pieces of plastic (<b>microplastics</b>) coming off clothes made from plastic fibres, for example in the washing machine.' },
                  { x: 38, y: 67, label: '5', color: '#4c9a4a', title: 'Action 5 · Stop greenwashing', text: 'Stop brands saying they are “green” when it isn’t true. Help shoppers understand what is really sustainable.' },
                  { x: 69, y: 67, label: '6', color: '#7a4a8c', title: 'Action 6 · Reuse and repair', text: 'Help businesses that reuse, repair, rent or resell clothes.' }
                ]
              },
              { type: 'vote', id: 'a1-vote', title: 'Your pick', question: 'Which action is the <b>best idea</b>?', options: ['1 · Clothes that last longer', '2 · Clear information and a digital passport', '3 · Stop making too many clothes', '4 · Stop microplastics', '5 · Stop greenwashing', '6 · Help reuse and repair'], note: 'Then tell your partner why.' },
              {
                type: 'talk',
                title: 'Talk in pairs',
                prompts: [
                  'Which action do you like most? Why?',
                  'Have you seen any of these actions in real life, in any country?',
                  'What could stop the action from working?'
                ]
              },
              {
                type: 'language',
                title: 'Useful language',
                groups: [
                  { label: 'Say what you like', phrases: ['I think action … is the best because …', 'This could really help because …'] },
                  { label: 'Give an example', phrases: ['For example, in my country …', 'I’ve seen this in …'] },
                  { label: 'Say what could go wrong', phrases: ['The problem is …', 'It might be hard because …', 'Brands might not want to …'] }
                ]
              },
              { type: 'do', n: 3, who: 'class', text: 'Post one idea in the <b>Class discussion</b> below: <b>action number + one problem</b> (e.g. “3 – big brands want to stay special”). Then react to two classmates’ ideas.' },
              { type: 'teacher', text: '<b>Bingo:</b> about 7 minutes. Stop when the first student shouts BINGO, then ask two or three students for a surprising answer. <b>EU actions:</b> if students need an example, tell them about <b>Burberry and Gucci</b>, who burned unsold clothes to keep their brands “exclusive” (action 3).' },
              { type: 'teacher', text: '<b>Before class:</b> open the lesson with “Come to this page”; turn on the answers switch only when you check. Groups: pairs for a1–a6, pairs or groups of 3–4 for a7/a8. <br><b>Live votes</b> (a1, a3, a5, a7, a8, b6): the class result appears as soon as students vote, with their initials. You see the result without voting, and “Clear the votes” starts a poll again.' }
            ]
          },
          /* ───────── a2 · Before you listen: key words (10) ───────── */
          {
            id: 'a2',
            short: 'Key words',
            minutes: 10,
            grouping: 'Pairs',
            art: A + 'v-d10w7d4-a2.svg',
            title: 'Before you listen: key words',
            goal: 'Learn six words that will help you understand the video.',
            blocks: [
              {
                type: 'key',
                title: 'What is greenwashing?',
                points: [
                  '<b>Greenwashing</b> = when a company says its product is “green” (good for the planet), but this is not really true.',
                  'Example: a T-shirt says “eco-friendly” in big green letters, but nobody has checked it and there is no proof.'
                ]
              },
              { type: 'do', n: 1, who: 'pair', text: 'Read Mia’s story. Guess the meaning of the words in <b>bold</b>. Then match each word to its meaning.' },
              {
                type: 'text',
                title: 'Mia goes shopping',
                text: 'Mia wants a new jacket. She finds a nice <b>garment</b> with a big green label: “Kind to the planet!”. But this is a <b>vague</b> claim. What does it really mean? Her friend says, “Brands can write anything they like. It’s like <b>the Wild West</b>: there are no rules!” Now Mia doesn’t trust green labels any more. Her trust is <b>compromised</b>. Then she sees another jacket. It has a label from <b>third party certification</b>: an independent group checked it. Mia buys it. Her friend smiles: “Good choice. Lots of small green shops have <b>gone under</b> because big brands are cheaper.”'
              },
              {
                type: 'match',
                id: 'a2-match',
                title: 'Match the words',
                hint: 'Tap a word, then its meaning.',
                left: ['garment', 'vague', 'the Wild West', 'compromised', 'third party certification', 'go under'],
                right: ['a piece of clothing', 'not clear; it has no exact meaning', 'a place or situation with no rules', 'weaker; people can’t trust it now', 'an independent group checks the claim and gives a label', 'to fail and close (a business)']
              },
              { type: 'tip', text: '<b>Two names in the video:</b> the <b>ACCC</b> is the Australian government group that protects shoppers and checks that businesses tell the truth. <b>MyGov</b> is the Australian government website for services (tax, health …).' },
              { type: 'teacher', text: 'Teach only these words. Quick checks: “Is ‘eco-friendly’ vague or exact?” (vague) · “If a shop goes under, is it still open?” (no) · “Who gives third party certification — the brand or another group?” (another group).' }
            ]
          },
          /* ───────── a3 · While you listen 1: main idea (5) ───────── */
          {
            id: 'a3',
            short: 'Main idea',
            minutes: 5,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-a3.svg',
            title: 'While you listen 1: the main idea',
            goal: 'Watch the first 52 seconds. What is this part about?',
            blocks: [
              { type: 'vote', id: 'a3-vote', title: 'Guess first', question: 'The first 52 seconds are probably about …', options: ['how clothes are recycled', 'different types of consumers', 'new laws in Australia'], note: 'Then watch and find out.' },
              { type: 'do', n: 1, who: 'alone', text: 'Watch the first part only (<b>0:00–0:52</b>). What is it about? Was your guess right?' },
              { type: 'listening', source: 'ABC News (2023)', title: 'How to spot “greenwashing” terms in fashion, food and cosmetics', videoId: 'H5ZLVjSpMpU', audio: '', start: 0, clip: 'play 0:00–0:52 · speed 0.95', transcripts: [['abcgreen', 'Transcript']] },
              { type: 'fields', id: 'a3-f', fields: [{ id: 'a3-gist', label: 'This part is about …', rows: 2 }] },
              { type: 'teacher', text: '<b>Important:</b> play the video at custom speed <b>0.95</b> (0.85–0.9 for a weaker class). After the clip, look at the class vote: who guessed “different types of consumers”?' }
            ],
            answers: { title: 'Sample answer (Teacher’s Book)', items: [['Focus', 'Different types of consumers. Those who are willing to pay more for sustainably produced products and those for whom the lower price point is the main consideration.']] }
          },
          /* ───────── a4 · While you listen 2: notes (10) ───────── */
          {
            id: 'a4',
            short: 'Notes',
            minutes: 10,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-a4.svg',
            title: 'While you listen 2: take notes',
            goal: 'Watch the whole video and take short notes under five headings.',
            blocks: [
              { type: 'figure', src: A + 'f-video-map.svg', size: 'wide', alt: 'A map of the video. 0:00 to 0:52: gist, listen only. Then the whole video, with pauses at 2:22 and 5:06 to organise your notes. The five note-taking headings: types of consumers; greenwashing in the fashion industry; regulatory responses; consumer related roles and actions; the value of sustainable branding.', caption: 'When to listen and when to sort out your notes.' },
              {
                type: 'cards',
                title: 'What the five headings mean',
                numbered: true,
                items: [
                  { label: 'Types of consumers', text: 'What kinds of shoppers are there?' },
                  { label: 'Greenwashing in the fashion industry', text: 'How do clothes brands trick shoppers?' },
                  { label: 'Regulatory responses', text: 'What should the government do? (rules and laws)' },
                  { label: 'Consumer related roles and actions', text: 'What can shoppers do?' },
                  { label: 'The value of sustainable branding', text: 'How much more money can a “green” brand make?' }
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: 'Now watch the <b>whole</b> video. Write short notes under each heading: key words, numbers and names, not full sentences. Your teacher will stop the video two times so you can sort out your notes. You will use these notes again this week.' },
              { type: 'listening', source: 'ABC News (2023)', title: 'How to spot “greenwashing” terms in fashion, food and cosmetics', videoId: 'H5ZLVjSpMpU', audio: '', start: 0, clip: 'the whole video · speed 0.95 · pauses at 2:22 and 5:06', transcripts: [['abcgreen', 'Transcript']] },
              {
                type: 'table',
                id: 'a4-tab',
                title: 'Note-taking headings',
                columns: ['Heading', 'My notes'],
                fixed: ['Types of consumers', 'Greenwashing in the fashion industry', 'Regulatory responses', 'Consumer related roles and actions', 'The value of sustainable branding']
              },
              { type: 'tip', text: '<b>Fast notes:</b> use symbols and short forms, e.g. <b>gov’t</b> (government), <b>→</b> (leads to), <b>↑</b> (more), <b>≠</b> (not the same), <b>e.g.</b> (for example).' },
              { type: 'key', title: 'Notes in the test', points: ['In the DEC Listening and Reading to Write assessment, you use your listening notes for your <b>writing</b>.', 'You do <b>not</b> use them to answer the listening questions.'] },
              { type: 'teacher', text: 'Pause at <b>2 min 22 s</b> and at <b>5 min 06 s</b>. Students use these notes in all their speaking tasks this week, and the seminar group with fashion as their theme can use them too.' }
            ]
          },
          /* ───────── a5 · While you listen 3: check and answer (20) ───────── */
          {
            id: 'a5',
            short: 'Questions 1–7',
            minutes: 20,
            grouping: 'Pairs → Alone',
            art: A + 'v-d10w7d4-a5.svg',
            title: 'While you listen 3: check your notes and answer',
            goal: 'Compare notes with a partner, watch again, then answer seven questions.',
            blocks: [
              {
                type: 'steps',
                items: [
                  { who: 'pair', text: 'Compare your notes with a partner. What did you miss? Ask: “What did you write for …?”' },
                  { who: 'class', text: 'Watch the video again. Add to your notes.' },
                  { who: 'alone', text: 'Now answer the questions. You can look at your notes.' }
                ]
              },
              {
                type: 'quiz',
                id: 'a5-q12',
                title: 'Questions 1–2 · Choose the right answer',
                items: [
                  { q: 'Question 1 · Greenwashing in the fashion industry', options: ['increases the production costs for green garments', 'ensures stricter regulatory practices in the sector', 'leads to disengagement and mistrust', 'leads to more green packaging solutions'], answer: 'leads to disengagement and mistrust', why: 'C. Shoppers stop trusting green claims and stop caring.' },
                  { q: 'Question 2 · To address greenwashing, governments need to', options: ['incentivise sustainable brands', 'encourage consumers to spend less on fashion', 'hire external auditing services', 'verify garment certificates and labels'], answer: 'verify garment certificates and labels', why: 'D. The speakers want the government to check claims, labels and certificates.' }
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
              { type: 'vote', id: 'a5-vote6', title: 'Class vote · Question 6 first', question: 'In discussing current regulations, Andrew expresses …', options: ['cautious optimism', 'concerns about costs', 'frustration and disbelief', 'lack of hope'], note: 'Then answer Questions 6–7 below.' },
              {
                type: 'quiz',
                id: 'a5-q67',
                title: 'Questions 6–7 · Choose the right answer',
                items: [
                  { q: 'Question 6 · In discussing current regulations, Andrew expresses', options: ['cautious optimism', 'concerns about costs', 'frustration and disbelief', 'lack of hope'], answer: 'frustration and disbelief', why: 'Suggested: “We need to have government regulations in this space, and I’m surprised there’s not more, to be honest.”' },
                  { q: 'Question 7 · What is Lucienne’s overall message?', options: ['people need more education in fashion science', 'companies must change their marketing approach', 'consumers should be proactive, but supported by regulation', 'it’s primarily the consumer’s responsibility to take action'], answer: 'consumers should be proactive, but supported by regulation', why: 'Suggested: shoppers should look for specific claims, but “I don’t believe that the onus should be on the consumer … let’s put some regulations in place.”' }
                ]
              },
              { type: 'tip', text: '<b>Word limits:</b> “good for the environment” is in the video, but it has <b>4 words</b>. In the test, an answer with too many words is wrong, even if the meaning is right.' },
              { type: 'teacher', text: 'Before you open the answers switch, look at the class vote on Question 6. If the class is split, replay the sentence “I’m surprised there’s not more, to be honest”.' }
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
          /* ───────── a6 · After you listen 1: phrases to make your point (10) ───────── */
          {
            id: 'a6',
            short: 'Make your point',
            minutes: 10,
            grouping: 'Alone → Pairs',
            art: A + 'v-d10w7d4-a6.svg',
            title: 'After you listen 1: phrases to make your point',
            goal: 'Learn simple phrases from the video to explain your idea and to persuade people.',
            blocks: [
              {
                type: 'key',
                title: 'Two jobs for your phrases',
                points: [
                  '<b>Build an argument</b> = explain your idea step by step. “It really depends on …” · “There’s a rise in …, however …” · “Specific examples of this include …”',
                  '<b>Persuade</b> = make people agree with you or do something. “We need to … in order to …” · “The best way to … is to …”'
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: 'Read what the speakers said in the video (spoken, informal). Then read how you could say it in a class discussion. Tap “What changed?”.' },
              {
                type: 'pairs',
                title: 'From the video → in a class discussion',
                hint: 'Read the video line, then the discussion version.',
                items: [
                  { from: 'So, there’s definitely, [[as Andrew was saying]], a rise in consciousness around sustainability... But [[on the flip side]], we’re also seeing a rise in ultra-fast fashion.', to: '[[As the previous speaker said]], more people care about sustainability; [[however]], ultra-fast fashion is also growing.', tag: 'Refer to another speaker + contrast', note: '“As Andrew was saying” links your point to someone else’s: very useful in the Interactive Discussion.' },
                  { from: 'So, some of the terms to look at are [[things like]] saying zero emissions, or biodegradable, or it’s good for the environment...', to: '[[Specific examples of]] these terms [[include]] “zero emissions” and “biodegradable”.', tag: 'Give examples', note: '“things like” → “specific examples include”' },
                  { from: 'They’re [[playing on your emotional responses]] towards the brand and wanting to do something nice for the environment.', to: 'These claims [[appeal to]] shoppers’ feelings, [[but in reality]] there may be no proof.', tag: 'Persuade: show the trick' },
                  { from: 'It’s [[really important]] when you’re a consumer to be looking for specificity... As detailed as possible.', to: '[[It is crucial for shoppers to]] look for clear, detailed claims [[if they want to]] avoid greenwashing.', tag: 'Persuade: tell people what to do' },
                  { from: 'We need to have government regulations in this space... there needs to be some enforcement there in place', to: '[[We need]] government rules and checks [[in order to]] stop companies lying.', tag: 'Persuade: ask for change' }
                ]
              },
              {
                type: 'tabs',
                title: 'Sentence stems',
                tabs: [
                  { label: 'Build an argument', blocks: [{ type: 'text', list: ['“It really depends on ...”', '“There’s a rise in..., however, we also see...”', '“It’s important to consider... when...”', '“We know that..., but at the same time...”', '“Specific examples of this include...”'] }] },
                  { label: 'Persuade', blocks: [{ type: 'text', list: ['“They are appealing to your..., but in reality...”', '“The best way to ensure... is to...”', '“It’s crucial for consumers to... if they want to...”', '“We need to... in order to...”', '“This approach encourages... even though...”', '“By doing this, consumers can...”'] }] }
                ]
              },
              {
                type: 'sort',
                id: 'a6-sort',
                title: 'Quick puzzle · argument or persuade?',
                hint: 'Drag (or tap) each stem into the right box. Then check.',
                buckets: [{ label: 'Build an argument' }, { label: 'Persuade' }],
                items: [
                  { text: 'They are appealing to your …, but in reality …', answer: 1 },
                  { text: 'It really depends on …', answer: 0 },
                  { text: 'We need to … in order to …', answer: 1 },
                  { text: 'It’s important to consider … when …', answer: 0 },
                  { text: 'The best way to ensure … is to …', answer: 1 },
                  { text: 'There’s a rise in …, however, we also see …', answer: 0 },
                  { text: 'By doing this, consumers can …', answer: 1 },
                  { text: 'We know that …, but at the same time …', answer: 0 },
                  { text: 'It’s crucial for consumers to … if they want to …', answer: 1 },
                  { text: 'Specific examples of this include …', answer: 0 }
                ]
              },
              { type: 'do', n: 2, who: 'class', text: 'Finish this sentence about clothes or shopping and post it in the <b>Class discussion</b> below: <b>“There’s a rise in …, however, we also see …”</b> (e.g. “There’s a rise in second-hand shops, however, we also see more cheap online fashion.”) Then react to the sentence you like best.' },
              { type: 'teacher', text: 'Keep this short so there is time for the role play. Point out that the video is spoken and informal, and that “As Andrew was saying” refers to another speaker. In the Class discussion, read out two or three sentences and praise a correct “however”.' }
            ]
          },
          /* ───────── a7 · After you listen 2: spin, then role play (20) ───────── */
          {
            id: 'a7',
            short: 'Shop role play',
            minutes: 20,
            grouping: 'Groups → Pairs',
            art: A + 'v-d10w7d4-a7.svg',
            title: 'After you listen 2: spin and speak, then a shop role play',
            goal: 'Use the phrases in a quick speaking game, then act out a real-life conversation in a clothes shop.',
            cowrite: true,
            blocks: [
              { type: 'do', n: 1, who: 'group', text: '<b>Spin and speak (5 minutes).</b> Spin to get a <b>topic</b> and a <b>stem</b>. Answer the question with that stem in about 30 seconds. Use your notes from the video. The others ask you one question. Then the next person spins.' },
              {
                type: 'spinner',
                id: 'a7-spin',
                title: 'Spin a topic and a stem',
                text: 'Answer the topic question with the stem.',
                note: 'Spin, speak for about 30 seconds, then pass the turn.',
                reels: [
                  { label: 'Topic', items: ['How can brands be really green, not just say it?', 'How do brands trick shoppers with green words?', 'Who should check that brands tell the truth?'] },
                  { label: 'Stem', items: ['It really depends on …', 'There’s a rise in …, however, we also see …', 'It’s important to consider … when …', 'We know that …, but at the same time …', 'Specific examples of this include …', 'They are appealing to your …, but in reality …', 'The best way to ensure … is to …', 'It’s crucial for consumers to … if they want to …', 'We need to … in order to …', 'This approach encourages … even though …', 'By doing this, consumers can …'] }
                ]
              },
              { type: 'vote', id: 'a7-vote', title: 'Quick vote', question: 'Which greenwashing trick fools shoppers <b>most often</b>?', options: ['vague words like “eco-friendly” or “natural”', 'green packaging and nature pictures', 'a small “eco” collection in a big fast-fashion brand', 'labels and certificates with no clear proof'], note: 'Tell your group why.' },
              { type: 'do', n: 2, who: 'pair', text: '<b>Get ready for the role play.</b> Andrew and Lucienne say: look for <b>specific</b> claims. Tap every <b>vague</b> claim on these three labels.' },
              {
                type: 'spot',
                id: 'a5-spot',
                label: 'Label detective',
                title: 'Which claims are vague?',
                hint: 'Tap every VAGUE claim. A specific claim (you can check it) is not vague.',
                paras: [
                  'T-shirt label: [[*Eco-friendly]] cotton tee. [[*Kind to the planet]]. Made with [[70% recycled polyester]].',
                  'Jeans tag: [[*100% natural]] and [[*good for the environment]]. [[Organic cotton certified by an independent organisation]].',
                  'Jacket box: [[*Green packaging]]. [[*Zero emissions]] factory. [[Free repairs for two years]].'
                ]
              },
              { type: 'do', n: 3, who: 'pair', text: '<b>Role play (10 minutes).</b> Choose a card each and read it. Act out the conversation (about 3 minutes). Then swap roles. Did the shopper buy it?' },
              {
                type: 'tabs',
                title: 'Role cards',
                tabs: [
                  { label: 'Round 1 · In the shop', blocks: [{ type: 'cards', items: [
                    { label: 'Shopper', text: 'You want a jacket that is <b>really</b> good for the planet. This one says “Eco-friendly” and “Kind to the planet”. Ask questions: What is it made of? Where was it made? Is there a certificate? Don’t buy it if the answers are vague!' },
                    { label: 'Shop assistant', text: 'You work in a fashion shop. You want to sell this jacket ($120). Tell the shopper it is green and try to persuade them. You don’t know all the details … but stay friendly and positive!' }
                  ] }] },
                  { label: 'Round 2 · The ACCC calls', blocks: [{ type: 'cards', items: [
                    { label: 'ACCC officer', text: 'You check that brands tell the truth. The brand’s jeans say “100% natural” and “zero emissions factory”. Ask the brand manager for proof. If there is no proof, the brand must change the label.' },
                    { label: 'Brand manager', text: 'Your brand sells lots of jeans with green labels. Defend your brand. You only have proof for one thing (the cotton is certified). Try to persuade the officer, or say sorry and promise to change.' }
                  ] }] }
                ]
              },
              {
                type: 'chat',
                title: 'Example: how it can start',
                right: 'Shop assistant',
                lines: [
                  ['Shopper', 'Hi. This jacket says “eco-friendly”. <mark>Can you tell me exactly</mark> what it’s made of?'],
                  ['Shop assistant', 'Sure! It’s made with recycled materials. <mark>By buying this, you can</mark> help the planet.'],
                  ['Shopper', 'OK, but <mark>what percentage</mark> is recycled? <mark>Is there a certificate?</mark>'],
                  ['Shop assistant', 'Hmm, I’m not sure … but it has green packaging!'],
                  ['Shopper', 'Sorry, <mark>that’s a bit vague</mark>. <mark>I think I’ll leave it, thanks.</mark>']
                ]
              },
              {
                type: 'language',
                title: 'Useful language for the role play',
                groups: [
                  { label: 'Ask for details', phrases: ['Can you tell me exactly …?', 'What percentage is recycled?', 'Where was it made?', 'Is there a certificate?'] },
                  { label: 'Persuade', phrases: ['By buying this, you can …', 'The best way to … is to …', 'It’s crucial to …'] },
                  { label: 'Say no politely', phrases: ['Sorry, that’s a bit vague.', 'I need more information.', 'I think I’ll leave it, thanks.'] }
                ]
              },
              { type: 'do', n: 4, who: 'class', text: 'Have you seen a green claim on clothes, food or cosmetics? Post it in the <b>Class discussion</b> below and say: is it vague or specific? Your classmates vote with a reaction.' },
              { type: 'teacher', text: 'Spin and speak: 5 min · label detective: 2 min · role play: 10 min (two rounds; Round 2 is for fast pairs) · class feedback: 3 min. Ask two pairs to perform for the class. Ask the class: “Did the shopper buy it? Why / why not?” Listen for the stems and the questions for details.' }
            ]
          },
          /* ───────── a8 · After you listen 3: keep an open mind (30) ───────── */
          {
            id: 'a8',
            short: 'Open mind',
            minutes: 30,
            grouping: 'Groups',
            art: A + 'v-d10w7d4-a8.svg',
            title: 'After you listen 3: keep an open mind',
            goal: 'Talk about who can make clothes greener, and show that you can change your mind.',
            cowrite: true,
            blocks: [
              { type: 'vote', id: 'a8-before', title: 'Before you talk', question: 'Who has the <b>most power</b> to make fashion greener?', options: ['shoppers', 'fashion brands and designers', 'governments (laws and rules)', 'recyclers and factories'], note: 'You will vote again at the end.' },
              {
                type: 'key',
                title: 'Being flexible = keeping an open mind',
                points: [
                  'Being <b>flexible</b> means you listen to other people and you can <b>change your mind</b> when you hear a good reason.',
                  '✗ “Recycling is the only answer. End of story.” → ✓ “Recycling helps, but maybe it isn’t enough on its own.”',
                  '✗ “Shoppers just don’t care.” → ✓ “At first I thought shoppers don’t care, but maybe they just don’t have enough information.”',
                  '✗ “Rules never work.” → ✓ “Rules might not work everywhere, but they could help.”'
                ]
              },
              {
                type: 'sort',
                id: 'a8-sort',
                title: 'Quick puzzle · closed mind or open mind?',
                hint: 'Drag (or tap) each sentence into the right box. Then check.',
                buckets: [{ label: 'Closed mind' }, { label: 'Open mind' }],
                items: [
                  { text: 'It could be argued that recycling helps, but it may not be enough on its own.', answer: 1, why: '“could”, “may” = not 100% sure.' },
                  { text: 'Recycling is the only answer.', answer: 0, why: 'No other view.' },
                  { text: 'Although at first it seems shoppers don’t care, many of them simply don’t have enough information.', answer: 1, why: 'Ready to change the first idea.' },
                  { text: 'Shoppers just don’t care. End of story.', answer: 0, why: '“End of story” closes the talk.' },
                  { text: 'Is it possible that we are missing something important here?', answer: 1, why: 'Asks a question about our own idea.' },
                  { text: 'Regulation never works.', answer: 0, why: '“Never” leaves no room for other ideas.' }
                ]
              },
              {
                type: 'language',
                title: 'Phrases for an open mind',
                groups: [
                  { label: 'Agree a little', phrases: ['That’s a good point.', 'I see what you mean, but …', 'While some people say …, we should also think about …'] },
                  { label: 'Not 100% sure', phrases: ['Maybe …', 'It could be argued that …', 'This may mean …, but it could also mean …'] },
                  { label: 'Change your mind', phrases: ['At first I thought …, but now I think …', 'OK, I didn’t think about that.', 'You’ve changed my mind.'] },
                  { label: 'Ask a question', phrases: ['Are we missing something?', 'Is that always true?'] }
                ]
              },
              { type: 'do', n: 1, who: 'group', text: 'Look at the diagram. It shows six groups of people who make, sell, buy and recycle clothes. Tap each one: what <b>solutions</b> and what <b>problems</b> does it have?' },
              {
                type: 'hotspot',
                src: A + 'd4-circularity.svg',
                size: 'wide',
                title: 'Design for circularity: keeping clothes in use',
                hint: 'Tap a group to see its solutions and problems.',
                alt: 'Design for circularity: a circular diagram with six groups around the edge — fashion brands and designers, users and shoppers, policy, textile collection and sorting, fibre manufacturers, and material suppliers. Each group has solutions and almost as many problems.',
                caption: '“Circular” = we reuse, repair and recycle clothes and materials for as long as possible.',
                spots: [
                  { x: 50, y: 4, label: '1', color: '#2b776e', title: 'Fashion brands / designers', text: '<b>Solutions:</b> teach designers about green design · software for circular design · a new way of thinking.<br><b>Problems:</b> designers don’t know enough · no time and low prices · clothes are hard to recycle.' },
                  { x: 90, y: 27, label: '2', color: '#3a58a0', title: 'User / consumer', text: '<b>Solutions:</b> teach shoppers · apps that track clothes after you buy them (e.g. CircularFashion.ID).<br><b>Problems:</b> shoppers don’t know the best way to throw clothes away · you can’t predict what shoppers will do.' },
                  { x: 90, y: 73, label: '3', color: '#7a4a8c', title: 'Policy (government)', text: '<b>Solutions:</b> share ideas openly (open source).<br><b>Problems:</b> prices change a lot · no EU-wide law on waste and recycling · companies keep ideas secret (patents).' },
                  { x: 50, y: 96, label: '4', color: '#c4562f', title: 'Collecting & sorting old clothes', text: '<b>Solutions:</b> track old clothes · send shoppers free post labels to return clothes.<br><b>Problems:</b> no take-back systems · labels don’t say exactly what clothes are made of · not enough clothes to recycle, and transport is hard.' },
                  { x: 10, y: 73, label: '5', color: '#b07d12', title: 'Fibre makers', text: '<b>Solutions:</b> make clothes from one material only · help develop new materials · talk often · separate the fibres.<br><b>Problems:</b> technology changes very fast · too many different technologies · dirty or mixed materials.' },
                  { x: 10, y: 27, label: '6', color: '#4c9a4a', title: 'Material suppliers', text: '<b>Solutions:</b> help develop new materials · work as partners with brands.<br><b>Problems:</b> not enough recyclable materials · not open or clear · don’t want to share information.' }
                ]
              },
              { type: 'do', n: 2, who: 'group', text: 'Your teacher may give your group <b>one group</b> from the diagram. Talk about the questions. Everyone in your group must use at least <b>one open-mind phrase</b>.' },
              { type: 'choose', id: 'a8-stake', title: 'Our group from the diagram', options: ['Fashion brands / designers', 'User / consumer', 'Policy', 'Textile collection & sorting', 'Fibre manufacturers', 'Material suppliers'] },
              { type: 'vote', id: 'a8-barriers', title: 'Class vote', question: 'Which group has the <b>most problems</b>?', options: ['Fashion brands / designers', 'User / consumer', 'Policy', 'Textile collection & sorting', 'Fibre manufacturers', 'Material suppliers'], note: 'Use the diagram to explain your vote.' },
              {
                type: 'talk',
                title: 'Talk in your group',
                prompts: [
                  'Why is it hard for this group to be green?',
                  'Do some groups have more problems than others? Which ones?',
                  'Does the diagram agree with what you thought before, or not?',
                  'Did a classmate change your mind? What did they say?'
                ]
              },
              {
                type: 'steps',
                title: 'Game: open-mind ping-pong',
                items: [
                  { who: 'group', text: 'Person 1 gives a strong opinion, e.g. “Shoppers have the most power.”' },
                  { who: 'group', text: 'Person 2 answers with an open-mind phrase and a new idea: “That’s a good point, but brands decide what we can buy.”' },
                  { who: 'group', text: 'Person 3 continues the same way. Keep going around the group. If you can’t answer in 5 seconds, you’re out!' }
                ]
              },
              { type: 'do', n: 3, who: 'class', text: 'Vote again below: has the class changed its mind? Then post in the <b>Class discussion</b>: <b>“At first I thought …, but after listening to …, I …”</b>' },
              { type: 'vote', id: 'a8-after', title: 'After you talk', question: 'Who has the <b>most power</b> to make fashion greener?', options: ['shoppers', 'fashion brands and designers', 'governments (laws and rules)', 'recyclers and factories'], note: 'Compare with the class vote at the start.' },
              { type: 'fields', id: 'a8-f', fields: [{ id: 'a8-change', label: 'Did your view change? Use one open-mind phrase.', rows: 2, placeholder: 'At first I thought …, but after listening to …, I …' }] },
              { type: 'teacher', text: 'The point: for each group there are solutions, but almost as many problems. Give each group <b>one</b> part of the diagram (e.g. material suppliers, fashion brands, shoppers). Ping-pong: 5 minutes, groups of 3–4. Compare the two class votes (before / after): the change is the point. Ask one student who changed their vote to explain why. The circular economy comes back in Week 8.' }
            ],
            answers: {
              title: 'Answer (Teacher’s Book)',
              items: [['What does the diagram show?', 'The diagram outlines solutions and challenges in the process of creating a more sustainable approach to design, which focuses on circularity. It also shows a range of stakeholders. (Circular economy: reusing, repairing, refurbishing and recycling existing materials and products as long as possible.)']]
            }
          }
        ]
      },
      /* ═══════════════════════════════ 5A MEDIATION ═══════════════════════════════
         v9.22: Lead-in (b1) · Before you read (b2) · While you read (b3–b5) · After you read: talk show (b6) + team quiz (b7).
         The TB reading tasks (gist, note grid, Questions 1–7) are unchanged. */
      {
        id: 'mediation',
        number: '02',
        code: '5A',
        minutes: 90,
        tone: 'green',
        art: A + 's-d4-mediation.svg',
        title: 'Mediation',
        subtitle: 'Mix ideas from three sources, like a smoothie',
        outcome: 'You can explain the steps of a good synthesis, take notes from a text, find the same ideas in different sources, and use ideas from three sources to support your opinion in a discussion.',
        activities: [
          {
            id: 'b1',
            short: 'Lead-in',
            minutes: 10,
            grouping: 'Pairs',
            art: A + 'v-d10w7d4-b1.svg',
            title: 'Lead-in: guess the word',
            goal: 'Explain words from this week. Your partner guesses them.',
            blocks: [
              { type: 'do', n: 1, who: 'pair', text: '<b>Student A:</b> explain a word from your list. <b>Don’t say the word!</b> Student B guesses. Then swap. Who can explain all four words first? <b>Try not to read from your notes.</b>' },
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
                title: 'Explain without saying the word',
                groups: [
                  { label: 'Describe', phrases: ['It’s a kind of … that …', 'It’s when a company …', 'It’s the opposite of …'] },
                  { label: 'Give a clue', phrases: ['We read about it in …', 'The EU wants it so that …', 'It starts with the letter …'] }
                ]
              },
              { type: 'teacher', text: 'A fast warm-up after the break (TB: Recap, Activity 1). If time is short, skip it. Number the pairs and tell each pair who is A (first name alphabetically).' }
            ]
          },
          {
            id: 'b2',
            short: 'Summary or synthesis?',
            minutes: 15,
            grouping: 'Alone → Pairs',
            art: A + 'v-d10w7d4-b2.svg',
            title: 'Before you read: summary or synthesis?',
            goal: 'Understand what a synthesis is, learn the steps, and learn five words from Text C.',
            blocks: [
              {
                type: 'key',
                title: 'Think of fruit',
                points: [
                  'A <b>summary</b> is like a fruit plate: apple, banana, mango, each one separate. “Text A says … Text B says … Text C says …”',
                  'A <b>synthesis</b> is like a smoothie: you mix the fruit and make something new. “<b>Both</b> Text A and Text C show …, <b>so I think</b> …”',
                  'In a synthesis you <b>link</b> the sources and add <b>your own opinion</b>.'
                ]
              },
              { type: 'figure', src: A + 'f-synthesis.svg', size: 'wide', alt: 'Summary versus synthesis. A summary: three separate boxes, “A says…”, “B says…”, “C says…”, with no links and no position. A synthesis: three threads from A, B and C join into one paragraph that links the ideas (both, however, taken together) and ends with your position.', caption: 'A summary lists sources. A synthesis connects them and adds your opinion.' },
              {
                type: 'sort',
                id: 'b2-sort',
                title: 'Quick puzzle · fruit plate or smoothie?',
                hint: 'Drag (or tap) each sentence into the right box. Tip: a synthesis <b>links</b> sources and <b>adds an opinion</b>.',
                buckets: [{ label: 'Summary (fruit plate)' }, { label: 'Synthesis (smoothie)' }],
                items: [
                  { text: 'Both Text A and Text C show that the fashion industry causes a large share of emissions and waste.', answer: 1, why: '“Both” links two sources.' },
                  { text: 'Text A says fashion causes emissions and waste.', answer: 0, why: 'One source, no link.' },
                  { text: 'Text B’s warning about vague terms is supported by Text C, which shows how brands exaggerate their claims.', answer: 1, why: '“is supported by” connects the sources.' },
                  { text: 'Text B talks about vague terms.', answer: 0, why: 'One source only.' },
                  { text: 'Text C says that brands exaggerate their claims.', answer: 0, why: 'One source, no opinion.' },
                  { text: 'Taken together, these sources suggest that stronger regulation is needed, so in my view …', answer: 1, why: 'Links all sources and adds an opinion.' }
                ]
              },
              { type: 'do', n: 1, who: 'pair', text: 'How do you make a good “smoothie”? Match each step to what it means.' },
              {
                type: 'match',
                id: 'b2-match',
                title: 'Match the steps for a good synthesis',
                left: ['Understand your sources', 'Select and focus on relevant ideas', 'Combine ideas logically', 'Paraphrase effectively', 'Structure your synthesis clearly', 'Reference ideas from sources', 'Link synthesised ideas to your own arguments', 'Critically engage with the material'],
                right: [
                  'Read or listen carefully. Find the main message of each source.',
                  'Use only the ideas that help answer the question.',
                  'Show how the sources are the same or different.',
                  'Say the ideas in your own words, but keep the meaning.',
                  'Put your ideas in a clear order. Use linking words (however, also, so).',
                  'Say where each idea comes from (APA 7), e.g. (ABC News, 2023).',
                  'Show how the sources support or go against your opinion.',
                  'Don’t just repeat the ideas. Say what is strong or weak in them, and say what YOU think.'
                ]
              },
              { type: 'do', n: 2, who: 'alone', text: '<b>Before you read Text C:</b> read the short paragraph. Guess the words in <b>bold</b>. Then match them.' },
              {
                type: 'text',
                title: 'Five words from Text C',
                text: 'Some brands are <b>overstating</b> their green work: they say they recycle everything, but the real numbers are small. The problem is <b>compounded by</b> weak rules, so it is easy to make claims without proof. These are <b>systemic issues</b>: they come from the whole industry, not just one company. Factories also use <b>hazardous substances</b>, such as some dyes. All of this can <b>undermine</b> shoppers’ trust.'
              },
              {
                type: 'match',
                id: 'b2-words',
                title: 'Match the words',
                left: ['overstating', 'compounded by', 'systemic issues', 'hazardous substances', 'undermine'],
                right: ['saying something is bigger or better than it really is', 'made worse by', 'problems that come from the whole system, not one part', 'materials that are dangerous to people or nature', 'to make something weaker, little by little']
              },
              { type: 'teacher', text: 'TB: Revising academic skills. Ask: “Is a summary a fruit plate or a smoothie?” If time is short, do the step-match together on the board.' }
            ]
          },
          {
            id: 'b3',
            short: 'Main idea: Text C',
            minutes: 10,
            grouping: 'Alone',
            art: A + 'v-d10w7d4-b3.svg',
            title: 'While you read 1: the main ideas',
            goal: 'Read Text C once, quickly, and answer two questions.',
            blocks: [
              { type: 'do', n: 1, who: 'alone', text: 'Read the text <b>once only</b>. Don’t stop at difficult words. Then answer the two questions.' },
              { type: 'sources', ids: ['adamk'] },
              {
                type: 'quiz',
                id: 'b3-q',
                title: 'Reading for gist',
                items: [
                  { q: 'Question 1: What is suggested as necessary for the fashion industry to move beyond vague environmental claims?', options: ['A ban on the use of chemicals in the production of clothing.', 'More rigorous certification systems with clear guidelines.', 'Mandatory eco-friendly material usage in fashion design.', 'A global tariff on all non-sustainable fashion products.'], answer: 'More rigorous certification systems with clear guidelines.', why: 'B.' },
                  { q: 'Question 2: Why do natural fibres like silk still pose environmental challenges?', options: ['They are treated with harmful chemicals during manufacturing.', 'They are not as durable as synthetic fibres, leading to quicker disposal and waste.', 'They require excessive use of natural resources', 'They are less available, causing increased pollution from transportation'], answer: 'They require excessive use of natural resources', why: 'C. They need a lot of land, water and fertiliser.' }
                ]
              }
            ],
            answers: { title: 'Answers', items: [['1', 'B'], ['2', 'C']] }
          },
          {
            id: 'b4',
            short: 'Notes: Text C',
            minutes: 15,
            grouping: 'Alone → Pairs',
            art: A + 'v-d10w7d4-b4.svg',
            title: 'While you read 2: take notes',
            goal: 'Read Text C again and take notes in three columns.',
            blocks: [
              {
                type: 'cards',
                title: 'What the three columns mean',
                numbered: true,
                items: [
                  { label: 'Environmental and social impact', text: 'How does fashion hurt nature and people? (numbers!)' },
                  { label: 'Sustainable practices / greenwashing', text: 'What are brands doing that is green, and how do they trick us?' },
                  { label: 'Consumer behaviour and regulation', text: 'What do shoppers do? What rules and certificates are there?' }
                ]
              },
              { type: 'do', n: 1, who: 'alone', text: 'Read the text again and take short notes in the grid.' },
              { type: 'sources', ids: ['adamk'] },
              { type: 'table', id: 'b4-tab', title: 'Note-taking grid · Text C', columns: ['Environmental and Social Impact of the Fashion Industry', 'Sustainable Practices / Greenwashing', 'Consumer Behavior and Regulation'], rows: 5 },
              { type: 'do', n: 2, who: 'pair', text: 'Compare one column with a partner (3 minutes). Did you find the same numbers?' },
              { type: 'teacher', text: 'TB gives 20 minutes; 15 works if students compare in pairs for 3 minutes, then you show the possible notes.' }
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
            short: 'Which text?',
            minutes: 15,
            grouping: 'Alone → Pairs',
            art: A + 'v-d10w7d4-b5.svg',
            title: 'While you read 3: which text says it?',
            goal: 'Find which ideas come from which texts, then finish two conclusions.',
            blocks: [
              {
                type: 'key',
                title: 'Our three sources',
                points: ['<b>Text A:</b> Giraldi et al. (2024), Fashion, consumption and sustainability (Monday).', '<b>Text B:</b> ABC News (2023), the greenwashing video (today, 4A).', '<b>Text C:</b> Adamkiewicz et al. (2022), the text you just read.']
              },
              { type: 'sources', ids: ['giraldi', 'abcgreen', 'adamk'] },
              { type: 'do', n: 1, who: 'alone', text: 'A student made these notes. Which text (or texts) does each idea come from? Some options are not used.' },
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
                blocks: [{ type: 'figure', src: A + 'f-venn.svg', size: 'wide', alt: 'Answers on a Venn diagram of Texts A, B and C. The numbers are the statements in Exercise 1. Statement 5 is in Text A only. Statement 2 is where A and C overlap. Statements 1 and 4 are where B and C overlap. Statement 3 is in Text C only.', caption: 'Where the ideas meet. The overlaps are your smoothie: you can synthesise them.' }]
              },
              { type: 'do', n: 2, who: 'alone', text: 'After reading all three texts, a student wrote two conclusions. Choose the best ending for each one.' },
              {
                type: 'quiz',
                id: 'b5-q67',
                title: 'Questions 6–7 · Conclusions',
                items: [
                  { q: '6. The sustainability initiatives in the fashion industry', options: ['focus on increasing the durability and recyclability of textiles.', 'are slow because of complex green technologies.', 'have been widely implemented, but with some resistance.', 'are inadequately addressed through single eco-friendly lines.'], answer: 'focus on increasing the durability and recyclability of textiles.', why: 'Suggested: A, e.g. the EU Textile Strategy (Text A) and recycling and circular economy initiatives (Text C).' },
                  { q: '7. The adoption of circular economy principles in the fashion industry', options: ['is driven by consumer demand for lower prices.', 'has been implemented by exclusive fashion brands.', 'is difficult because of intricate recycling processes.', 'is currently more prevalent in developed countries.'], answer: 'is difficult because of intricate recycling processes.', why: 'Suggested: C. Textile waste is hard to manage and recycle (Texts A and C).' }
                ]
              },
              { type: 'teacher', text: 'Show the Venn diagram when you check 1–5: the overlaps (1, 2, 4) are exactly the ideas students can use in the talk show (b6).' }
            ],
            answers: {
              title: 'Answers',
              items: [['1', 'Texts B & C'], ['2', 'Texts A & C'], ['3', 'Text C'], ['4', 'Texts B & C'], ['5', 'Text A'], ['6', 'Suggested: a'], ['7', 'Suggested: c']]
            }
          },
          {
            id: 'b6',
            short: 'Talk show',
            minutes: 15,
            grouping: 'Groups of 4',
            art: A + 'v-d10w7d4-b6.svg',
            title: 'After you read: our talk show',
            goal: 'Use ideas from all three texts to give and defend your opinion in a TV talk show.',
            cowrite: true,
            blocks: [
              { type: 'key', title: 'Tonight’s show: “Greenwashing: who can stop it?”', points: ['Your group makes a short TV talk show. One person is the <b>host</b>; the others are <b>guests</b>.', 'Every guest uses ideas from <b>at least two</b> of the texts. Say where the idea comes from: “The ABC video says …”, “Text C shows …”.'] },
              { type: 'do', n: 1, who: 'group', text: 'Choose the show’s question (1 or 2).' },
              {
                type: 'cards',
                title: 'Choose a question',
                pick: 'b6-pick',
                items: [
                  { label: 'Question 1', text: 'How much can shoppers change the fashion industry?<br><small>TB: To what extent do you believe that consumer behavior can influence the adoption of sustainable practices in the fashion industry?</small>' },
                  { label: 'Question 2', text: 'Are rules like the EU Textile Strategy good enough to stop greenwashing?<br><small>TB: Discuss the effectiveness of current regulatory frameworks like the EU’s Textile Strategy in combating greenwashing in the fashion industry.</small>' }
                ]
              },
              { type: 'do', n: 2, who: 'group', text: 'Choose a role each.' },
              {
                type: 'cards',
                title: 'Choose your role',
                pick: 'b6-role',
                items: [
                  { label: 'Host', text: 'Ask the question. Keep the show moving. Ask each guest: “What’s your evidence?” and “Do you agree with …?”', icon: 'chat' },
                  { label: 'Shopper', text: 'You think brands trick shoppers. Use the ABC video (Text B) and Text C (paragraphs B–C).', icon: 'users' },
                  { label: 'Brand manager', text: 'You think shoppers only want cheap clothes. Use Text C (paragraph D) and Text A.', icon: 'search' },
                  { label: 'Government expert', text: 'You think we need better rules. Use Text A (the EU Textile Strategy) and Text C (paragraphs G–H).', icon: 'link' }
                ]
              },
              { type: 'vote', id: 'b6-vote', title: 'My opinion', question: 'How well are fashion brands doing at being sustainable?', options: ['very well', 'quite well', 'not very well', 'not well at all'], note: 'On the show, start with a guest who voted differently from you.' },
              { type: 'do', n: 3, who: 'alone', text: '<b>Prepare (5 minutes).</b> Write short notes: your opinion and one idea from each text.' },
              {
                type: 'table',
                id: 'b6-tab',
                title: 'My plan for the show',
                columns: ['', 'My notes'],
                fixed: ['My stance', 'Text A (Giraldi et al., 2024)', 'Text B (ABC News, 2023)', 'Text C (Adamkiewicz et al., 2022)', 'How the sources connect (agree / contrast)']
              },
              {
                type: 'language',
                title: 'Useful language for the show',
                groups: [
                  { label: 'Sources agree', phrases: ['Both the ABC video and Text C say that …', 'This is supported by Text C, which shows …'] },
                  { label: 'Sources disagree', phrases: ['Text A says …, but Text C shows …', 'However, the ABC video says …'] },
                  { label: 'Your opinion', phrases: ['Taken together, these sources suggest that …', 'So, in my view, …'] },
                  { label: 'Reply to others', phrases: ['As … was saying, …', 'Building on what … said, …', 'That’s a good point, but …'] }
                ]
              },
              { type: 'do', n: 4, who: 'group', text: '<b>Showtime (8 minutes).</b> The host opens the show and asks the question. Each guest speaks for about 1 minute, then the guests reply to each other. Swap the host at half time if you can.' },
              { type: 'do', n: 5, who: 'class', text: 'Post your group’s <b>best synthesis sentence</b> in the <b>Class discussion</b> below (one sentence that links two texts).' },
              { type: 'teacher', text: 'Groups of 4 (in a group of 3, drop the brand manager). Prepare 5 min, show 8 min, feedback 2 min. Ask one or two groups to perform their best minute for the class. Listen for “Both … and …”, “This is supported by …” and a clear opinion.' }
            ]
          },
          {
            id: 'b7',
            short: 'Team quiz',
            minutes: 10,
            grouping: 'Teams',
            art: A + 'v-d10w7d4-b6.svg',
            title: 'Wrap-up: team quiz',
            goal: 'Remember today’s words, the video and Text C in a team game.',
            blocks: [
              { type: 'do', n: 1, who: 'class', text: 'Make 4 teams. Teams take turns to choose a box. Read the clue, talk in your team, and answer before the time ends. Your teacher gives the points.' },
              {
                type: 'jeopardy',
                id: 'b7-jp',
                title: 'Greenwashing quiz',
                teams: 4,
                seconds: 20,
                cols: [
                  { title: 'Key words', clues: [
                    { pts: 100, clue: 'A piece of clothing.', answer: 'What is a garment?' },
                    { pts: 200, clue: 'Not clear, with no exact meaning, like “eco-friendly”.', answer: 'What is vague?' },
                    { pts: 300, clue: 'An independent group checks a green claim and gives a label.', answer: 'What is third party certification?' },
                    { pts: 400, clue: 'Saying something is bigger or better than it really is.', answer: 'What is overstating?' }
                  ] },
                  { title: 'The video', clues: [
                    { pts: 100, clue: 'The Australian group that checks that businesses tell the truth.', answer: 'What is the ACCC?' },
                    { pts: 200, clue: 'Andrew says packaging in this colour makes shoppers think a product is good for the planet.', answer: 'What is green?' },
                    { pts: 300, clue: 'Andrew’s idea: a government website, like MyGov, to check green claims.', answer: 'What is “My Green”?' },
                    { pts: 400, clue: 'Green products can cost about this much more (a percentage).', answer: 'What is 20–30%?' }
                  ] },
                  { title: 'Text C', clues: [
                    { pts: 100, clue: 'Up to this percentage of brands with green marketing are greenwashing.', answer: 'What is 96%?' },
                    { pts: 200, clue: 'Most shoppers still care most about these two things.', answer: 'What are price and convenience?' },
                    { pts: 300, clue: 'The EU law that makes companies give information about hazardous substances.', answer: 'What is REACH?' },
                    { pts: 400, clue: 'The fashion industry uses more than this many different chemicals.', answer: 'What is 8,000?' }
                  ] },
                  { title: 'Useful phrases', clues: [
                    { pts: 100, clue: 'Finish it: “There’s a rise in second-hand shops, ______, we also see more fast fashion.”', answer: 'What is “however”?' },
                    { pts: 200, clue: 'Finish it: “We need better rules in ______ to stop greenwashing.”', answer: 'What is “order”?' },
                    { pts: 300, clue: 'Make it open-minded: “Recycling is the only answer.”', answer: 'e.g. “Recycling helps, but it may not be enough on its own.”' },
                    { pts: 400, clue: 'Make it a synthesis: “Text B says brands use vague words. Text C says brands exaggerate.”', answer: 'e.g. “Both Text B and Text C show that brands make vague or exaggerated green claims.”' }
                  ] }
                ]
              },
              { type: 'teacher', text: 'Play it on the projector. The “What is …?” rule is optional: accept any correct answer. 300–400 points in “Useful phrases” have no single answer: give the points for any good sentence.' }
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
