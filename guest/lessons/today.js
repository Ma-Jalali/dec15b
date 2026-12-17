/* Guest class lesson: DEC10 Week 7 Thursday (dec10/lessons/week7/d10w7d4.js, loaded just before this file), cut to
   4A Listening to speak + 5A Mediation. Only the id and the words around the lesson change here — the activities are
   exactly the DEC10 ones, so any fix to d10w7d4.js reaches the guests too.
   The id 'd10g7d4' keeps the guests' saved work, class wall, Write together and live tables apart from DEC10's. */
(function () {
  const L = window.DEC15_LESSON;
  if (!L || L.id !== 'd10w7d4') return;
  L.id = 'd10g7d4';
  L.title = 'Greenwashing: listen and combine';
  L.duration = 'About 3½ hours';
  L.sections = L.sections.filter(s => s.id === 'listening' || s.id === 'mediation');
  L.journey = 'Welcome to today’s class! Play clothes bingo and talk about your own shopping. Learn six key words, then watch a short TV report on “greenwashing” (when brands pretend to be green) and take notes. Act out a role play in a clothes shop and practise keeping an open mind. After the break, read one more short text, mix ideas from three sources like a smoothie, and run a TV talk show. Finish with a team quiz.';
  L.finish = { title: 'Well done!', text: 'Thank you for joining today’s class' };
  L.goalShort = 'academic discussions and integrated writing';
  /* two lines speak about Monday's DEC10 lesson, which guests did not have */
  const fix = (b, from, to) => { if (b && typeof b.text === 'string') b.text = b.text.replace(from, to); if (b && Array.isArray(b.points)) b.points = b.points.map(p => p.replace(from, to)); };
  L.sections.forEach(s => s.activities.forEach(a => a.blocks.forEach(b => {
    fix(b, 'On Monday you read about the EU’s plan for clothes (the Textile Strategy).', 'The EU has a plan for clothes and other textiles (the Textile Strategy).');
    fix(b, 'Fashion, consumption and sustainability (Monday).', 'Fashion, consumption and sustainability (open it below).');
  })));
})();
