// The people who come to your door. Each visit: who, what they say, what you can answer.
// fx: g florins · f favour · i ingegno · s splendour (lasting) · inc florins every turn · b bread (lasting) · tower ±rival towers · dome discount
// odds: [chance, fx if it works, fx if not, text if it works, text if not]
// `at` pins an event to a turn of its chapter; everything else is drawn from the pool.

export const CAST = {
  giovanni: { name: 'Giovanni di Bicci', role: 'Head of the family' },
  piccarda: { name: 'Piccarda Bueri', role: 'Your wife' },
  cosimo: { name: 'Cosimo de\' Medici', role: 'Banker, listener' },
  contessina: { name: 'Contessina de\' Bardi', role: 'Runs the house, and Cosimo' },
  lorenzo: { name: 'Lorenzo de\' Medici', role: 'Il Magnifico' },
  lucrezia: { name: 'Lucrezia Salviati', role: 'Lorenzo\'s eldest' },
  tessa: { name: 'Monna Tessa', role: 'Baker, Via dei Neri' },
  maso: { name: 'Maso degli Albizzi', role: 'Runs Florence. For now.' },
  rinaldo: { name: 'Rinaldo degli Albizzi', role: 'Knight, enemy' },
  pazzi: { name: 'Francesco de\' Pazzi', role: 'Rival banker' },
  savonarola: { name: 'Fra Girolamo Savonarola', role: 'Prophet of doom' },
  brunelleschi: { name: 'Filippo Brunelleschi', role: 'Goldsmith, clockmaker, crank' },
  ghiberti: { name: 'Lorenzo Ghiberti', role: 'Bronze-caster' },
  masaccio: { name: 'Masaccio', role: 'Painter' },
  donatello: { name: 'Donatello', role: 'Sculptor' },
  lippi: { name: 'Fra Filippo Lippi', role: 'Painter, friar, flight risk' },
  angelico: { name: 'Fra Angelico', role: 'Painter, friar, actual friar' },
  verrocchio: { name: 'Andrea del Verrocchio', role: 'Master of masters' },
  botticelli: { name: 'Sandro Botticelli', role: 'Painter' },
  leonardo: { name: 'Leonardo da Vinci', role: 'Everything' },
  raffaello: { name: 'Raphael of Urbino', role: 'Painter' },
  michelangelo: { name: 'Michelangelo Buonarroti', role: 'Sculptor, don\'t call him a painter' },
  cossa: { name: 'Baldassarre Cossa', role: 'Churchman, former pirate (allegedly)' },
  bishop: { name: 'The Archbishop', role: 'Shepherd of Florence' },
  pope: { name: 'The Pope', role: 'Vicar of Christ' },
  greek: { name: 'Emperor John VIII', role: 'Ruler of what is left of Byzantium' },
  scholar: { name: 'Marsilio Ficino', role: 'Philosopher' },
  vespasiano: { name: 'Vespasiano da Bisticci', role: 'Bookseller' },
  clarice: { name: 'Clarice Orsini', role: 'Your wife' },
  notary: { name: 'Ser Agnolo', role: 'Notary of the Signoria' },
  farmer: { name: 'Beppe', role: 'Farmer, pessimist' },
  machiavelli: { name: 'Niccolò Machiavelli', role: 'Secretary to the Republic' },
};

