/* Lerneinheiten für das Allgemeinwissen (eigene Texte, kein Buchtext).
   Ablauf je Einheit: raten → kurz lesen → abfragen → Warum-Fragen laut beantworten → Sprechaufgabe später wiederholen.
   Frage: a = angezeigte Antwort, alt = weitere akzeptierte Schreibweisen, opts = 3 falsche Antworten,
   mcOnly = nur Auswahl (zu lang zum Eintippen), news = Neuigkeit seit dem Schulbuch. */
export const LESSON_DATE = '9. Dezember 2026';

const q = (id, text, a, opts, more = {}) => ({ id, q: text, a, opts, ...more });

export const LESSONS = [
  {
    topic: 4, title: 'Land of dreams? USA',
    units: [
      {
        id: 'us-immigration', title: 'A nation of immigrants',
        text: [
          'Native Americans lived in North America long before Europeans arrived. From the 1600s, settlers came from Europe, and millions of Africans were brought by force as slaves.',
          'In the 1840s many Irish people fled the potato famine, and many Germans came after the failed revolution of 1848.',
          'Around 1900 millions of people from Southern and Eastern Europe arrived, many of them through Ellis Island in New York.',
          'Laws in the 1920s limited immigration with quotas for each country. The Immigration Act of 1965 ended this system.',
          'Since then most immigrants have come from Latin America and Asia. Today about one in seven people in the USA was born in another country.',
        ],
        examples: [
          'About 12 million immigrants passed through Ellis Island between 1892 and 1954.',
          'The Chinese Exclusion Act of 1882 was the first law to ban a whole national group.',
          'A poem on the Statue of Liberty welcomes "your tired, your poor".',
        ],
        news: [{ h: 'Birthright citizenship (30 June 2026)', text: 'The Supreme Court ruled 6–3 that children born in the USA are citizens, even if their parents are there illegally or only temporarily. It struck down an executive order that tried to limit this right.' }],
        questions: [
          q('imm1', 'Which disaster made many Irish people leave for America in the 1840s?', 'the potato famine', ['an earthquake', 'a war with England', 'a gold rush'], { alt: ['potato famine', 'famine'] }),
          q('imm2', 'Through which island in New York did millions of immigrants arrive around 1900?', 'Ellis Island', ['Long Island', 'Staten Island', 'Rhode Island'], { alt: ['Ellis'] }),
          q('imm3', 'Which law of 1882 banned a whole national group from immigrating?', 'the Chinese Exclusion Act', ['the Irish Exclusion Act', 'the Mexican Border Act', 'the German Quota Act'], { mcOnly: true }),
          q('imm4', 'In which year did a new law end the quotas for each country?', '1965', ['1924', '1945', '1990']),
          q('imm5', 'Where do most immigrants to the USA come from today?', 'Latin America and Asia', ['Western Europe', 'Africa and Australia', 'Canada'], { mcOnly: true }),
          q('imm6', 'About how many people in the USA today were born in another country?', 'about one in seven', ['about one in fifty', 'about one in two', 'about one in three'], { mcOnly: true }),
          q('imm7', 'What did the Supreme Court decide about birthright citizenship in June 2026?', 'Children born in the USA are citizens, even if their parents are there illegally', ['Only children of citizens are citizens', 'Each state can decide', 'Citizenship needs ten years of residence'], { mcOnly: true, news: true }),
        ],
        why: [
          { q: 'Why is the USA often called a "nation of immigrants"?', points: ['Almost all Americans have ancestors from other countries', 'Several waves: Europe, Africa (by force), Latin America, Asia', 'Immigrants built railways, factories and cities', 'Ideas of the "melting pot" or "salad bowl"'] },
          { q: 'Why is immigration so controversial in the USA today?', points: ['Illegal immigration, especially across the Mexican border', 'Fear for jobs and wages vs. need for workers', 'Security concerns vs. humanitarian concerns', 'Court decisions and executive orders, e.g. on birthright citizenship'] },
        ],
        task: { q: 'Talk for two minutes: Is the USA still a land of dreams for immigrants?', points: ['Short history: waves of immigration', 'Reasons people come: work, freedom, safety', 'Problems: illegal immigration, strict rules, discrimination', 'An example (Ellis Island, Latin America, birthright citizenship)', 'Your own opinion with a reason'] },
      },
      {
        id: 'us-dream', title: 'The American Dream',
        text: [
          'The American Dream is the idea that anyone in the USA can succeed through hard work, no matter where they come from.',
          'Its roots go back to the Declaration of Independence of 1776, which speaks of "life, liberty and the pursuit of happiness".',
          'The writer James Truslow Adams made the term popular in 1931.',
          'Typical symbols are owning a house, starting a business and children being better off than their parents.',
          'Critics say the dream has become harder to reach because of growing inequality and the high costs of college, health care and housing.',
        ],
        examples: [
          'A study by economist Raj Chetty: about 90% of Americans born in 1940 earned more than their parents, but only about 50% of those born in 1980.',
          '"From rags to riches": stories of people who started poor and became rich.',
          'Many large US companies were founded by immigrants or their children.',
        ],
        questions: [
          q('dr1', 'Which document of 1776 speaks of "life, liberty and the pursuit of happiness"?', 'the Declaration of Independence', ['the Constitution', 'the Bill of Rights', 'the Gettysburg Address'], { alt: ['Declaration of Independence'] }),
          q('dr2', 'Who made the term "American Dream" popular in 1931?', 'James Truslow Adams', ['Abraham Lincoln', 'Martin Luther King', 'Benjamin Franklin'], { mcOnly: true }),
          q('dr3', 'What does "from rags to riches" mean?', 'from being poor to being rich', ['from being rich to being poor', 'from the country to the city', 'from school to work'], { mcOnly: true }),
          q('dr4', 'About how many Americans born in 1980 earn more than their parents?', 'about half', ['almost all', 'about a quarter', 'about 10%'], { mcOnly: true }),
          q('dr5', 'Name one typical symbol of the American Dream.', 'owning a house', ['paying high taxes', 'living with your parents', 'working for the state'], { mcOnly: true }),
          q('dr6', 'In which year was the Declaration of Independence signed?', '1776', ['1492', '1865', '1789']),
        ],
        why: [
          { q: 'Why do many people say the American Dream is harder to reach today?', points: ['Growing gap between rich and poor', 'High costs of college (student debt), health care and housing', 'Fewer children earn more than their parents (Chetty study)', 'Counterpoint: there are still many success stories, often by immigrants'] },
        ],
        task: { q: 'Talk for two minutes: Is the American Dream still alive?', points: ['Explain what the American Dream means', 'Where the idea comes from (1776, Adams 1931)', 'Arguments that it is alive: success stories, immigrants, start-ups', 'Arguments against: inequality, costs, falling mobility', 'Your opinion'] },
      },
      {
        id: 'us-guns', title: 'Guns and the Second Amendment',
        text: [
          'The Second Amendment of 1791 protects "the right of the people to keep and bear arms". It is part of the Bill of Rights.',
          'For a long time people argued whether this is a right of each person or only of a militia. In 2008 the Supreme Court decided in the Heller case that it is an individual right.',
          'Civilians in the USA own almost 400 million guns, more guns than there are people.',
          'Every year tens of thousands of people die from guns. More than half of these deaths are suicides.',
          'The National Rifle Association (NRA) is a powerful lobby for gun rights. Gun control groups want background checks and bans on assault weapons.',
        ],
        examples: [
          'Mass shootings at schools, such as Sandy Hook (2012) and Uvalde (2022), led to new debates.',
          'Gun laws differ a lot between states, for example California and Texas.',
        ],
        news: [{ h: 'Supreme Court (2 December 2026)', text: 'The court heard arguments on bans of AR-15-style rifles in Connecticut and Illinois. A decision is expected in 2027.' }],
        questions: [
          q('gun1', 'Which amendment protects the right to keep and bear arms?', 'the Second Amendment', ['the First Amendment', 'the Fifth Amendment', 'the Eighth Amendment'], { alt: ['second', '2nd', 'second amendment', '2nd amendment'] }),
          q('gun2', 'In which year did the Supreme Court decide that gun ownership is an individual right (Heller)?', '2008', ['1791', '1968', '2020']),
          q('gun3', 'About how many guns do civilians in the USA own?', 'almost 400 million', ['about 4 million', 'about 40 million', 'about 4 billion'], { mcOnly: true }),
          q('gun4', 'Which share of gun deaths in the USA are suicides?', 'more than half', ['almost none', 'about 10%', 'about a quarter'], { mcOnly: true }),
          q('gun5', 'What is the name of the best-known gun rights lobby? (short form)', 'NRA', ['FBI', 'NAACP', 'CIA'], { alt: ['National Rifle Association', 'the NRA'] }),
          q('gun6', 'What did the Supreme Court discuss in December 2026?', 'bans on AR-15-style rifles', ['banning all handguns', 'abolishing the Second Amendment', 'gun laws in schools'], { mcOnly: true, news: true }),
        ],
        why: [
          { q: 'Why is it so hard to pass stricter gun laws in the USA?', points: ['The right is in the Constitution and protected by the Supreme Court', 'A strong gun lobby (NRA)', 'Gun culture: hunting, self-defence, distrust of the government', 'Big differences between rural and urban areas, and between the parties'] },
        ],
        task: { q: 'Talk for two minutes: Should it be harder to buy a gun in the USA?', points: ['What the Second Amendment says', 'Facts: number of guns, deaths, suicides', 'Arguments for gun rights', 'Arguments for gun control (e.g. background checks)', 'Your opinion'] },
      },
      {
        id: 'us-death', title: 'The death penalty',
        text: [
          'The Eighth Amendment forbids "cruel and unusual punishments". People disagree about whether the death penalty is one.',
          'The Supreme Court stopped executions in 1972 and allowed them again in 1976.',
          'About half of the 50 states still have the death penalty in their laws. Texas has carried out the most executions.',
          'The most common method is lethal injection. Some states also use the firing squad or nitrogen gas.',
          'In Europe the death penalty is abolished. West Germany abolished it in its Basic Law of 1949.',
        ],
        examples: [
          'Since the 1970s, about 200 people sentenced to death have later been found innocent and released.',
          'Support in polls has fallen: in October 2026 Gallup found 49% in favour and 45% against.',
        ],
        news: [
          { h: 'Military execution (5 December 2026)', text: 'Nidal Hasan, who killed 13 people at Fort Hood in 2009, was executed. It was the first US military execution since 1961.' },
          { h: 'California (3 December 2026)', text: 'The state Attorney General said the death penalty, as applied, violates California\'s constitution because of racial disparities. The case is still open.' },
        ],
        questions: [
          q('dp1', 'Which amendment forbids "cruel and unusual punishments"?', 'the Eighth Amendment', ['the Second Amendment', 'the First Amendment', 'the Tenth Amendment'], { alt: ['eighth', '8th', 'eighth amendment', '8th amendment'] }),
          q('dp2', 'Which state has carried out the most executions?', 'Texas', ['California', 'New York', 'Alaska']),
          q('dp3', 'What is the most common method of execution?', 'lethal injection', ['the electric chair', 'hanging', 'the firing squad'], { alt: ['injection'] }),
          q('dp4', 'How many US states still have the death penalty in their laws?', 'about half', ['all 50', 'none', 'only one'], { mcOnly: true }),
          q('dp5', 'In which year did West Germany abolish the death penalty?', '1949', ['1918', '1968', '1990']),
          q('dp6', 'What did a Gallup poll in October 2026 show?', 'about half of Americans support the death penalty', ['almost all support it', 'almost nobody supports it', 'support has never been higher'], { mcOnly: true, news: true }),
        ],
        why: [
          { q: 'Why do some Americans want to keep the death penalty, and why do others want to abolish it?', points: ['For: just punishment, closure for victims\' families, the murderer can never kill again', 'Against: innocent people can be executed', 'Against: no proven deterrent effect, racial bias, high costs', 'Many countries and all EU states have abolished it'] },
        ],
        task: { q: 'Talk for two minutes: Should the USA abolish the death penalty?', points: ['What the Eighth Amendment says', 'Facts: about half the states, Texas, lethal injection', 'Arguments for and against', 'A recent example (Hasan, California, Gallup)', 'Your opinion'] },
      },
      {
        id: 'us-politics', title: 'How the USA is governed',
        text: [
          'Power is divided between three branches: Congress makes laws, the President carries them out and the Supreme Court decides whether they fit the Constitution.',
          'Congress has two chambers: the House of Representatives with 435 members and the Senate with 100 senators, two from each state.',
          'The President is elected every four years and can serve only two terms. He or she must be at least 35 years old and born a US citizen.',
          'In primaries the parties choose their candidates. The President is not elected directly but by the Electoral College: 538 electors, and 270 votes are needed to win.',
          'In most states the winner of the popular vote gets all the state\'s electoral votes. The new President takes office on 20 January.',
        ],
        examples: [
          'In 2000 and 2016 the winner of the Electoral College lost the national popular vote.',
          'Only Maine and Nebraska split their electoral votes.',
          'The two main parties are the Democrats and the Republicans.',
        ],
        questions: [
          q('pol1', 'How many electoral votes does a candidate need to win?', '270', ['218', '300', '538']),
          q('pol2', 'How many members does the Senate have?', '100', ['50', '435', '538']),
          q('pol3', 'How many judges sit on the Supreme Court?', '9', ['5', '12', '15'], { alt: ['nine'] }),
          q('pol4', 'How old must a President be at least?', '35', ['18', '30', '40']),
          q('pol5', 'How many terms can a President serve?', 'two', ['one', 'three', 'as many as they want'], { alt: ['2', 'two terms'] }),
          q('pol6', 'On which date does a new President take office?', '20 January', ['4 July', '1 November', '31 December'], { alt: ['january 20', 'january 20th', '20th january', '20th of january'] }),
          q('pol7', 'Which two states split their electoral votes?', 'Maine and Nebraska', ['Texas and Florida', 'California and New York', 'Ohio and Iowa'], { mcOnly: true }),
        ],
        why: [
          { q: 'Why do some Americans want to abolish the Electoral College?', points: ['A candidate can win without most votes nationwide (2000, 2016)', 'Votes in small states count more per person', 'Campaigns focus on a few swing states', 'Counterpoint: it protects smaller states and fits the federal system'] },
        ],
        task: { q: 'Talk for two minutes: Should the President be elected by popular vote?', points: ['How the election works: primaries, Electoral College, 270', 'Examples: 2000 and 2016', 'Arguments for the Electoral College', 'Arguments for a popular vote', 'Your opinion'] },
      },
      {
        id: 'us-civil', title: 'The Civil Rights Movement',
        text: [
          'After slavery ended in 1865, many Southern states passed laws that kept Black and white people separate. This was called segregation.',
          'In 1954 the Supreme Court decided in Brown v. Board of Education that separate schools are unconstitutional.',
          'In 1955 Rosa Parks refused to give up her bus seat to a white man. The Montgomery Bus Boycott that followed lasted more than a year.',
          'Martin Luther King led non-violent protests. In 1963 he gave his "I Have a Dream" speech in Washington. He was murdered in 1968.',
          'The Civil Rights Act of 1964 banned discrimination, and the Voting Rights Act of 1965 protected the right to vote.',
        ],
        examples: [
          'Black Lives Matter began in 2013; huge protests followed the killing of George Floyd by a police officer in 2020.',
          'Malcolm X at first accepted violence for self-defence, unlike King.',
        ],
        news: [{ h: 'Voting Rights Act (29 April 2026)', text: 'In Louisiana v. Callais the Supreme Court ruled 6–3 in a way that makes it much harder to challenge voting maps that weaken minority votes. Critics say a key civil rights protection was weakened.' }],
        questions: [
          q('cr1', 'Which court case ended segregation in schools in 1954?', 'Brown v. Board of Education', ['Roe v. Wade', 'Heller v. Washington', 'Parks v. Alabama'], { alt: ['Brown v Board', 'Brown'] }),
          q('cr2', 'Who refused to give up her bus seat in 1955?', 'Rosa Parks', ['Harriet Tubman', 'Michelle Obama', 'Maya Angelou'], { alt: ['Parks'] }),
          q('cr3', 'What is Martin Luther King\'s famous speech of 1963 called?', 'I Have a Dream', ['Yes We Can', 'We Shall Overcome', 'Ask Not'], { alt: ['i have a dream speech'] }),
          q('cr4', 'Which law of 1964 banned discrimination?', 'the Civil Rights Act', ['the Voting Rights Act', 'the Bill of Rights', 'the Emancipation Proclamation'], { alt: ['Civil Rights Act'] }),
          q('cr5', 'What is the word for keeping Black and white people separate by law?', 'segregation', ['integration', 'immigration', 'emancipation']),
          q('cr6', 'Which movement grew after the killing of George Floyd in 2020?', 'Black Lives Matter', ['Occupy Wall Street', 'Me Too', 'Fridays for Future'], { alt: ['BLM'] }),
          q('cr7', 'What did the Supreme Court decide in Louisiana v. Callais (2026)?', 'It became much harder to challenge voting maps that weaken minority votes', ['Every state must draw new maps every year', 'Voting became compulsory', 'The Voting Rights Act was strengthened'], { mcOnly: true, news: true }),
        ],
        why: [
          { q: 'Why is Martin Luther King\'s dream not fully reached today?', points: ['Laws changed, but inequality remains: income, wealth, schools', 'Differences in policing and prisons', 'Debates about voting rights and voting maps', 'Progress: Black politicians, a Black President (Obama), new protest movements'] },
        ],
        task: { q: 'Talk for two minutes: How far has the USA come since the Civil Rights Movement?', points: ['Segregation and key events (1954, 1955, 1963)', 'The laws of 1964 and 1965', 'What has improved', 'What problems remain (BLM, voting rights)', 'Your opinion'] },
      },
    ],
  },
];

export const lessonTopic = n => LESSONS.find(t => t.topic === +n);
export const allUnits = () => LESSONS.flatMap(t => t.units.map(u => ({ ...u, topic: t.topic })));
export const unitById = id => allUnits().find(u => u.id === id);
