/* Themen der Englisch-Kommunikationsprüfung – eigene Zusammenfassungen, kein Buchtext.
   news: Stand NEWS_DATE; card leer = Themenkarte folgt (Training geht trotzdem). */
export const NEWS_DATE = '8. Dezember 2026';

export const PHRASES = {
  monologue: ['The cartoon / quotation shows …', 'In the foreground / background there is …', 'The artist wants to criticise …', 'This is linked to …', 'On the one hand … on the other hand …', 'In my view …', 'To sum up …'],
  dialogue: ['In my view …', 'I see your point, but …', 'That may be true, but …', 'What would you say to …?', 'Take, for example, …', 'Could we agree that …?', 'Sorry, may I add something?'],
};

const s = (h, o) => ({ h, ...o });
const news = (h, text, url) => ({ h, text, url });

export const TOPICS = [
  {
    n: 1, title: 'Ecological issues',
    card: [
      s('How to feed the world', { points: ['Planetary health diet: mostly plants, less meat, dairy, fat and sugar.', 'Livestock needs a lot of land and produces methane.', 'Diet change is necessary but not enough; governments and industry must act too.'], words: 'plant-based diet, livestock, greenhouse gas emissions, sustainability' }),
      s('Facing climate change', {
        points: ['Greenhouse gases such as CO2 and methane trap heat.', 'Causes: burning coal, oil and gas; deforestation.', 'Effects: extreme weather, droughts, floods, rising sea levels, loss of biodiversity.', 'Paris Agreement (2015): well below 2°C, ideally 1.5°C. No penalties.', 'Kyoto Protocol (1997): first binding targets; the USA signed but never ratified it.', 'Film "Before the Flood": fossil fuels, palm oil, beef; solutions include renewables and a carbon tax.'],
        news: [
          news('Temperature', 'January to September 2026 was about 1.47°C above pre-industrial levels.', 'https://www.commondreams.org/news/state-of-the-climate-2026'),
          news('COP31 in Antalya (22 November 2026)', 'No agreement on the main overall decision; countries were divided over fossil fuels.', 'https://news.un.org/en/story/2026/11/1168855'),
          news('End of the combustion engine', 'A European Parliament committee voted to soften the 2035 target from 100% to 87.5%. Not final yet.', 'https://www.eunews.it/en/2026/11/04/parliament-gives-initial-approval-to-the-backtracking-on-the-ban-on-internal-combustion-engines-from-2035/'),
        ],
        words: 'global warming, fossil fuels, renewable energy, net zero, reforestation, extinction',
      }),
      s('The blue planet', { points: ['The Great Pacific Garbage Patch is an area with a lot of floating debris between Hawaii and California.', 'Solutions: reduce, reuse, repair, recycle; bans or charges on single-use plastic.'], news: [news('Plastics treaty', 'Still no global treaty. Talks are due to resume in March 2027 in Nairobi.', 'https://www.local10.com/news/world/2026/12/05/plastics-treaty-chair-seeks-common-ground-as-countries-remain-divided-over-plastic-production-limits/')], words: 'debris, microplastics, to dump, single-use plastic' }),
      s('Water shortage', { points: ['Water use per person and day: Germany about 125 litres, USA about 300.', 'Hidden water: about 2,500 litres for a cotton T-shirt.', 'Causes: heat, droughts, water-intensive crops.'], news: [news('Colorado River', 'Large cuts for Arizona, California and Nevada in 2027 and 2028; the states are negotiating how to share them.', 'https://www.kjzz.org/politics/2026-12-02/arizona-moves-toward-finalizing-colorado-river-agreement-but-uncertainty-in-california-remains')], words: 'drought, water shortage, reservoir, to conserve, to ration' }),
    ],
    quote: 'We do not inherit the Earth from our parents; we borrow it from our children.',
    cartoon: 'A family sits happily at dinner while sea water rises under the table.',
    debates: [
      { q: 'Should school canteens introduce a compulsory veggie day?', pro: ['Less meat means less land and fewer emissions.', 'It is often healthier.', 'One day a week is an easy first step.'], con: ['Food is a personal choice.', 'Students will simply buy meat somewhere else.', 'Jobs in farming depend on meat.'] },
      { q: 'Should single-use plastic be banned completely?', pro: ['It tackles the problem at its source.', 'Recycling alone is not enough.', 'It protects sea life and our health.'], con: ['Plastic is cheap and useful, for example in medicine.', 'Alternatives can use more energy and water.', 'Better waste management may be enough.'] },
    ],
  },
  {
    n: 2, title: 'Science and technology',
    card: [
      s('Inventions', { points: ['Printing press (1440), steam engine (1712), telephone (1876), car (1886), television (1920s).'], ask: 'Which invention changed life most?' }),
      s('Genetic engineering', { points: ['GM organisms have DNA changed in a way that would not happen naturally.', 'Pro: resistance to disease and drought, fewer pesticides. Contra: distrust, environmental risks, dependence on seed companies.'], news: [news('New EU rules (June 2026)', 'Some plants made with new genomic techniques such as CRISPR are now treated like normal plants.', 'https://food.ec.europa.eu/plants/new-genomic-techniques_en')], words: 'genetically modified, crop, resistance, herbicide' }),
      s('Digital world and AI', { points: ['Smart homes are convenient; the concern is what happens to personal data.', 'AI imitates learning and decision-making. Hopes: problem-solving. Fears: lost jobs, bias, deepfakes.'], news: [news('EU AI Act', 'Strict rules for high-risk AI were postponed to 2 December 2027.', 'https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/')], words: 'device, remotely, decision-making, to mimic, superficial' }),
      s('Surveillance and state control', { points: ['China is the world leader in video surveillance.', 'USA: no single national law. Russia: cameras are also used to track protesters.', 'EU: real-time facial recognition by police in public places is banned, with narrow exceptions.'], news: [news('UK (4 November 2026)', 'The government plans a law and a watchdog for police facial recognition.', 'https://captaincompliance.com/education/uk-police-facial-recognition-law-biometrics-oversight-body/')], words: 'CCTV, facial recognition, privacy, suspect' }),
    ],
    quote: 'If you have nothing to hide, you have nothing to fear.',
    cartoon: 'A smart speaker takes notes while a couple has a private conversation.',
    debates: [
      { q: 'Should your city use facial recognition cameras?', pro: ['They help to prevent and solve crimes.', 'They can find missing people.', 'Many people feel safer.'], con: ['We lose our privacy.', 'The software can identify the wrong person.', 'Governments can abuse it.'] },
      { q: 'Will artificial intelligence do more good than harm?', pro: ['It helps in medicine and research.', 'It can take over boring or dangerous work.', 'It can personalise learning.'], con: ['Many jobs may disappear.', 'It can be biased and spread deepfakes.', 'People may stop thinking for themselves.'] },
    ],
  },
  {
    n: 3, title: 'Consumerism', card: [],
    quote: 'We buy things we do not need to impress people we do not like.',
    cartoon: 'A person pushes an overflowing shopping cart into an already full flat.',
    debates: [
      { q: 'Should fast fashion be taxed more heavily?', pro: ['It creates huge amounts of waste.', 'Workers often earn very little.', 'A higher price makes people buy less.'], con: ['Poorer families need cheap clothes.', 'Factory jobs could be lost.', 'Consumers should decide for themselves.'] },
      { q: 'Should advertising aimed at children be banned?', pro: ['Children cannot always recognise advertising.', 'It can create pressure and unhealthy habits.', 'Parents would have fewer conflicts.'], con: ['Children should learn to deal with advertising.', 'It pays for free content.', 'A ban is hard to enforce online.'] },
    ],
  },
  {
    n: 4, title: 'Land of dreams? USA',
    card: [
      s('Immigration', { points: ['1820–1880: Irish famine, German revolution, Gold Rush. 1880–1930: industrialisation.', 'Since 1965: many people from Latin America and Asia.'], news: [news('Birthright citizenship (30 June 2026)', 'The Supreme Court ruled 6–3 that children born in the USA are citizens.', 'https://www.congress.gov/crs-product/LSB11468')], words: 'birthright citizenship, executive order, to strike down' }),
      s('Capital punishment', { points: ['The Eighth Amendment forbids cruel and unusual punishments.', 'Gallup, October 2026: 49% in favour, 45% opposed.'], news: [news('California (3 December 2026)', 'The Attorney General concluded that the death penalty as applied violates the state constitution. The case is open.', 'https://calmatters.org/politics/2026/12/bonta-death-penalty-filing/')], words: 'death row, deterrent, retribution, to abolish' }),
      s('Guns', { points: ['Second Amendment: the right to keep and bear arms.', 'Heller (2008): an individual right to keep a gun for self-defence.'], news: [news('Assault weapons (2 December 2026)', 'The Supreme Court heard arguments on rifle bans. No decision yet.', 'https://time.com/article/2026/12/02/supreme-court-ar-15-assault-semiautomatic-rifle-bans-constitutional-arguments/')], words: 'to bear arms, militia, background check, gun control' }),
      s('Electing the President', { points: ['Primaries, conventions, general election, Electoral College, inauguration.', '270 of 538 electoral votes are needed.'] }),
      s('Civil Rights Movement', { points: ['1955–56: Rosa Parks and the Montgomery Bus Boycott.', '1963: "I Have a Dream". 1964/65: Civil Rights Act and Voting Rights Act.'], news: [news('Voting Rights Act (29 April 2026)', 'A 6–3 Supreme Court ruling made it much harder to challenge voting maps for weakening minority votes.', 'https://www.congress.gov/crs-product/LSB11431')], words: 'segregation, boycott, discrimination, redistricting' }),
    ],
    quote: 'In America, anyone can make it if they work hard enough.',
    cartoon: 'The Statue of Liberty stands behind a high fence with a closed gate.',
    debates: [
      { q: 'Should it be harder to buy a gun in the USA?', pro: ['Easy access to guns costs lives.', 'Background checks can reduce risks.', 'Mass shootings show the need for action.'], con: ['Self-defence is a basic right.', 'It is protected by the Constitution.', 'Criminals ignore gun laws anyway.'] },
      { q: 'Should the death penalty be abolished?', pro: ['Innocent people can be executed.', 'A deterrent effect is not proven.', 'The state should not take lives.'], con: ['It is just punishment for the worst crimes.', 'It gives victims\' families closure.', 'The murderer can never kill again.'] },
    ],
  },
  {
    n: 5, title: 'The UK and its people',
    card: [
      s('From Empire to Commonwealth', { points: ['Around 1920 the Empire covered about a quarter of the world\'s land.', '1947: India and Pakistan became independent. 1948: Windrush. 1997: Hong Kong returned to China.', 'The Commonwealth has 56 member states with voluntary membership.'], news: [news('Antigua summit (November 2026)', 'Britain agreed to a dialogue on the harm of the slave trade, but gave no apology and no reparations.', 'https://caribbean360.com/reparations-now-king-and-burnham-face-protests-at-antigua-commonwealth')], words: 'empire, colony, independence, legacy, reparations' }),
      s('Multicultural Britain', { points: ['England and Wales, Census 2021: White 81.7%, Asian 9.3%, Black 4.0%, Mixed 2.9%, Other 2.1%.', 'Reasons: imperial links, labour shortages after 1945, immigration from the Commonwealth and the EU.'] }),
      s('Progress or exploitation?', { points: ['Progress: railways, schools, institutions, a global language.', 'Exploitation: slavery, violence, taken resources, suppressed cultures.'] }),
    ],
    quote: 'The sun never sets on the British Empire.',
    cartoon: 'A lion wearing a crown looks at a world map that is getting smaller.',
    debates: [
      { q: 'Should Britain pay reparations for slavery?', pro: ['Britain became rich from slavery.', 'The consequences can still be felt today.', 'An apology without action is not enough.'], con: ['Nobody alive today was responsible.', 'It is hard to decide who should get the money.', 'Cooperation and investment help more.'] },
      { q: 'Is the Commonwealth still useful today?', pro: ['Small states get a voice.', 'It supports trade and exchange.', 'Membership is voluntary.'], con: ['It reminds people of colonial rule.', 'It has little real power.', 'Other organisations are more important.'] },
    ],
  },
  {
    n: 6, title: 'Diverse identities',
    card: [
      s('Gender: "The Story of X" (Lois Gould)', { points: ['A baby is raised without anyone knowing whether it is a boy or a girl.', 'X plays all games; other children copy this freedom; parents complain.', 'Message: many differences between boys and girls are taught.'], words: 'sex, gender, gender identity, stereotype, upbringing' }),
      s('Germany today', { points: ['Since November 2024 the Self-Determination Act allows a change of legal gender and first name by declaration.', 'The law is politically disputed.'] }),
    ],
    quote: 'There are no toys for boys and toys for girls, only toys.',
    cartoon: 'A child stands unsure between a pink aisle and a blue aisle in a toy shop.',
    debates: [
      { q: 'Should children be raised gender-neutrally?', pro: ['Children can follow their own interests.', 'It reduces stereotypes in later jobs.', 'It supports equality.'], con: ['Children may be teased or excluded.', 'Society is not neutral, so it cannot work.', 'Some differences may be natural.'] },
    ],
  },
  {
    n: 7, title: 'Issues of globalisation', card: [],
    quote: 'Think globally, act locally.',
    cartoon: 'A T-shirt travels around the whole world before it reaches a shop.',
    debates: [
      { q: 'Does globalisation do more good than harm?', pro: ['Goods become cheaper.', 'It creates jobs in developing countries.', 'People and ideas connect.'], con: ['Workers are often exploited.', 'Transport damages the climate.', 'Local businesses and cultures suffer.'] },
    ],
  },
  {
    n: 8, title: 'The world of work', card: [],
    quote: 'Choose a job you love, and you will never have to work a day in your life.',
    cartoon: 'A robot sits at a desk while a worker waits outside with a box.',
    debates: [
      { q: 'Should there be a four-day working week?', pro: ['People are healthier and more motivated.', 'Families get more time together.', 'Productivity can rise.'], con: ['Companies may have higher costs.', 'The work must be done in less time.', 'It does not suit every job.'] },
      { q: 'Should everyone get an unconditional basic income?', pro: ['It protects people if jobs disappear.', 'It reduces poverty.', 'People can study or care for others.'], con: ['It is very expensive.', 'Some people might stop working.', 'Help should go to those who need it.'] },
    ],
  },
];
export const topicByN = n => TOPICS.find(t => t.n === +n);