const E = [
  // ───────── I. 1397–1408 ─────────
  { id: 'maso', ch: 1, at: 3, who: 'maso', title: 'A Courtesy Call',
    text: 'Another banker! How charming. My family has run this city for years, Giovanni, and we do so dislike surprises. You\'ll contribute to the war fund, naturally.',
    choices: [
      { t: 'Contribute, smiling', fx: { g: -20, f: 6 }, after: 'He counts it twice.' },
      { t: 'Plead poverty', fx: { f: -4, tower: 1 }, after: 'He looks at your bank. He looks at you. By morning there is a new tower across the street, with his arms on it.' }],
    note: 'Maso degli Albizzi led the small circle of families that dominated Florence from the 1380s until he died in 1417.' },
  { id: 'cossa', ch: 1, at: 5, who: 'cossa', title: 'The Pirate\'s Loan',
    text: 'Giovanni, my friend! The Church has a cardinal\'s hat going. Beautiful hat. All I lack is the money for it. Think of it as a very long investment.',
    choices: [
      { t: 'Lend him the money', fx: { g: -45, inc: 14 }, after: 'He kisses both your cheeks and is a cardinal within the month. Rome\'s deposits start to arrive.' },
      { t: 'You don\'t finance hats', fx: { f: 5 }, after: 'The honest tradesmen approve. Cossa finds another friend, and a cheaper hat.' }],
    note: 'Cossa became Pope John XXIII in 1410, and the Medici became papal bankers. The Church later struck him off as an antipope. The Medici paid for his tomb anyway: it is in the Baptistery.' },
  { id: 'doors', ch: 1, at: 4, who: 'ghiberti', title: 'The Baptistery Doors',
    text: 'The Wool Guild wants bronze doors. You\'re on the jury. It\'s down to me, and that bad-tempered fellow Brunelleschi. Mine is lighter, cast nearly in one piece, and I asked everyone\'s opinion as I went.',
    choices: [
      { t: 'Choose Ghiberti', fx: { s: 8 }, after: 'Brunelleschi storms off to Rome with his friend Donatello to measure ruins. This will matter later.' },
      { t: 'Choose Brunelleschi', fx: { s: 4, i: 6 }, after: 'He declares he will work alone or not at all. In the end it is not at all, and Ghiberti gets the doors. But he remembers who voted for him.' }],
    note: 'The contest was in 1401. Both trial panels survive, side by side, in the Bargello museum.' },
  { id: 'buttons', ch: 1, who: 'piccarda', title: 'The Law of Buttons',
    text: 'The dress police stopped me in the street. Too many buttons. I told them they weren\'t buttons, they were studs: look, no buttonholes. He\'s gone to check.',
    choices: [
      { t: 'Pay the fine', fx: { g: -12, f: 3 }, after: 'A model of republican virtue, for twelve florins.' },
      { t: 'Studs. Definitely studs.', odds: [0.6, { f: 5 }, { g: -18, f: -2 }, 'The whole market is laughing, and not at you.', 'He comes back with a notary and a magnifying lens.'] }],
    note: 'Florence limited jewels, trains and buttons by law. Franco Sacchetti tells this very joke, with the same excuse, in the 1390s.' },
  { id: 'bianchi', ch: 1, at: 2, who: 'bishop', title: 'The White Pilgrims',
    text: 'Thousands of penitents in white robes are at the gates, singing. They want peace, mercy, and somewhere to sleep.',
    choices: [
      { t: 'Feed them', fx: { g: -15, f: 8 }, after: 'They sing outside your house for nine days. All nine.' },
      { t: 'Shut the gates', fx: { f: -5, i: 4 }, after: 'It is quiet enough to do the accounts.' }],
    note: 'The Bianchi processions swept Italy in 1399, each lasting nine days.' },
  { id: 'pisa', ch: 1, at: 9, who: 'notary', title: 'A Port of Our Own',
    text: 'The Republic is taking Pisa. It has a harbour, and we have none. It also has Pisans, but one can\'t have everything. The Ten of War ask what the bank will lend.',
    choices: [
      { t: 'Lend generously', fx: { g: -60, inc: 16 }, after: 'Pisa falls after a hungry siege. Florentine cloth goes to sea in Florentine hands.' },
      { t: 'Send your best wishes', fx: { f: -6 }, after: 'Pisa falls anyway. People remember who was in the room.' }],
    note: 'Florence took Pisa in 1406.' },
  { id: 'relic', ch: 1, who: 'bishop', title: 'A Very Fresh Relic',
    text: 'A gentleman from Naples offers us the right arm of Santa Reparata, our old patroness. It is genuine. He says so himself.',
    choices: [
      { t: 'Buy the arm', odds: [0.35, { s: 14, f: 6 }, { g: -20, f: 2 }, 'It heals a lame donkey. Nobody asks questions.', 'It is made of plaster and wood. The bishop keeps it on display, facing the wall.'], fx: { g: -20 } },
      { t: 'Ask to see the other arm', fx: { i: 5 }, after: 'The gentleman from Naples remembers an appointment.' }],
    note: 'In 1352 Florence really did accept an arm of Santa Reparata from Naples. It was wood and plaster, and it took four years for anyone to notice.' },

  // ───────── II. 1420–1434 ─────────
  { id: 'egg', ch: 2, at: 1, who: 'brunelleschi', title: 'The Egg',
    text: 'You want to know how I\'ll build it? Give me an egg. Now: can any of you gentlemen make it stand up on this table? No? <i>(crack)</i> There. "We could have done that!" Yes. And you could build the Dome too, if I showed you my plans.',
    choices: [
      { t: 'Give Filippo the Dome', fx: { f: -3, architect: 1, dome: 0.15 }, after: 'He grins, wipes off the yolk, and demands an ox. <b>Tap the cathedral to pay for each ring of the Dome.</b>' },
      { t: 'Pair him with Ghiberti', fx: { f: 5, architect: 1 }, after: 'The guild is relieved. Filippo is not speaking to anyone. <b>Tap the cathedral to pay for each ring of the Dome.</b>' }],
    note: 'Vasari tells the egg story, and he loved a story. But the Dome was begun in 1420, with Brunelleschi and Ghiberti yoked together as joint supervisors.' },
  { id: 'sick', ch: 2, at: 4, who: 'brunelleschi', title: 'Filippo Is Unwell',
    text: '<i>(from bed, wrapped in blankets)</i> Oh, my side. No, I can\'t possibly tell the masons what to do next. Why not ask Ghiberti? He draws the same salary. He must know. Go on. Ask him.',
    choices: [
      { t: 'Ask Ghiberti', fx: { i: 8, dome: 0.1 }, after: 'Ghiberti goes pale. Work stops. Filippo makes a miraculous recovery, and is never asked to share again.' },
      { t: 'Send soup', fx: { f: 4 }, after: 'It is good soup. He is touched, briefly.' }],
    note: 'Vasari and Brunelleschi\'s early biographer both tell how he feigned illness to show that Ghiberti couldn\'t run the site alone.' },
  { id: 'catasto', ch: 2, at: 6, who: 'notary', title: 'The Great Tax',
    text: 'A new law: every household must declare what it owns. Land, shops, bales, mouths. The rich will pay the most. The Albizzi support it, oddly. The question is whether you do.',
    choices: [
      { t: 'Back the tax', fx: { g: -60, f: 14 }, after: 'The wool-carders cheer you in the street. Your accountant lies down.' },
      { t: 'Declare a few "difficulties"', odds: [0.55, { g: 40 }, { g: -50, f: -8 }, 'You are, on paper, one of the poorest rich men in Italy.', 'Someone put a note in the box at the Palazzo. It was accurate.'] }],
    note: 'The catasto of 1427 still survives: some 60,000 households, many of them complaining. Cosimo kept a second set of books.' },
  { id: 'badalone', ch: 2, at: 2, who: 'brunelleschi', title: 'Il Badalone',
    text: 'I have invented a boat. It will carry a hundred tons of white marble up the Arno for half the price. The Republic has given me a patent. Nobody else may even look at it. Will you invest?',
    choices: [
      { t: 'Invest in the monster', fx: { g: -45 }, odds: [0.4, { g: 130, s: 6 }, { i: 6 }, 'It wallows into port, impossibly, loaded to the rails.', 'It sinks near Empoli with all the marble. Filippo takes notes on the way down.'] },
      { t: 'Oxen are fine', fx: { f: 2 }, after: 'The ox-drivers send you a cheese.' }],
    note: 'Often called the first modern patent (1421). The boat sank in 1428, taking a third of Brunelleschi\'s fortune with it.' },
  { id: 'lucca', ch: 2, at: 9, who: 'brunelleschi', title: 'How to Drown a City',
    text: 'We are at war with Lucca. I propose to dam the river Serchio and turn Lucca into an island. Then they surrender, wet.',
    choices: [
      { t: 'Marvellous. Dig.', odds: [0.25, { f: 14, g: 80 }, { g: -60, f: -6 }, 'Lucca hangs out the white sheets, which are damp.', 'The Lucchesi breach the dam by night. Our own camp floods. An army of Florentines goes home on foot.'] },
      { t: 'Stick to domes, Filippo', fx: { f: 3, i: 4 }, after: 'He sulks, and designs a better crane.' }],
    note: 'It happened in 1430, and it did flood the Florentine camp.' },
  { id: 'lunch', ch: 2, who: 'brunelleschi', title: 'Lunch at the Top',
    text: 'The masons lose an hour climbing down to eat and another climbing back. So: I put a kitchen in the Dome. Wine as well. Watered. They must never know who watered it.',
    choices: [
      { t: 'Pay for the kitchen', fx: { g: -25, dome: 0.1, f: 4 }, after: 'The Dome now smells of beans. Work doubles.' },
      { t: 'Let them take the stairs', fx: { f: -3, i: 3 }, after: 'Four hundred and sixty-three steps. They have started counting aloud.' }],
    note: 'His biographers describe canteens in the Dome, and wine cut with a third part water.' },
  { id: 'bust', ch: 2, who: 'donatello', title: 'The Haggler',
    text: 'So this Genoese merchant says my bronze head is too expensive for a month\'s work. A <i>month\'s</i> work! He is used to bargaining for beans. So I pushed it off your roof.',
    choices: [
      { t: 'Applaud', fx: { i: 5, f: 4 }, after: '"Offer him double," says the merchant. Donatello does not turn round.' },
      { t: 'Pay the merchant something', fx: { g: -20, f: 6 }, after: 'He takes the money, and the flattened head, which he hangs in his hall.' }],
    note: 'Vasari tells it, with Cosimo as the go-between.' },
  { id: 'arrest', ch: 2, at: 11, who: 'rinaldo', title: 'The Little Inn',
    text: 'Cosimo de\' Medici. The Signoria requires your company. There\'s a cell in the tower we call the Alberghetto, the "little inn". You\'ll find the view excellent and the food... risky.',
    choices: [
      { t: 'Bribe the Gonfaloniere', fx: { g: -100, f: 8 }, after: 'He takes it and argues for banishment, not the axe. A year in Venice, then home in triumph. "He might have had ten times as much," you remark, "if he had known to ask."' },
      { t: 'Eat nothing and wait', odds: [0.6, { f: 14 }, { f: -10, tower: 1 }, 'Four days without a crumb. Kings write letters. The city turns on Rinaldo.', 'You are marched out by night, and Rinaldo\'s friends move into the neighbourhood.'] },
      { t: 'Call out your peasants', fx: { f: -12, g: 40 }, after: 'Three hundred men with hayforks. It works, and everyone saw it work, and that is the problem.' }],
    note: 'September 1433. Cosimo\'s own diary records the bribe and the joke. He was recalled in 1434 and never lost control again.' },
  { id: 'burchiello', ch: 2, who: 'notary', title: 'The Barber\'s Verses',
    text: 'There is a barber in Via Calimala, one Burchiello, who writes nonsense sonnets about your family between shaves. Half the city has them by heart. What shall we do?',
    choices: [
      { t: 'Go in for a shave', fx: { f: 9 }, after: 'You tip him well and keep very still.' },
      { t: 'Have him leave town', fx: { f: -7, i: 2 }, after: 'He goes to Siena. The sonnets get longer.' }],
    note: 'Burchiello, barber and poet, wrote against the Medici and left in 1434. Leonardo owned a copy of his poems.' },

  // ───────── III. 1435–1464 ─────────
  { id: 'consecrate', ch: 3, at: 2, who: 'pope', title: 'The Consecration',
    text: 'We are staying in Florence, since Rome is throwing stones at us. We should be pleased to consecrate your cathedral. There will be a raised walkway, a new motet, and incense for eleven thousand.',
    choices: [
      { t: 'Spare no expense', fx: { g: -90, f: 12, s: 14 }, after: 'Men weep. A choirboy faints. For one day nobody in Florence complains about anything.' },
      { t: 'A tasteful ceremony', fx: { g: -25, f: 4 }, after: 'The Pope\'s smile is tasteful too.' }],
    note: '25 March 1436. Dufay wrote "Nuper rosarum flores" for it. Eugenius IV had escaped Rome in a rowing boat under a hail of stones.' },
  { id: 'council', ch: 3, at: 4, who: 'greek', title: 'Seven Hundred Greeks',
    text: 'The Council to reunite Christendom is in Ferrara, where there is plague and the Pope has stopped paying. I have seven hundred bishops, scholars and falconers. I am told you have beds.',
    choices: [
      { t: 'Bring the Council to Florence', fx: { g: -160, i: 28, f: 10, s: 10 }, after: 'East and West are reconciled for several weeks. The scholars, the silks and the hats make a deeper impression.' },
      { t: 'Send the scholars only', fx: { g: -40, i: 12 }, after: 'Old Plethon lectures on Plato until the candles go out. You take notes.' }],
    note: '1439. The union failed, but the visitors turn up in Florentine painting for decades.' },
  { id: 'atonement', ch: 3, who: 'pope', title: 'A Matter of Conscience',
    text: 'You are troubled about how certain money was made. This is healthy. We suggest ten thousand florins of relief, applied externally, to the convent of San Marco.',
    choices: [
      { t: 'Pay up and feel better', fx: { g: -110, s: 24, f: 8 }, after: 'You spend four times the sum. "I shall never manage to make God my debtor," Cosimo sighs over the ledger.' },
      { t: 'Feel fine already', fx: { f: -6 }, after: 'You sleep badly.' }],
    note: 'Vespasiano, who knew Cosimo, tells this story and the ledger joke.' },
  { id: 'lippi', ch: 3, who: 'lippi', title: 'Bedsheets',
    text: 'Yes, you locked me in to finish the painting. Yes, I cut up the sheets and went out of the window. Three days, madonna! There was a girl, and a tavern, and then another tavern. Rare talents are heavenly spirits, not pack mules.',
    choices: [
      { t: 'Leave the door open from now on', fx: { f: 4, muse: 'lippi' }, after: 'He is so moved that he works for half price. Mostly at night. Not alone.' },
      { t: 'Bar the window', fx: { i: 4, f: -2 }, after: 'He goes out by the chimney.' }],
    note: 'Vasari has both the sheets and the line about mules. In 1456 Lippi eloped with a nun, Lucrezia Buti. Their son Filippino became a painter as well.' },
  { id: 'envy', ch: 3, who: 'brunelleschi', title: 'The Model Palace',
    text: 'Your new house. I have made a model. It has a piazza. It faces the church so that God has to look at it. It is the best thing I have ever done. What do you mean, "a bit much"?',
    choices: [
      { t: 'Build Filippo\'s palace', fx: { s: 34, f: -10, g: -80 }, after: 'It is magnificent. Everyone says so, through their teeth.' },
      { t: 'Something plainer, by Michelozzo', fx: { s: 12, f: 7, g: -50 }, after: 'Filippo smashes the model to pieces. "Envy," Cosimo observes, "is a weed one ought not to water."' }],
    note: 'Vasari again. Michelozzo\'s Palazzo Medici still stands on Via Cavour, being modest at enormous length.' },
  { id: 'books', ch: 3, who: 'vespasiano', title: 'Two Hundred Books',
    text: 'You want a library. You could buy one, but there isn\'t one to buy. Give me forty-five scribes and I will have two hundred volumes ready in under two years. I do not print. I do not know what that word means and I don\'t care to.',
    choices: [
      { t: 'Hire the scribes', fx: { g: -90, i: 24 }, after: 'Twenty-two months, two hundred books, ninety cramped hands.' },
      { t: 'Borrow a few', fx: { i: 6, f: 2 }, after: 'You mean to give them back. One always does.' }],
    note: 'Vespasiano did it for Cosimo, by his own account. He closed his shop once printing caught on.' },
  { id: 'nude', need: 'davidBronzo', ch: 3, who: 'tessa', title: 'That Boy in the Courtyard',
    text: 'I delivered the bread, my lady, and there\'s a statue in your courtyard with no clothes on. Just a hat. And boots. My daughter wants to deliver the bread tomorrow. She has never wanted to deliver the bread.',
    choices: [
      { t: '"It\'s David. It\'s in the Bible."', fx: { s: 10, f: -3, i: 5 }, after: '"Not in my Bible," says Tessa, taking another look.' },
      { t: 'Put up a tactful hedge', fx: { f: 6, g: -10 }, after: 'The hedge becomes the best-attended hedge in Tuscany.' }],
    note: 'Donatello\'s bronze David stood in the Medici courtyard, and was the first free-standing nude since antiquity.' },
  { id: 'eyes', ch: 3, at: 12, who: 'cosimo', title: 'Practice',
    text: '<i>(He is sitting in the dark with his eyes shut.)</i> You ask why, Contessina? When we go to the country you spend a fortnight getting ready. I am getting them used to it.',
    choices: [
      { t: 'Sit with him', fx: { f: 8 }, after: 'You talk about pruning vines, and whether Piero\'s gout is improving. It isn\'t.' },
      { t: 'Ask about the accounts', fx: { g: 120 }, after: 'He opens one eye. "Third drawer," he says.' }],
    note: 'The remark is reported by his contemporaries. Cosimo died at Careggi on 1 August 1464, listening to Plato.' },
  { id: 'sforza', ch: 3, at: 8, who: 'notary', title: 'A Soldier\'s Credit',
    text: 'Francesco Sforza, the mercenary, wishes to own Milan. He has an army, a claim by marriage and no money whatsoever. He says you are his favourite friend.',
    choices: [
      { t: 'Bankroll him', fx: { g: -130, inc: 40 }, after: 'Milan has a new duke, and your bank has a branch there with a doorway like a cathedral.' },
      { t: 'Back the Republic of Milan', fx: { f: 7 }, after: 'Principled! He takes Milan regardless.' }],
    note: 'Cosimo\'s money helped make Sforza duke in 1450, and flipped the alliances of Italy.' },

  // ───────── IV. 1469–1492 ─────────
  { id: 'joust', ch: 4, at: 1, who: 'lorenzo', title: 'The Joust',
    text: 'A tournament, in Piazza Santa Croce! I shall wear pearls and carry a banner painted by Verrocchio. I am not the best with a lance, but I am paying for the prizes.',
    choices: [
      { t: 'Win it in style', fx: { g: -150, f: 14, s: 10 }, after: 'You win first prize. "Though I was not a great hand at blows," you note afterwards, "nor very strong."' },
      { t: 'Cheer from the stands', fx: { g: -30, f: 3 }, after: 'A cousin wins, and is unbearable for years.' }],
    note: 'February 1469. It cost about ten thousand ducats, by Lorenzo\'s own reckoning, and he really did write that.' },
  { id: 'boulder', ch: 4, who: 'botticelli', title: 'The Boulder',
    text: 'My neighbour the weaver has eight looms. Eight! My walls shake, I can\'t hold a brush. I complained, and he says he\'ll do as he likes in his own house. So I\'ve balanced an enormous rock on my roof, just above his. I\'ll do as I like in <i>my</i> house.',
    choices: [
      { t: 'Admire the rock', fx: { f: 6, muse: 'botticelli' }, after: 'The weaver comes to terms. Sandro, in peace at last, offers you a very good price.' },
      { t: 'Send masons to remove it', fx: { g: -30, f: 3, i: 4 }, after: 'It takes nine men. Nobody can work out how he got it up there.' }],
    note: 'Another of Vasari\'s, and one of his best.' },
  { id: 'pazzihint', ch: 4, at: 3, who: 'pazzi', title: 'The Pope\'s New Banker',
    text: 'The Holy Father asked you for a loan and you said no. So he asked us. You must be tired, Lorenzo, running a whole city at your age. One worries about accidents.',
    choices: [
      { t: 'Squeeze the Pazzi in the courts', fx: { f: -4, g: 120 }, after: 'A convenient new inheritance law costs them a fortune. Francesco stops bowing.' },
      { t: 'Offer him your hand', fx: { f: 6, tower: 1 }, after: 'He takes it, and holds it a moment too long. His cousins buy the house on the corner.' }],
    note: 'Sixtus IV moved the papal account from the Medici to the Pazzi in 1474.' },
  { id: 'conspiracy', ch: 4, at: 6, who: 'pazzi', title: 'High Mass, 26 April 1478', dark: true,
    text: 'The Duomo, Easter season, ten thousand people. The sacristy bell rings. Behind you, two priests reach into their robes. Across the choir, Francesco de\' Pazzi turns towards your brother Giuliano.',
    choices: [
      { t: 'Fight your way to the sacristy', odds: [0.7, { f: 18, tower: -9 }, { f: 10, g: -120, tower: -9 }, 'You vault the altar rail with blood on your collar. The bronze doors slam. Outside the city is already roaring: PALLE! PALLE!', 'A blade opens your neck. A friend sucks the wound in case of poison. You live. Outside: PALLE! PALLE!'] },
      { t: 'Shout for Giuliano', fx: { f: 24, g: -150, tower: -9 }, after: 'He cannot hear you. He never will again. The city hears you, and it does not forgive the Pazzi.' }],
    note: 'Giuliano was stabbed nineteen times. Lorenzo escaped to the sacristy. The Pazzi name and arms were banned from Florence. "Palle", the balls on the Medici shield, was the family\'s rallying cry.' },
  { id: 'naples', ch: 4, at: 7, who: 'notary', title: 'The King Who Keeps His Enemies',
    text: 'The Pope and Naples have declared war, not on Florence, but on you personally. King Ferrante is said to embalm his enemies and dine among them, dressed. You could go and speak to him.',
    choices: [
      { t: 'Sail to Naples, alone', odds: [0.75, { f: 22, s: 10 }, { f: 8, g: -200 }, 'Ten weeks of charm, gifts and geometry. You come home with peace, and a cheering crowd on the quay.', 'He keeps you for months. Peace is signed, at a price. You did not enjoy the dining room.'] },
      { t: 'Hire soldiers', fx: { g: -240, f: -4 }, after: 'They are very good at marching away.' }],
    note: 'Lorenzo went in December 1479, wrote to the Signoria only once he was on the road, and won.' },
  { id: 'giraffe', ch: 4, at: 10, who: 'notary', title: 'A Tall Ambassador',
    text: 'The Sultan of Egypt has sent a giraffe. It is outside. It has eaten the window box. The nuns at three convents have written to ask whether it might visit.',
    choices: [
      { t: 'Build it a heated stable', fx: { g: -80, f: 16, s: 8 }, after: 'It strolls the streets taking apples from second-floor windows. Everyone in Florence is happy for a month.' },
      { t: 'Send it to the nuns', fx: { f: 9 }, after: 'The nuns are never the same.' }],
    note: 'It arrived in November 1487 and really did eat from upper windows. Sadly, it soon hit its head on a beam. It is in Vasari\'s frescoes in the Palazzo Vecchio.' },
  { id: 'faun', ch: 4, at: 11, who: 'michelangelo', title: 'The Faun\'s Tooth',
    text: '<i>(He is about fourteen, covered in dust.)</i> You said my old faun had too many teeth for his age. I\'ve knocked one out and drilled the gum. Look. <i>Look.</i>',
    choices: [
      { t: 'Bring him to live with the family', fx: { i: 14, f: 4, muse: 'michelangelo' }, after: 'He eats at your table beside your children. He will remember it, on the days when he isn\'t furious.' },
      { t: 'Send him home with a florin', fx: { g: -1, f: 2 }, after: 'He keeps the florin, and the grudge.' }],
    note: 'Michelangelo lived in the Medici house from about 1490 to 1492. Condivi and Vasari both tell of the faun.' },
  { id: 'lyre', ch: 4, at: 9, who: 'leonardo', title: 'The Silver Horse\'s Head',
    text: 'I have made a lute in the shape of a horse\'s skull. In silver. It is louder that way. Might I take it to the Duke of Milan? I\'ve drafted a letter. It mentions bridges, cannon, armoured wagons... and, at the end, that I can also paint.',
    choices: [
      { t: 'Send him to Milan as a gift', fx: { g: 160, f: 4 }, after: 'The Duke is delighted, and grateful. "He\'ll finish the horse any day now," writes the Duke, every year for seventeen years.' },
      { t: 'Beg him to stay', fx: { i: 16, muse: 'leonardo' }, after: 'He stays, and begins four new things by supper.' }],
    note: 'The draft of that letter survives. Painting comes tenth.' },
  { id: 'clarice', ch: 4, who: 'clarice', title: 'Poliziano Must Go',
    text: 'Your poet is teaching our son from pagan verses. I set him psalms, he sets him Ovid. I have put Poliziano out of the house. His books are in the road. It may rain.',
    choices: [
      { t: 'Side with Clarice', fx: { f: 6, i: -4 }, after: 'The children learn psalms. Poliziano writes you eleven letters, all of them beautiful, all of them furious.' },
      { t: 'Rescue Poliziano', fx: { i: 10, f: -3 }, after: 'You lodge him at the villa. Dinner at home is conducted in silence.' }],
    note: 'It happened in 1479. Lorenzo gave him a villa at Fiesole.' },
  { id: 'carnival', ch: 4, who: 'lorenzo', title: 'A Song for Carnival',
    text: '"How lovely is youth, and how it slips away. Let whoever wants to be happy, be happy: of tomorrow nothing is certain." Too gloomy for a parade?',
    choices: [
      { t: 'Put it on a cart with Bacchus', fx: { g: -60, f: 14 }, after: 'They sing it until Lent, and then hum it.' },
      { t: 'Publish it with commentary', fx: { i: 12 }, after: 'Forty pages on two lines. The scholars are ecstatic.' }],
    note: '"Quant\'è bella giovinezza" is Lorenzo\'s, and every Italian schoolchild knows it.' },

  // ───────── V. 1494–1513 ─────────
  { id: 'snowman', ch: 5, who: 'michelangelo', title: 'The Snowman',
    text: 'Your brother Piero sent for me. A great commission, he said. It had snowed. He wanted a snowman. In the courtyard. I trained under Bertoldo. I dissect <i>corpses</i>.',
    choices: [
      { t: '"Was it a good snowman?"', fx: { f: 5, muse: 'michelangelo' }, after: 'A long pause. "It was the best one there has ever been," he says.' },
      { t: 'Apologise for Piero', fx: { i: 8 }, after: 'It takes most of the afternoon. There is a lot to cover.' }],
    note: 'January 1494. Nobody drew it.' },
  { id: 'trumpets', ch: 5, at: 1, who: 'notary', title: 'Trumpets and Bells',
    text: 'The King of France is in your family\'s palace with nine thousand men, demanding money. "Or we shall sound our trumpets," he says. Piero Capponi has just torn up the treaty in his face.',
    choices: [
      { t: '"Then we shall ring our bells!"', odds: [0.7, { f: 18 }, { g: -200, f: 8 }, 'The King laughs, nervously. He has seen the narrow streets. He settles for less, and goes.', 'He goes, eventually, with the silver.'] },
      { t: 'Pay him to leave', fx: { g: -260, f: 2 }, after: 'He leaves. So does the good furniture.' }],
    note: 'Capponi\'s answer is still proverbial in Italian: "You sound your trumpets, and we\'ll ring our bells."' },
  { id: 'bonfire', ch: 5, at: 3, who: 'savonarola', title: 'The Bonfire of the Vanities', dark: true,
    text: 'Mirrors! Lutes! False hair! Boccaccio! My children go from door to door for them, and tonight it all burns in the piazza, seven tiers high. What will the daughter of the tyrant bring to the flames?',
    choices: [
      { t: 'Give up a statue', fx: { burn: 1, f: 12 }, after: 'It takes a long time to catch. You do not look away, because he is watching to see if you will.' },
      { t: 'Hide everything, bring old wigs', odds: [0.6, { f: 4 }, { f: -14, g: -120 }, 'A magnificent pile of your aunt\'s wigs goes up. The friar weeps with joy.', 'A child finds the cellar door. The child is very thorough.'] },
      { t: 'Offer to buy the whole pile', fx: { g: -220, s: 20, f: -4 }, after: 'He burns your portrait on the top. But a few canvases seem to have gone missing from the stack.' }],
    note: '7 February 1497. A Venetian merchant did offer 20,000 ducats for the pile, and they burned his likeness on it. Vasari claims Botticelli added his own drawings.' },
  { id: 'plot', ch: 5, who: 'lucrezia', title: 'Three Thousand Ducats',
    text: 'There is a plan to open the gates to Piero one night in April. It needs money, silence, and good weather. If it fails, men will lose their heads. They will hesitate over mine.',
    choices: [
      { t: 'Fund the plot', fx: { g: -180 }, odds: [0.35, { f: 26 }, { f: -8, tower: 1 }, 'It fails, but gloriously, and the city starts to say "Medici" aloud again.', 'It rained. Piero was late, of course. Five men are beheaded and you are questioned until dawn.'] },
      { t: 'Wait. You are good at it.', fx: { f: 4, i: 8 }, after: 'You write to Rome instead. Your brother the cardinal writes back.' }],
    note: 'April 1497. Lucrezia confessed to spending 3,000 ducats. She was released, some said because no one dared touch a woman.' },
  { id: 'fire', ch: 5, at: 4, who: 'savonarola', title: 'The Trial by Fire',
    text: 'A Franciscan has offered to walk through fire if one of my friars will do the same. God will judge between us. The pyre is sixty yards long. All Florence is on the rooftops with snacks.',
    choices: [
      { t: 'Sell seats', fx: { g: 200, f: 2 }, after: 'They argue until dusk about who may wear what into the fire. Then it rains. The crowd is <i>livid</i>.' },
      { t: 'Ask, sweetly, why he isn\'t walking', fx: { f: 16, tower: -2 }, after: 'It spreads across the piazza faster than any fire. By morning they are throwing stones at San Marco.' }],
    note: '7 April 1498. They quarrelled over robes and crucifixes until a storm broke. Within weeks Savonarola himself was hanged and burned.' },
  { id: 'placement', need: 'gigante', ch: 5, at: 7, who: 'botticelli', title: 'Where Do You Put a Giant?',
    text: 'There\'s a committee about where to stand Michelangelo\'s Giant. Me, Leonardo, two Sangallos, the herald, a clockmaker. Leonardo wants it at the back of the loggia, out of the way. I <i>wonder</i> why.',
    choices: [
      { t: 'By the Palazzo door', fx: { f: 9, s: 14 }, after: 'It takes forty men four days, upright, on greased beams. Somebody throws stones at it in the night. Fame at last.' },
      { t: 'Up on the cathedral, as planned', fx: { s: 6, i: 6 }, after: 'It weighs six tons. The engineers look at the roof, then at you, then at the door.' }],
    note: '25 January 1504. The minutes survive, and so does Leonardo\'s suggestion. He didn\'t get his way.' },
  { id: 'nose', need: 'gigante', ch: 5, who: 'notary', title: 'The Nose',
    text: 'Gonfaloniere Soderini has seen the David. He congratulates the artist, and thinks the nose a little thick.',
    choices: [
      { t: 'Tell Michelangelo exactly that', fx: { f: 6, s: 6 }, after: 'He climbs up with a chisel and a hidden fistful of dust, taps nothing, lets it fall. "How\'s that?" "Oh, <i>much</i> better," says Soderini.' },
      { t: 'Defend the nose', fx: { i: 10 }, after: 'You are invited on to the next committee.' }],
    note: 'Vasari\'s, and too good to check.' },
  { id: 'arnoplan', ch: 5, who: 'machiavelli', title: 'Stealing a River',
    text: 'Pisa has rebelled. Leonardo and I have a plan: move the Arno. Two ditches, two thousand labourers, and Pisa wakes up without a river. On paper it is perfect.',
    choices: [
      { t: 'Move the river', fx: { g: -160 }, odds: [0.25, { f: 20, g: 420 }, { i: 14, f: -4 }, 'The river turns. Pisa opens its gates. Machiavelli starts a book.', 'It rains. The ditches collapse. Machiavelli starts a different book.'] },
      { t: 'Leave the river be', fx: { f: 5 }, after: '"It is safer to be feared," he mutters, writing that down.' }],
    note: 'They tried it in 1504. It failed.' },
  { id: 'murals', ch: 5, who: 'machiavelli', title: 'The Battle of the Walls',
    text: 'In the great hall of the Palazzo: Leonardo will paint a battle on one wall, and Michelangelo on the other. They loathe each other. I drew up the contract myself.',
    choices: [
      { t: 'Pay for both', fx: { g: -240, s: 44, i: 12 }, after: 'Leonardo\'s wall melts. Michelangelo goes to Rome. The drawings alone become a school for the whole world.' },
      { t: 'Sell tickets to the quarrel', fx: { g: 140, f: 5 }, after: '"You couldn\'t cast your horse!" roars Michelangelo, across a bridge. Leonardo goes red. Takings are excellent.' }],
    note: 'Neither mural was finished. The insult about the horse was written down by someone who heard it.' },
  { id: 'lisa', ch: 5, at: 6, who: 'leonardo', title: 'The Silk Merchant\'s Wife',
    text: 'Francesco del Giocondo wants a portrait of his wife. A small thing. I\'ll have it done by summer. I have hired musicians, so that she doesn\'t look melancholy.',
    choices: [
      { t: 'Offer to buy it when it\'s done', fx: { g: -80, s: 18 }, after: 'It is never done. He takes it with him everywhere he goes, for the rest of his life.' },
      { t: 'Hire the musicians afterwards', fx: { f: 7 }, after: 'They are very good. She was nearly smiling.' }],
    note: 'Lisa Gherardini lived in Florence. A clerk\'s note of October 1503 confirms Leonardo was painting her.' },
  { id: 'return', ch: 5, at: 11, who: 'machiavelli', title: 'The Family Comes Home',
    text: 'Spanish troops have sacked Prato. The Republic is finished and so is my job. Your brothers will be at the gate by morning. I should like to be of use. I\'ve been thinking of writing something short, about princes.',
    choices: [
      { t: 'Welcome them, forgive everyone', fx: { f: 16, g: -120 }, after: 'Your brother Giuliano shaves off his beard and walks in like any other citizen. The city lets out its breath.' },
      { t: 'Make a list of names', fx: { g: 300, f: -10 }, after: 'It is a long list. Machiavelli is on it, by mistake. Or not.' }],
    note: '1512. Machiavelli was dismissed, jailed and tortured the next year, then sent home, where he wrote The Prince and dedicated it to a Medici.' },

  // ───────── Any time ─────────
  { id: 'harvest', any: 1, who: 'tessa', title: 'The Price of a Loaf',
    text: 'Bad harvest. Flour\'s doubled. I can sell loaves the size of buttons, or I can sell them the right size and starve. Which would you like?',
    choices: [
      { t: 'Buy grain for the city', k: 1, fx: { g: -16, f: 8 }, after: 'She names a bun after you. It is small and hard, but meant kindly.' },
      { t: 'The market will settle it', fx: { f: -7 }, after: 'The market settles it with a brick through your window.' }],
    note: 'Florence\'s government watched bread prices nervously. Orsanmichele, its grain market, doubled as a shrine.' },
  { id: 'rain', any: 1, who: 'farmer', title: 'It Won\'t Rain',
    text: 'It won\'t rain. And if it does rain, it\'ll rain too much. I\'ve got a mind to dig a ditch. A ditch costs money. I\'m only saying.',
    choices: [
      { t: 'Pay for Beppe\'s ditch', k: 1, fx: { g: -18, b: 4 }, after: 'It is a very good ditch. "Won\'t last," says Beppe, proudly.' },
      { t: 'Wish him luck', odds: [0.5, { f: 3 }, { f: -4, b: -2 }, 'It rains exactly the right amount. He is furious.', 'It rains too much. He is delighted.'] }],
    note: 'Beppe is invented. Farmers like him left thousands of tax returns, and few of them are cheerful.' },
  { id: 'lion', any: 1, who: 'notary', title: 'The Lion Is Out',
    text: 'One of the Republic\'s lions has got out of its cage behind the Palazzo. It is walking up the street. It looks embarrassed. What are your instructions?',
    choices: [
      { t: 'Everyone stand very still', odds: [0.7, { f: 9 }, { k: 1, g: -12, f: 2 }, 'It picks up a child by the shirt, puts him down in front of his mother, and goes home. The omen is considered superb.', 'It eats a butcher\'s entire stock and falls asleep. You settle the bill.'] },
      { t: 'Send for the keeper', k: 1, fx: { g: -8, f: 4 }, after: 'He comes with a chair and a ham.' }],
    note: 'Florence kept live lions as mascots for centuries, on what is still Via dei Leoni. The chronicler Villani tells of the one that spared a child.' },
  { id: 'calcio', any: 1, who: 'tessa', title: 'Green Against White',
    text: 'It\'s Santo Spirito against Santa Croce on Sunday. My brother\'s playing. He has lost four teeth in training. We need shirts, and a doctor, and a second doctor.',
    choices: [
      { t: 'Pay for shirts and doctors', k: 1, fx: { g: -14, f: 9 }, after: 'Santo Spirito win by two and a half goals. The half is still disputed.' },
      { t: 'Place a bet', odds: [0.5, { k: 1, g: 24 }, { k: 1, g: -14 }, 'Santa Croce by a nose, and the nose was broken.', 'You backed the side with teeth. A beginner\'s mistake.'] }],
    note: 'Calcio storico is still played every June in Piazza Santa Croce, and is still like this.' },
  { id: 'siena', any: 1, who: 'notary', title: 'A Letter from Siena',
    text: 'The Sienese write that their cathedral is stripier, their horse race faster, and their women cleverer. They ask for a reply at our convenience.',
    choices: [
      { t: 'Reply with a building', k: 1, fx: { g: -20, s: 9 }, after: 'You send no letter, only a drawing of the skyline.' },
      { t: 'Reply with a poem', fx: { f: 5, i: 2 }, after: 'It rhymes "Siena" with something regrettable. It is a triumph.' }],
    note: 'Dante, a Florentine, called the Sienese the vainest people alive. Relations have not entirely recovered.' },
  { id: 'dowry', any: 1, who: 'tessa', title: 'A Wedding, Perhaps',
    text: 'My girl wants to marry the cooper\'s son. The cooper wants a dowry. I have eleven loaves and a cat. You did say to come to you if ever.',
    choices: [
      { t: 'Give the dowry', k: 1, fx: { g: -15, f: 8 }, after: 'You are asked to be godfather to the first six children.' },
      { t: 'Offer the cat a job', fx: { f: 3, i: 2 }, after: 'It is now the bank\'s cat, and outranks two clerks.' }],
    note: 'Dowries were so ruinous that in 1425 Florence set up a public fund for them. You invested when a daughter was small, and prayed.' },
  { id: 'denounce', any: 1, who: 'notary', title: 'The Box in the Wall',
    text: 'Someone has posted an unsigned letter in the denunciation box. It says that you water your wine, admire yourself in windows, and wish to be king.',
    choices: [
      { t: 'Read it aloud in the piazza', fx: { f: 7 }, after: '"The wine part is true," you say. They love you for it.' },
      { t: 'Find out who wrote it', k: 1, fx: { g: -10, tower: -1, f: -2 }, after: 'A cousin of a cousin of a rival. He finds that he prefers to live in Lucca.' }],
    note: 'The boxes were called tamburi. Leonardo was denounced through one, anonymously, in 1476. The case was dropped.' },
  { id: 'flood', any: 1, who: 'farmer', title: 'The Arno Is Up',
    text: 'River\'s in the cellar. Said it would be. There\'s a barrel gone past with a priest on it.',
    choices: [
      { t: 'All hands to the banks', k: 1, fx: { g: -18, f: 7 }, after: 'You pass buckets with everyone else. It does more for you than any speech.' },
      { t: 'Move the ledgers upstairs', fx: { f: -6, i: 3 }, after: 'The ledgers are bone dry. This is noticed.' }],
    note: 'The Arno flooded in 1333 (when it took the old Ponte Vecchio), in 1557 and in 1966, and in many years between.' },
];
export const EVENTS = E;

