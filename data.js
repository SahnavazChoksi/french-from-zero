// All course content. In text, [[mot]] becomes a tap-to-hear French word.
const STAGES = ['Hear and read', 'Build words', 'Build sentences', 'Talk about life'];
// Lesson: id, stage, title, goal, body blocks: 'text' | {ex:[[fr,en]]} | {t:[[head],[row]...]}, q: [question,[options],answer index,why]
const LESSONS = [
{id:'hello',s:0,t:'Your first French words',g:'Say hello, thank you and goodbye',b:[
 'Start with words you can use today. Tap a word to hear it, then say it out loud. Do not worry about spelling yet.',
 {ex:[['bonjour','hello, good day'],['salut','hi (to friends)'],['bonsoir','good evening'],['merci','thank you'],["s'il vous plaît",'please'],['oui','yes'],['non','no'],['pardon','sorry, excuse me'],['au revoir','goodbye'],['à demain','see you tomorrow']]},
 'French is said flat and even. English pushes one part of the word hard. French gives every part the same time and makes only the **last** part a little longer: bohⁿ-**zhoor**.',
 'The small **ⁿ** in the sound guide means: let the air go out through your nose, and do **not** say an "n".'],
 q:[['Which part of a French word is a little longer?',['The first','The last','The middle'],1,'The last sounded part gets the weight.']]},
{id:'alphabet',s:0,t:'The 26 letters',g:'Spell your name out loud',b:[
 'French has the same 26 letters as English, but the letter **names** are different. You need them to spell your name in the speaking test or on the phone.',
 {abc:1},
 'Watch out for these pairs. **G** is "zhay" and **J** is "zhee", the opposite of what you expect. **E** is "uh", and **I** is "ee".',
 {ex:[['Comment ça s\'écrit ?','How is it spelled?'],['Je m\'appelle Marie.','My name is Marie.']]}],
 q:[['The French letter named "zhee" is…',['G','J','Z'],1,'J = zhee, G = zhay.'],['The French letter named "ee" is…',['E','I','Y'],1,'I = ee. E is "uh".'],['How do you say the letter W?',['double v','double u','v'],0,'French says "doo-bluh vay": double V.']]},
{id:'accents',s:0,t:'Accents change the sound',g:'Know what each mark on a letter does',b:[
 'An accent is not decoration. It tells you how to say the letter, so it helps you.',
 {t:[['Mark','Sound','Example'],['é','ay','[[été]] summer'],['è, ê','eh','[[mère]] mother, [[fête]] party'],['à, â','ah','[[là]] there'],['ô','oh','[[hôtel]] hotel'],['ç','s','[[ça]] that, [[français]] French'],['ë, ï','say both vowels','[[Noël]] Christmas']]},
 'Plain **e** has no accent. In the middle of a word it is a soft "uh" ([[petit]]). At the end of a word it is silent ([[table]]).',
 {ex:[['le café','the coffee'],['la mère','the mother'],['la fête','the party'],['le garçon','the boy'],["l'hôtel",'the hotel'],['très bien','very good']]}],
 q:[['é sounds like…',['ay','eh','uh'],0,'é = ay, like the end of "café".'],['ç sounds like…',['k','s','sh'],1,'The tail makes c soft: s.'],['The last e in "table" is…',['ay','eh','silent'],2,'A plain final e is silent.']]},
{id:'teams',s:0,t:'Vowels that work as a team',g:'Read ou, oi, au, ai, eu at sight',b:[
 'In French, two or three vowels together make **one** sound, and it is nearly always the same sound. Learn these teams and you can read thousands of words.',
 {t:[['Letters','Sound','Example'],['ou','oo','[[vous]] you, [[rouge]] red'],['oi','wah','[[moi]] me, [[trois]] three'],['au, eau','oh','[[eau]] water, [[beau]] beautiful'],['ai, ei','eh','[[lait]] milk, [[neige]] snow'],['eu, œu','eu','[[bleu]] blue, [[sœur]] sister'],['ui','üee','[[nuit]] night']]},
 'Two new sounds for you. **u** (ü): say "ee", hold it, then round your lips as if to whistle. **eu**: say "ay", hold it, then round your lips. Your tongue does not move, only the lips.',
 'Compare [[tu]] (you) with [[tout]] (all). Same start, different lips.',
 {ex:[['vous','you'],['moi','me'],["l'eau",'the water'],['le lait','the milk'],['bleu','blue'],['la nuit','the night'],['beaucoup','a lot'],['deux','two']]}],
 q:[['"oi" sounds like…',['oy','wah','oo'],1,'moi = mwah.'],['"eau" sounds like…',['oh','oo','ay-oh'],0,'Three letters, one sound: oh.'],['To make the French u, you say "ee" and…',['open your mouth','round your lips','close your nose'],1,'Round lips, tongue stays at "ee".']]},
{id:'nose',s:0,t:'The nose sounds',g:'Say an, on, in without the n',b:[
 'When a vowel is followed by **n** or **m**, the two letters often become one nose sound. The n is not said.',
 {t:[['Letters','Sound','Example'],['an, am, en, em','ahⁿ','[[enfant]] child, [[temps]] time'],['on, om','ohⁿ','[[bon]] good, [[nom]] name'],['in, im, ain, ein','ehⁿ','[[vin]] wine, [[pain]] bread'],['un, um','uhⁿ','[[un]] one, [[lundi]] Monday'],['ien','yehⁿ','[[bien]] well']]},
 'Test yourself: hold your nose while saying it. If the sound changes, you are doing it right.',
 'The nose sound stops when another vowel or a second n / m comes next. [[bon]] is a nose sound, but [[bonne]] is "bawn" with a real n.',
 {ex:[['un enfant','a child'],['le pain','the bread'],['bon','good'],['bien','well'],['cent','one hundred'],['le nom','the name'],['maintenant','now'],['la maison','the house']]}],
 q:[['Which word has NO nose sound?',['bon','bonne','bien'],1,'Double n + e: the n is said normally.'],['"pain" (bread) sounds like…',['payn','pehⁿ','pan'],1,'ain = ehⁿ.'],['"en" and "an" sound…',['the same','different'],0,'Both are ahⁿ.']]},
{id:'consonants',s:0,t:'Consonants with rules',g:'Know when c, g and s change',b:[
 'Most consonants are like English. These are the ones that change.',
 {t:[['Letter','Rule','Example'],['c','s before e, i, y. Otherwise k','[[cent]] 100, [[café]] coffee'],['g','zh before e, i, y. Otherwise g','[[rouge]] red, [[gare]] station'],['s','z between two vowels. Otherwise s','[[maison]] house, [[salut]] hi'],['ch','sh','[[chat]] cat'],['gn','ny','[[montagne]] mountain'],['qu','k','[[quatre]] four'],['th','t','[[thé]] tea'],['j','zh','[[jour]] day'],['h','silent','[[homme]] man'],['ill','eey, or y after a vowel','[[fille]] girl, [[travail]] work']]},
 'French **r** is made at the back of the throat, where you gargle or where you clear a "kh". Keep the tip of the tongue down. Start with [[merci]] and [[rouge]]. A soft r is fine.',
 {ex:[['le chat','the cat'],['quatre','four'],['la fille','the girl'],['le travail','the work'],['le thé','the tea'],["l'homme",'the man'],['le fromage','the cheese'],['la gare','the station']]}],
 q:[['c in "merci" sounds like…',['k','s','ch'],1,'c before i = s.'],['s in "maison" sounds like…',['s','z'],1,'Between two vowels it is z.'],['"quatre" starts with…',['kw','k'],1,'qu = k, no w sound.'],['g in "rouge" sounds like…',['g','zh'],1,'g before e = zh.']]},
{id:'silent',s:0,t:'Silent letters and joining',g:'Read any new word by yourself',b:[
 'Most last consonants are silent: [[petit]], [[vous]], [[nez]]. The ones you **do** often say are in the word **CaReFuL**: c, r, f, l. For example [[avec]], [[bonjour]], [[neuf]], [[hôtel]].',
 'A final **e** is silent, but it "wakes up" the consonant before it. [[petit]] ends on "tee". [[petite]] ends on "teet".',
 'Verbs that end in **-er** or **-ez** end on "ay": [[parler]], [[parlez]]. With [[ils]] and [[elles]], the ending **-ent** is silent: [[ils parlent]] sounds like [[il parle]].',
 '**Joining (liaison).** If the next word starts with a vowel or silent h, the silent consonant is said and joins the next word. s and x become **z**.',
 {ex:[['les amis','the friends'],['vous avez','you have'],['un ami','a friend'],['ils ont','they have'],['deux heures','two hours'],['petit','small (man, boy)'],['petite','small (woman, girl)'],['parler','to speak']]},
 'You now know all the reading rules. Go to **Sounds** and type any word to see them at work.'],
 q:[['In "petit", the last t is…',['said','silent'],1,'But in "petite" you say it.'],['Which last letters do you often say?',['c r f l','s t d p','x z n m'],0,'Remember CaReFuL.'],['"les amis" is said…',['lay ah-mee','lay‿zah-mee','les ah-mees'],1,'The s joins and becomes z.'],['The ending -ent in "ils parlent" is…',['ahⁿ','silent'],1,'Silent, only for ils / elles verbs.']]},

{id:'gender',s:1,t:'le or la: every noun is he or she',g:'Guess the gender from the ending',b:[
 'Every noun (thing word) in French is **masculine** or **feminine**. A table is feminine, a book is masculine. It is grammar, not meaning.',
 {t:[['English','Masculine','Feminine','Before a vowel'],['the','le','la',"l'"],['a / an','un','une','un / une']]},
 'You do not need to learn them all one by one. The **ending** tells you most of the time:',
 {t:[['Usually masculine','Usually feminine'],['-age: [[le fromage]]','-tion, -sion: [[la question]]'],['-ment: [[le moment]]','-té: [[la santé]]'],['-eau: [[le bureau]]','-ure: [[la voiture]]'],['-isme: [[le tourisme]]','-ie: [[la boulangerie]]'],['-al, -il: [[le journal]]','-ette, -elle: [[la cigarette]]'],['most consonants: [[le sac]]','-ance, -ence: [[la différence]]']]},
 'There are exceptions ([[la plage]], [[la page]], [[un musée]]), so always learn a new noun **with** its un or une.',
 {ex:[['un livre','a book'],['une table','a table'],['le bureau','the office, the desk'],['la voiture','the car'],["l'école",'the school'],['une question','a question']]}],
 q:[['A word ending in -tion is usually…',['masculine','feminine'],1,'la question, la station, la situation.'],['A word ending in -age is usually…',['masculine','feminine'],0,'le fromage, le voyage.'],['"the" before école is…',['la','le',"l'"],2,"Before a vowel, le and la both become l'."]]},
{id:'plural',s:1,t:'More than one',g:'Make any noun plural',b:[
 'Write **-s** at the end, as in English. But the s is **silent**. You hear the plural in the small word before: le / la become [[les]], un / une become [[des]].',
 {t:[['One','Many'],['[[le livre]]','[[les livres]]'],['[[une pomme]]','[[des pommes]]'],["[[l'ami]]",'[[les amis]] (you hear z)']]},
 'Special endings: **-eau** and **-eu** take **-x** ([[un bureau]], [[des bureaux]]). **-al** becomes **-aux** ([[un journal]], [[des journaux]]). Words in -s, -x, -z do not change ([[un bus]], [[des bus]]).',
 {ex:[['les livres','the books'],['des pommes','(some) apples'],['les enfants','the children'],['des journaux','newspapers'],['les bureaux','the offices'],['deux billets','two tickets']]}],
 q:[['How do you HEAR that "les livres" is plural?',['the s of livres','the word les'],1,'The final s is silent, so listen for les / des.'],['Plural of "un journal"?',['des journals','des journaux'],1,'-al becomes -aux.'],['Plural of "une pomme"?',['les pomme','des pommes','un pommes'],1,'un / une becomes des, and you add s.']]},
{id:'adjectives',s:1,t:'Describe things',g:'Match the describing word to the noun',b:[
 'A describing word (adjective) **matches** its noun. Add **-e** for feminine and **-s** for plural.',
 {t:[['','One','Many'],['Masculine','[[petit]]','[[petits]]'],['Feminine','[[petite]]','[[petites]]']]},
 'Some change a little more: [[blanc]] / [[blanche]] (white), [[bon]] / [[bonne]] (good), [[heureux]] / [[heureuse]] (happy), [[nouveau]] / [[nouvelle]] (new), [[beau]] / [[belle]] (beautiful).',
 'Most go **after** the noun: [[une voiture rouge]], "a car red". A few common ones go **before**. Remember **BAGS**: Beauty (beau), Age (jeune, vieux, nouveau), Goodness (bon, mauvais), Size (petit, grand).',
 {ex:[['un petit chat','a small cat'],['une petite maison','a small house'],['une voiture rouge','a red car'],['un bon café','a good coffee'],['une bonne question','a good question'],['un film intéressant','an interesting movie']]}],
 q:[['"a red car" is…',['une rouge voiture','une voiture rouge','un voiture rouge'],1,'Colours go after the noun.'],['"a good question" is…',['une bonne question','une question bon','un bon question'],0,'bon is in BAGS so it goes before, and question is feminine.']]},
{id:'numbers',s:1,t:'Numbers',g:'Count from 0 to 1000',b:[
 'Learn 0 to 16, then the rest is built like blocks.',
 {ex:[['zéro','0'],['un','1'],['deux','2'],['trois','3'],['quatre','4'],['cinq','5'],['six','6'],['sept','7'],['huit','8'],['neuf','9'],['dix','10'],['onze','11'],['douze','12'],['treize','13'],['quatorze','14'],['quinze','15'],['seize','16'],['dix-sept','17 (10 + 7)'],['vingt','20'],['trente','30'],['quarante','40'],['cinquante','50'],['soixante','60'],['cent','100'],['mille','1000']]},
 'Build: ten + number. [[vingt-deux]] = 22, [[trente-cinq]] = 35. With 1, add **et**: [[vingt et un]] = 21.',
 'After 69 you do a little maths. 70 = 60 + 10 [[soixante-dix]]. 75 = 60 + 15 [[soixante-quinze]]. 80 = 4 × 20 [[quatre-vingts]]. 90 = 4 × 20 + 10 [[quatre-vingt-dix]]. 99 = [[quatre-vingt-dix-neuf]].'],
 q:[['75 is…',['septante-cinq','soixante-quinze','soixante-cinq'],1,'60 + 15.'],['quatre-vingt-douze is…',['82','92','72'],1,'80 + 12 = 92.'],['21 is…',['vingt-un','vingt et un'],1,'Only the 1 takes "et".']]},
{id:'wordbuild',s:1,t:'Turn English words into French',g:'Get many words with a few endings',b:[
 'English took a huge number of words from French. Change the ending and you often have the French word.',
 {t:[['English ending','French ending','Example'],['-tion','-tion (feminine)','information, [[information]]'],['-ty','-té (feminine)','university, [[université]]'],['-ic, -ical','-ique','public, [[publique]] / practical, [[pratique]]'],['-ly','-ment','rapidly, [[rapidement]]'],['-ous','-eux / -euse','serious, [[sérieux]]'],['-ist','-iste','tourist, [[touriste]]'],['-or, -er','-eur','doctor, [[docteur]]'],['-ary','-aire','necessary, [[nécessaire]]'],['-ble','-ble','possible, [[possible]]'],['-ant, -ent','-ant, -ent','important, [[important]]']]},
 'You can also build from a French word you know. Verb to person: [[travailler]] to work, [[un travailleur]] a worker. Add **re-** for "again": [[lire]] read, [[relire]] read again. Add **im- / in-** for "not": [[possible]], [[impossible]].',
 'Careful with false friends. [[actuellement]] = now, not "actually". [[une librairie]] = a bookstore. [[attendre]] = to wait. [[rester]] = to stay. [[assister à]] = to attend.',
 {ex:[["l'université",'the university'],['rapidement','quickly'],['une information','a piece of information'],['nécessaire','necessary'],['impossible','impossible'],['sérieux','serious'],['actuellement','currently'],['attendre','to wait']]}],
 q:[['"quality" in French is probably…',['qualité','qualition','qualique'],0,'-ty becomes -té.'],['"attendre" means…',['to attend','to wait'],1,'A false friend. To attend = assister à.'],['"normally" is…',['normalement','normalité','normalique'],0,'-ly becomes -ment.']]},
{id:'time',s:1,t:'Days, months and the clock',g:'Say when something happens',b:[
 'Days and months take no capital letter in French.',
 {ex:[['lundi','Monday'],['mardi','Tuesday'],['mercredi','Wednesday'],['jeudi','Thursday'],['vendredi','Friday'],['samedi','Saturday'],['dimanche','Sunday'],['hier','yesterday'],["aujourd'hui",'today'],['demain','tomorrow']]},
 'Months: [[janvier]], [[février]], [[mars]], [[avril]], [[mai]], [[juin]], [[juillet]], [[août]], [[septembre]], [[octobre]], [[novembre]], [[décembre]].',
 '**The time** always starts with [[il est]] and uses [[heure]] (hour). [[Il est huit heures.]] 8:00. [[Il est huit heures et demie.]] 8:30. [[Il est huit heures et quart.]] 8:15. [[Il est neuf heures moins le quart.]] 8:45. Noon is [[midi]], midnight is [[minuit]].',
 'Quebec and test recordings often use the 24-hour clock: [[quinze heures trente]] = 3:30 p.m.',
 {ex:[['Quelle heure est-il ?','What time is it?'],['Il est trois heures.','It is three o\'clock.'],['à midi','at noon'],['le lundi','on Mondays'],['en janvier','in January']]}],
 q:[['"quinze heures" is…',['5 p.m.','3 p.m.','3 a.m.'],1,'15:00 = 3 p.m.'],['"et demie" means…',['quarter past','half past','quarter to'],1,'demi = half.']]},

{id:'etre',s:2,t:'I am, you are: être',g:'Make your first real sentences',b:[
 'A French sentence uses the same order as English: **who + verb + the rest**. First, the "who" words:',
 {t:[['French','English','Use'],['[[je]]',"I","j' before a vowel"],['[[tu]]','you','one friend, family, child'],['[[il]], [[elle]]','he / it, she / it',''],['[[on]]','we (daily speech)','verb like il'],['[[nous]]','we',''],['[[vous]]','you','polite, or many people'],['[[ils]], [[elles]]','they','elles = only women / feminine']]},
 'In the test and with people you do not know, use [[vous]].',
 'Now the most important verb, **être** (to be):',
 {conj:['être','present']},
 {ex:[['Je suis étudiant.','I am a student.'],['Tu es prêt ?','Are you ready?'],['Elle est canadienne.','She is Canadian.'],['Nous sommes à Toronto.','We are in Toronto.'],['Vous êtes en retard.','You are late.'],['Ils sont fatigués.','They are tired.'],["C'est bon.",'It is good.']]},
 'Jobs take no "a" in French: [[Je suis étudiant]], word for word "I am student".'],
 q:[['nous ___ prêts',['sont','sommes','êtes'],1,'nous sommes.'],['To a person at the bank you say…',['tu','vous'],1,'vous is polite.'],['"She is tired" is…',['Elle est fatigué.','Elle est fatiguée.'],1,'elle needs the extra -e.']]},
{id:'avoir',s:2,t:'I have: avoir',g:'Say what you have, your age, how you feel',b:[
 '**avoir** (to have) is the second key verb. You also need it later to talk about the past.',
 {conj:['avoir','present']},
 'French uses **have** in places where English uses **be**: age, hunger, thirst, cold, need.',
 {ex:[["J'ai une question.",'I have a question.'],["J'ai vingt-quatre ans.",'I am 24 years old.'],["J'ai faim.",'I am hungry.'],['Il a soif.','He is thirsty.'],['Nous avons froid.','We are cold.'],["J'ai besoin d'aide.",'I need help.'],['Ils ont raison.','They are right.']]},
 '**il y a** = there is, there are. It never changes: [[Il y a un problème.]] [[Il y a deux chats.]]',
 'Listen for the difference: [[ils ont]] (they have, with **z**) and [[ils sont]] (they are, with **s**).'],
 q:[['"I am 24" is…',['Je suis vingt-quatre.',"J'ai vingt-quatre ans."],1,'In French you HAVE years.'],['"There are two cats" is…',['Il y a deux chats.','Ils sont deux chats.'],0,'il y a = there is / there are.'],['vous ___ faim ?',['êtes','avez','avons'],1,'Hunger uses avoir.']]},
{id:'er',s:2,t:'The -er pattern: thousands of verbs',g:'Use any regular verb without memorizing it',b:[
 'About nine out of ten French verbs end in **-er** and follow **one** pattern. Learn it once.',
 'Step 1: remove -er. [[parler]] → parl. Step 2: add the ending for the person.',
 {conj:['parler','present']},
 'Good news for speaking: je, tu, il and ils forms all **sound the same**: "parl". Only nous (-ohⁿ) and vous (-ay) sound different.',
 'Now try the same endings with [[habiter]] live, [[travailler]] work, [[aimer]] like, [[regarder]] watch, [[écouter]] listen, [[chercher]] look for, [[étudier]] study.',
 {ex:[['Je parle anglais.','I speak English.'],["J'habite au Canada.",'I live in Canada.'],['Tu travailles beaucoup.','You work a lot.'],['Il aime le café.','He likes coffee.'],['Nous étudions le français.','We study French.'],['Vous cherchez un emploi ?','Are you looking for a job?'],['Elles regardent un film.','They are watching a movie.']]},
 'French has one present tense. [[je parle]] = I speak **and** I am speaking. Never say "je suis parler".'],
 q:[['nous (travailler) →',['travaillez','travaillons','travaillent'],1,'nous takes -ons.'],['"I am speaking" is…',['Je suis parler.','Je parle.'],1,'One present tense for both.'],['ils (aimer) →',['aiment','aime','aimons'],0,'ils takes -ent, which is silent.']]},
{id:'negation',s:2,t:'Say no: ne … pas',g:'Make any sentence negative',b:[
 'Put the verb in a sandwich: **ne** + verb + **pas**. Before a vowel, ne becomes **n\'**.',
 {ex:[['Je ne parle pas français.','I do not speak French.'],["Je n'aime pas le café.",'I do not like coffee.'],["Ce n'est pas grave.",'It is not serious. No problem.'],["Je n'ai pas de voiture.",'I do not have a car.'],['Je ne comprends pas.','I do not understand.']]},
 'After pas, **un, une, du, de la, des** become **de**: [[J\'ai une voiture.]] → [[Je n\'ai pas de voiture.]] But le, la, les stay.',
 'Change pas to change the meaning:',
 {ex:[['Je ne travaille plus ici.','I do not work here anymore.'],['Il ne mange jamais de viande.','He never eats meat.'],['Nous ne voyons rien.','We see nothing.'],["Je ne connais personne.",'I do not know anyone.']]},
 'In fast daily speech people drop the ne: [[Je sais pas]]. Understand it, but write the full form in the test.'],
 q:[['Negative of "Il mange."',['Il pas mange.','Il ne mange pas.','Il ne pas mange.'],1,'ne + verb + pas.'],['"never" is…',['ne … plus','ne … jamais','ne … rien'],1,'jamais = never.'],["Je n'ai pas ___ chat.",['un','de','le'],1,'un becomes de after pas.']]},
{id:'questions',s:2,t:'Ask questions',g:'Ask anything in three ways',b:[
 'The easiest safe way: put **est-ce que** ("ehs kuh") in front of a normal sentence. Nothing else changes.',
 {t:[['Way','Example','When'],['Voice goes up','[[Vous parlez anglais ?]]','talking'],['est-ce que','[[Est-ce que vous parlez anglais ?]]','always fine'],['Swap verb and person','[[Parlez-vous anglais ?]]','formal, writing']]},
 'Question words go at the start:',
 {ex:[['qui','who'],['quoi','what (alone)'],['où','where'],['quand','when'],['pourquoi','why'],['comment','how'],['combien','how much, how many'],['quel','which, what']]},
 {ex:[["Qu'est-ce que c'est ?",'What is it?'],['Où est-ce que tu habites ?','Where do you live?'],["C'est combien ?",'How much is it?'],['Pourquoi est-ce que tu apprends le français ?','Why are you learning French?'],['Pouvez-vous répéter ?','Can you repeat?']]},
 'Answer [[pourquoi]] with [[parce que]] (because).'],
 q:[['Where does "est-ce que" go?',['at the end','before the normal sentence','after the verb'],1,'est-ce que + normal sentence.'],['"où" means…',['or','where','when'],1,'With the accent: where. "ou" without it = or.'],['Answer to "pourquoi ?" starts with…',['parce que','comment','est-ce que'],0,'parce que = because.']]},
{id:'aller',s:2,t:'Go and do: aller, faire + places',g:'Say where you go and what you do',b:[
 {conj:['aller','present']},{conj:['faire','present']},
 '**To / at** is **à**, and **from / of** is **de**. They join with le and les:',
 {t:[['','+ le','+ la',"+ l'",'+ les'],['à','[[au]]','à la',"à l'",'[[aux]]'],['de','[[du]]','de la',"de l'",'[[des]]']]},
 'For countries and cities: city = **à** ([[à Montréal]]), masculine country = **au** ([[au Canada]]), feminine country = **en** ([[en France]], [[en Inde]]).',
 {ex:[['Je vais au travail.','I am going to work.'],["Elle va à l'école.",'She goes to school.'],['Nous allons aux États-Unis.','We are going to the United States.'],['Je viens de la banque.','I am coming from the bank.'],['Je fais les courses.','I do the shopping.'],['Il fait froid.','It is cold (weather).'],['Ça va ?','How are you? Is it OK?']]}],
 q:[['Je vais ___ magasin (le magasin).',['à le','au','à la'],1,'à + le = au.'],['J\'habite ___ Canada.',['en','à','au'],2,'Canada is masculine: au Canada.'],['"It is cold" (weather)…',['Il est froid.','Il fait froid.'],1,'Weather uses faire.']]},
{id:'irre',s:2,t:'-ir, -re and the big three',g:'Say want, can, must',b:[
 'Two smaller patterns. **-ir**: finir. Notice the **-iss-** in the plural.',
 {conj:['finir','present']},'**-re**: attendre. The il form has no ending.',{conj:['attendre','present']},
 'Now the big three. Put **any basic verb** after them and you have a new sentence. This is the fastest way to say a lot.',
 {t:[['','vouloir (want)','pouvoir (can)','devoir (must)'],['je','veux','peux','dois'],['tu','veux','peux','dois'],['il / elle / on','veut','peut','doit'],['nous','voulons','pouvons','devons'],['vous','voulez','pouvez','devez'],['ils / elles','veulent','peuvent','doivent']]},
 {ex:[['Je veux apprendre le français.','I want to learn French.'],['Tu peux venir ?','Can you come?'],['Nous devons partir.','We have to leave.'],['Je voudrais un café.','I would like a coffee.'],['Il faut travailler.','It is necessary to work.'],['Vous finissez à quelle heure ?','What time do you finish?'],["J'attends le bus.",'I am waiting for the bus.']]}],
 q:[['After je veux, the next verb is…',['the basic form (parler)','je parle','parlé'],0,'Two verbs together: the second stays basic.'],['nous (finir) →',['finons','finissons','finitons'],1,'The plural takes -iss-.'],['The polite "I would like" is…',['je veux','je voudrais'],1,'Use je voudrais when you order or ask.']]},
{id:'some',s:2,t:'Some, any and how much',g:'Talk about food and quantity',b:[
 'English can say "I eat bread". French must say **some**: [[Je mange du pain]].',
 {t:[['Word type','Use','Example'],['masculine','du','[[du café]]'],['feminine','de la','[[de la soupe]]'],['before a vowel',"de l'","[[de l'eau]]"],['plural','des','[[des légumes]]']]},
 'After a quantity, use only **de**: [[beaucoup de travail]] a lot of work, [[un peu de sucre]] a little sugar, [[un kilo de pommes]] a kilo of apples, [[trop de bruit]] too much noise.',
 'After like / love / hate use **le, la, les**, because you mean the whole thing: [[J\'aime le café]].',
 {ex:[["Je bois de l'eau.",'I drink water.'],['Il mange de la viande.','He eats meat.'],['Vous avez du lait ?','Do you have milk?'],["J'ai beaucoup de travail.",'I have a lot of work.'],['un peu de pain','a little bread'],["J'aime le chocolat.",'I like chocolate.']]}],
 q:[['Je bois ___ eau.',['du','de la',"de l'"],2,'eau starts with a vowel.'],['beaucoup ___ amis',['des',"d'",'les'],1,"Quantity + de, and d' before a vowel."],["J'aime ___ musique.",['de la','la'],1,'With aimer use le / la / les.']]},
{id:'mine',s:2,t:'My, your, this',g:'Say who owns what',b:[
 'The word matches the **thing**, not the person. "sa voiture" can be his car or her car.',
 {t:[['','Masculine','Feminine','Many'],['my','mon','ma','mes'],['your (tu)','ton','ta','tes'],['his / her','son','sa','ses'],['our','notre','notre','nos'],['your (vous)','votre','votre','vos'],['their','leur','leur','leurs']]},
 'Before a vowel, use mon / ton / son even for feminine words: [[mon amie]].',
 '**This / that**: [[ce livre]] (masc.), [[cet homme]] (masc. + vowel), [[cette ville]] (fem.), [[ces enfants]] (many).',
 'There is no **\'s** in French. "Paul\'s car" is "the car of Paul": [[la voiture de Paul]].',
 {ex:[['ma famille','my family'],['mon frère','my brother'],['mes parents','my parents'],['votre nom','your name'],['leur maison','their house'],['cette semaine','this week'],['ce soir','this evening']]}],
 q:[['"my school" (une école) is…',['ma école','mon école'],1,'Before a vowel use mon.'],['"her brother" is…',['sa frère','son frère'],1,'frère is masculine.'],['"Marie\'s book" is…',["Marie's livre",'le livre de Marie'],1,'the book of Marie.']]},

{id:'near',s:3,t:'The easy future: going to',g:'Talk about your plans',b:[
 'You already know how: **aller** + basic verb. Same as English "going to".',
 {conj:['parler','near']},
 'For "not", the sandwich goes around **aller**: [[Je ne vais pas travailler.]]',
 '**venir de** + basic verb = just did something: [[Je viens de manger.]] I just ate.',
 {ex:[['Je vais passer le test en juin.','I am going to take the test in June.'],['Nous allons déménager.','We are going to move (house).'],['Il va arriver demain.','He is going to arrive tomorrow.'],["Qu'est-ce que tu vas faire ?",'What are you going to do?'],['Je viens de finir.','I just finished.']]}],
 q:[['"We are going to eat" is…',['Nous allons manger.','Nous allons mangeons.','Nous mangeons aller.'],0,'aller + basic verb.'],['"Je viens de manger" means…',['I come to eat','I just ate'],1,'venir de = just did.']]},
{id:'past',s:3,t:'The past with avoir',g:'Say what you did',b:[
 'The everyday past has two pieces: **avoir** now + the **past form**.',
 {t:[['Ending','Past form','Example'],['-er','-é','parler → [[parlé]]'],['-ir','-i','finir → [[fini]]'],['-re','-u','attendre → [[attendu]]']]},
 {conj:['parler','past']},
 'Common special ones: [[fait]] (faire), [[eu]] (avoir, said "ü"), [[été]] (être), [[pris]] (prendre), [[vu]] (voir), [[lu]] (lire), [[écrit]] (écrire), [[bu]] (boire), [[pu]] (pouvoir), [[voulu]] (vouloir), [[dû]] (devoir), [[mis]] (mettre), [[dit]] (dire).',
 'Not: the sandwich goes around avoir. [[Je n\'ai pas mangé.]]',
 {ex:[["J'ai travaillé hier.",'I worked yesterday.'],['Tu as fini ?','Did you finish?'],['Elle a pris le bus.','She took the bus.'],["Je n'ai pas compris.",'I did not understand.'],['Nous avons vu un film.','We saw a movie.'],['Vous avez déjà mangé ?','Have you already eaten?']]}],
 q:[['Past form of "travailler"?',['travaillé','travailli','travaillu'],0,'-er becomes -é.'],['"I did not eat" is…',["Je n'ai pas mangé.","J'ai ne mangé pas."],0,'ne / pas around the helper.'],['Past form of "prendre"?',['prendu','pris'],1,'A special one: pris.']]},
{id:'pastetre',s:3,t:'The past with être',g:'Say where you went',b:[
 'A small group of verbs uses **être** as helper. They are mostly about **moving or changing state**: aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, retourner, naître (born), mourir (die), devenir (become).',
 'With être the past form **matches the person**, like an adjective: +e for a woman, +s for many.',
 {conj:['aller','past']},
 'Verbs with **se** (doing it to yourself) also use être: [[Je me suis levé.]] I got up. [[Elle s\'est couchée.]] She went to bed.',
 {ex:[['Je suis allé au travail.','I went to work. (a man speaks)'],['Je suis allée au travail.','I went to work. (a woman speaks)'],['Ils sont arrivés hier.','They arrived yesterday.'],['Elle est née en Inde.','She was born in India.'],['Nous sommes restés à la maison.','We stayed at home.'],['Je suis venu au Canada.','I came to Canada. (a man speaks)']]}],
 q:[['"She left" is…',['Elle a parti.','Elle est partie.','Elle est parti.'],1,'être, and +e for elle.'],['Which verb uses être?',['manger','arriver','travailler'],1,'Arriving is moving.']]},
{id:'imparfait',s:3,t:'The past: used to, was doing',g:'Describe how things were',b:[
 'The second past, **imparfait**, is for the background: habits, descriptions, what was going on.',
 'Take the nous form now, remove -ons, add **-ais, -ais, -ait, -ions, -iez, -aient**. Only être is different: [[j\'étais]].',
 {conj:['habiter','was']},
 'Use both pasts together. **Background** = imparfait, **event** = passé composé: [[Je dormais quand tu as appelé.]] I was sleeping when you called.',
 {ex:[["J'habitais à Montréal.",'I used to live in Montréal.'],["Quand j'étais petit, je jouais dehors.",'When I was little, I used to play outside.'],['Il faisait froid.','It was cold.'],['Nous avions une grande maison.','We had a big house.'],["C'était bien.",'It was good.']]}],
 q:[['A habit in the past uses…',['passé composé','imparfait'],1,'Habits and background: imparfait.'],['To describe the weather in a story ("It was cold…") you say…',['Il fait froid.','Il faisait froid.'],1,'A description: imparfait.']]},
{id:'will',s:3,t:'Will and would',g:'Talk about the future and be polite',b:[
 '**Will**: whole verb + **-ai -as -a -ons -ez -ont** (they look like avoir). For -re verbs drop the last e.',
 {conj:['parler','will']},
 '**Would**: same stem + imparfait endings: [[je parlerais]], [[je voudrais]], [[je pourrais]].',
 'Special stems work for both: être **ser-**, avoir **aur-**, aller **ir-**, faire **fer-**, pouvoir **pourr-**, vouloir **voudr-**, devoir **devr-**, venir **viendr-**, voir **verr-**.',
 '**If** sentences, very useful in the test: [[Si j\'ai le temps, je viendrai.]] If I have time, I will come. [[Si j\'avais le temps, je viendrais.]] If I had time, I would come.',
 {ex:[["Je travaillerai demain.",'I will work tomorrow.'],['Ce sera facile.','It will be easy.'],['Je voudrais un renseignement.','I would like some information.'],["Pourriez-vous m'aider ?",'Could you help me?'],['Vous devriez essayer.','You should try.']]}],
 q:[['"I will go" is…',["j'allerai","j'irai"],1,'aller has the stem ir-.'],['Most polite request:',['Pouvez-vous…','Pourriez-vous…','Tu peux…'],1,'The "would" form is the most polite.']]},
{id:'pronouns',s:3,t:'It, him, them: small words before the verb',g:'Stop repeating the noun',b:[
 'In French these small words go **before** the verb: "I it see".',
 {t:[['Word','Means','Example'],['le, la, les','him/it, her/it, them','[[Je le vois.]] I see it.'],['lui, leur','to him / her, to them','[[Je lui parle.]] I speak to him.'],['me, te, nous, vous','me, you, us, you','[[Il me comprend.]] He understands me.'],['y','there (à + place)',"[[J'y vais.]] I am going there."],['en','of it, some (de + thing)',"[[J'en veux.]] I want some."]]},
 'In the past they go before the helper: [[Je l\'ai vu.]] With two verbs they go before the second: [[Je vais le faire.]]',
 {ex:[['Je le connais.','I know him.'],['Tu la vois ?','Do you see her?'],["Je t'aime.",'I love you.'],["Je l'ai déjà fait.",'I already did it.'],['Il nous attend.','He is waiting for us.'],["Il y en a trois.",'There are three of them.']]}],
 q:[['"I see them" is…',['Je vois les.','Je les vois.'],1,'Before the verb.'],['"I am going there" is…',["J'y vais.",'Je vais y.'],0,'y goes before the verb.']]},
{id:'link',s:3,t:'Join ideas into long sentences',g:'Sound natural and get higher marks',b:[
 'Long sentences are only short ones with a link word. [[qui]] = who / that, before a verb. [[que]] = that, before a person: [[le film que je regarde]], [[l\'homme qui parle]]. [[où]] = where / when.',
 {ex:[['et','and'],['mais','but'],['ou','or'],['donc','so'],['parce que','because'],['quand','when'],['si','if'],['pendant que','while'],['cependant','however'],["d'abord",'first'],['ensuite','then'],['enfin','finally'],['par exemple','for example'],["en plus",'also, in addition']]},
 'Compare with [[plus … que]] (more than), [[moins … que]] (less than), [[aussi … que]] (as … as): [[Le train est plus rapide que le bus.]] Good to better is [[bon, meilleur]].',
 {ex:[["J'apprends le français parce que je veux rester au Canada.",'I am learning French because I want to stay in Canada.'],["C'est la ville où j'habite.",'It is the city where I live.'],["Je travaille le jour et j'étudie le soir.",'I work in the day and I study in the evening.'],['Le train est plus rapide que le bus.','The train is faster than the bus.']]}],
 q:[["l'homme ___ parle",['que','qui','où'],1,'A verb follows, so qui.'],['"however" is…',['donc','cependant','ensuite'],1,'cependant = however.']]},
{id:'opinion',s:3,t:'Give your opinion',g:'Start speaking and writing for the test',b:[
 'Both tests ask you to defend an opinion. A simple frame works every time: **opinion, reason, example, other side, end**.',
 {ex:[['À mon avis, …','In my opinion, …'],['Je pense que …','I think that …'],["Je suis d'accord.",'I agree.'],["Je ne suis pas d'accord.",'I disagree.'],["D'un côté, … de l'autre côté, …",'On one side … on the other side …'],['Pour conclure, …','To conclude, …']]},
 'After **il faut que** (it is necessary that), **je veux que**, **pour que**, the verb takes the **subjunctive**. Take the ils form now, remove -ent, add -e -es -e -ions -iez -ent: [[Il faut que je parte.]] I must leave. Four to know: [[que je sois]] (être), [[que j\'aie]] (avoir), [[que j\'aille]] (aller), [[que je fasse]] (faire).',
 'A full example. Read it, listen, then change the topic:',
 {ex:[['À mon avis, travailler à la maison est une bonne idée.','In my opinion, working from home is a good idea.'],["D'abord, on gagne du temps parce qu'on ne prend pas le bus.",'First, you save time because you do not take the bus.'],['Par exemple, je peux étudier le matin.','For example, I can study in the morning.'],["Cependant, il est difficile de voir ses collègues.",'However, it is hard to see your colleagues.'],['Pour conclure, je préfère travailler deux jours à la maison.','To conclude, I prefer to work two days at home.']]}],
 q:[['Il faut que je ___ (être)',['suis','sois','serai'],1,'Subjunctive after il faut que.'],['A good order for an opinion:',['example, end, opinion','opinion, reason, example, other side, end'],1,'State it first, then support it.']]}
];
const ABC = {A:'ah',B:'bay',C:'say',D:'day',E:'uh',F:'ehf',G:'zhay',H:'ahsh',I:'ee',J:'zhee',K:'kah',L:'ehl',M:'ehm',N:'ehn',O:'oh',P:'pay',Q:'kü',R:'ehr',S:'ehs',T:'tay',U:'ü',V:'vay',W:'doo-bluh-vay',X:'eeks',Y:'ee-grehk',Z:'zehd'};
// Sound chart: symbol, mouth shape, how to make it, spelled as, sample words
const SOUNDS = [
['ah','Open wide, like "father"','a, à, â',['chat','là']],['ay','Smile, short "ay", do not slide to "ee"','é, -er, -ez',['été','parler']],['eh','Like "bed"','è, ê, ai, ei',['mère','lait']],['ee','Big smile, like "see"','i, y, î',['midi','ami']],['oh','Round lips, short, do not slide','o, ô, au, eau',['eau','hôtel']],['aw','Rounder and more open, close to "or"','o before a sounded consonant',['porte','homme']],['oo','Tight round lips, like "food"','ou',['vous','rouge']],['ü','Say "ee", keep the tongue, round the lips','u, û',['tu','rue']],['eu','Say "ay", keep the tongue, round the lips','eu, œu',['deux','sœur']],['uh','Soft and quick, like "a" in "about"','plain e',['le','petit']],['wah','"w" + "ah"','oi',['moi','trois']],['ahⁿ','Open mouth, air in the nose, no n','an, am, en, em',['enfant','temps']],['ohⁿ','Round lips, air in the nose, no n','on, om',['bon','maison']],['ehⁿ','Smile, air in the nose, no n','in, im, ain, ein',['pain','vin']]];
// Words: French|English, gender read from the article
const WORDS = {
'People':'un homme|a man;une femme|a woman;un enfant|a child;un garçon|a boy;une fille|a girl, daughter;un fils|a son;un père|a father;une mère|a mother;un frère|a brother;une sœur|a sister;un ami|a friend (man);une amie|a friend (woman);un voisin|a neighbour;un collègue|a colleague;une famille|a family;les gens|people',
'Home':'une maison|a house;un appartement|an apartment;une chambre|a bedroom;une cuisine|a kitchen;une salle de bains|a bathroom;une porte|a door;une fenêtre|a window;un lit|a bed;une table|a table;une chaise|a chair;un loyer|a rent;une clé|a key;un ascenseur|an elevator;un étage|a floor, storey',
'Food and drink':"le pain|bread;le fromage|cheese;le lait|milk;l'eau|water;le café|coffee;le thé|tea;la viande|meat;le poulet|chicken;le poisson|fish;un œuf|an egg;le riz|rice;un légume|a vegetable;un fruit|a fruit;une pomme|an apple;le sucre|sugar;le sel|salt;le petit déjeuner|breakfast;le dîner|dinner (lunch in Quebec);le souper|supper (Quebec)",
'City and transport':'une rue|a street;une ville|a city;un magasin|a store;une épicerie|a grocery store;une banque|a bank;une gare|a train station;un arrêt|a stop;un bus|a bus;le métro|the subway;une voiture|a car;un train|a train;un avion|a plane;un billet|a ticket;à gauche|to the left;à droite|to the right;tout droit|straight ahead',
'Work':"un travail|a job, work;un emploi|a job (Quebec and forms);un bureau|an office;une entreprise|a company;un patron|a boss;un client|a customer;une réunion|a meeting;un horaire|a schedule;un salaire|a salary;une entrevue|an interview (Quebec);un ordinateur|a computer;un logiciel|a software program;une équipe|a team;une pause|a break",
'Study':"un cours|a class;une école|a school;l'université|university;un professeur|a teacher;un étudiant|a student;un livre|a book;un cahier|a notebook;un stylo|a pen;un examen|an exam;une note|a grade, a note;un devoir|a homework;une réponse|an answer;une question|a question;un mot|a word;une phrase|a sentence",
'Health':"la tête|the head;le ventre|the stomach;le dos|the back;la main|the hand;le pied|the foot;un œil|an eye;les yeux|eyes;un médecin|a doctor;une pharmacie|a pharmacy;un médicament|a medicine;un rendez-vous|an appointment;malade|sick;la santé|health;j'ai mal|it hurts",
'Weather and nature':'le soleil|the sun;la pluie|the rain;la neige|the snow;le vent|the wind;il fait beau|the weather is nice;il pleut|it is raining;il neige|it is snowing;un arbre|a tree;une fleur|a flower;un lac|a lake;la mer|the sea;le printemps|spring;un été|a summer;un automne|an autumn;un hiver|a winter',
'Papers and services':"un passeport|a passport;un permis|a permit, licence;un formulaire|a form;une demande|an application, request;une carte|a card;une adresse|an address;un nom|a last name;un prénom|a first name;la date de naissance|date of birth;une signature|a signature;gratuit|free of charge;l'argent|money;une facture|a bill;un compte|an account",
'Describing':'grand|big, tall;petit|small;bon|good;mauvais|bad;nouveau|new;vieux|old;jeune|young;beau|beautiful;facile|easy;difficile|difficult;cher|expensive;rapide|fast;lent|slow;chaud|hot;froid|cold;content|happy;triste|sad;important|important;blanc|white;noir|black;rouge|red;bleu|blue;vert|green;jaune|yellow',
'Small useful words':'avec|with;sans|without;pour|for;dans|in;sur|on;sous|under;devant|in front of;derrière|behind;entre|between;avant|before;après|after;toujours|always;souvent|often;parfois|sometimes;jamais|never;beaucoup|a lot;un peu|a little;trop|too much;très|very;aussi|also;encore|again, still;ici|here;là-bas|over there;peut-être|maybe',
'Useful verbs':'être|to be;avoir|to have;aller|to go;faire|to do, make;dire|to say;voir|to see;savoir|to know (a fact);connaître|to know (a person);prendre|to take;mettre|to put;donner|to give;trouver|to find;demander|to ask;répondre|to answer;aider|to help;commencer|to begin;payer|to pay;ouvrir|to open;fermer|to close;dormir|to sleep;appeler|to call;oublier|to forget;essayer|to try;passer un examen|to take an exam;réussir|to succeed, pass'
};
const BUILD = [ // English ending -> French
['-tion','-tion',[['station','la station'],['situation','la situation'],['solution','la solution'],['attention','attention']]],['-ty','-té',[['quality','la qualité'],['security','la sécurité'],['society','la société'],['possibility','la possibilité']]],['-ic / -ical','-ique',[['logical','logique'],['electric','électrique'],['music','la musique'],['typical','typique']]],['-ly','-ment',[['normally','normalement'],['directly','directement'],['exactly','exactement'],['generally','généralement']]],['-ous','-eux',[['famous (celebrated)','fameux'],['dangerous','dangereux'],['curious','curieux'],['delicious','délicieux']]],['-ary','-aire',[['salary','le salaire'],['ordinary','ordinaire'],['anniversary','un anniversaire'],['military','militaire']]],['-or / -er','-eur',[['actor','un acteur'],['director','un directeur'],['visitor','un visiteur'],['colour','la couleur']]],['-ate','-er (verb)',[['create','créer'],['participate','participer'],['communicate','communiquer'],['imitate','imiter']]]];
if (typeof module !== 'undefined') module.exports = { LESSONS, WORDS, SOUNDS, BUILD, ABC, STAGES };