// What the locals say when you tap them.
const NAMES = ['Nanni the cooper', 'Lapo, a wool-carder', 'Monna Ginevra, a widow', 'Bartolo the notary\'s clerk', 'Caterina, a silk-winder', 'Old Tano', 'Ser Piero\'s seven children', 'Dianora, a midwife', 'Meo, who sells eels', 'Fioretta, who sings', 'Two brothers not on speaking terms', 'Ghita the laundress'];
const LINES = {
  casa: ['owes your bank four florins, and hopes you\'ve forgotten.', 'swears the stairs are haunted. It is the cat.', 'keeps a pig indoors. The pig has the better room.', 'has a cousin who once saw the Pope\'s ankle.', 'is saving for a window.', 'says the Dome will never stand. Said so yesterday as well.', 'has painted the Virgin over the door, and spelled her wrong.', 'lost eleven lire on the calcio, and won\'t discuss it.'],
  work: ['The foreman is asleep. The apprentices would like you to know that.', 'Business is good, which here means "could be worse".', '"Quality you can feel!" It has already come off on your sleeve.', 'They have been about to start on your order since Tuesday.'],
  soul: ['The bell is a quarter-tone flat. It is much loved.', 'A novice is asleep in the third pew.', 'Somebody has scratched "Lapo loves Nanna" behind the altar.', 'They are praying for you, by name, and with a price list.'],
  live: ['Beppe says it won\'t be enough.', 'The mice are in excellent health.', 'It smells of straw, and of money.'],
  fair: ['Two old men have claimed the bench until 1450.', 'Lovers by night, pigeons by day.', 'A child has fallen in. The child is fine, and has gone back for more.'],
};
export function gossip(b, d) {
  const h = (b.uid * 7 + b.x * 3 + b.z) >>> 0;
  if (d.tag === 'home') return `${NAMES[h % NAMES.length]} ${NAMES[h % NAMES.length].includes('children') || NAMES[h % NAMES.length].includes('brothers') ? 'live here. The cellar floods.' : LINES.casa[(h >> 2) % LINES.casa.length]}`;
  const l = LINES[d.cat];
  return l ? l[h % l.length] : '';
}
