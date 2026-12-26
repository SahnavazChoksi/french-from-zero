// Multiple-choice bank. Question: [question, [options], right index, why, full sentence to hear]
const BANK = {
'Small words': [
["J'habite ___ Toronto.",['à','en','au','dans'],0,'City = à.',"J'habite à Toronto."],
['Elle travaille ___ Canada.',['à','en','au','aux'],2,'Canada is masculine, so à + le = au.','Elle travaille au Canada.'],
['Il est né ___ Inde.',['au','en','à','aux'],1,'Feminine country = en.','Il est né en Inde.'],
['Nous allons ___ États-Unis.',['au','en','aux','à'],2,'Plural country = aux.','Nous allons aux États-Unis.'],
['Je vais ___ banque.',['au','à la','à le','du'],1,'banque is feminine: à la.','Je vais à la banque.'],
['Je viens ___ bureau.',['de la','de le','du','des'],2,'de + le = du.','Je viens du bureau.'],
['Le café est ___ la table.',['sur','sous','sans','chez'],0,'sur = on.','Le café est sur la table.'],
["J'ai rendez-vous ___ le médecin.",['à','chez','dans','en'],1,"chez = at a person's place.","J'ai rendez-vous chez le médecin."],
['Je travaille ici ___ deux ans.',['pour','depuis','pendant que','il y a'],1,'depuis + present tense = still true now.','Je travaille ici depuis deux ans.'],
['Je suis arrivé au Canada ___ trois ans.',['depuis','il y a','dans','pour'],1,'il y a + time = ago.','Je suis arrivé au Canada il y a trois ans.'],
['Le train part ___ dix minutes.',['dans','depuis','il y a','chez'],0,'dans + time = in ten minutes from now.','Le train part dans dix minutes.'],
['Je vais au travail ___ bus.',['à','en','sur','par le'],1,'en bus, en train, en voiture. But à pied (on foot).','Je vais au travail en bus.']],
'Some and quantity': [
['Je mange ___ pain.',['du','de la','des','un de'],0,'pain is masculine: du.','Je mange du pain.'],
["Elle boit ___ eau.",['du','de la',"de l'",'des'],2,"Before a vowel: de l'.","Elle boit de l'eau."],
['Il achète ___ légumes.',['du','de la','le','des'],3,'Plural: des.','Il achète des légumes.'],
["Je n'ai pas ___ voiture.",['une','de','la','des'],1,'After pas, une becomes de.',"Je n'ai pas de voiture."],
["J'ai beaucoup ___ travail.",['du','de','des','le'],1,'Quantity word + de.',"J'ai beaucoup de travail."],
["J'aime ___ musique.",['de la','la','du','une'],1,'aimer uses le, la, les.',"J'aime la musique."],
['Ce ___ est pas du thé.',["n'",'ne','pas','le'],0,"ne + vowel = n'.","Ce n'est pas du thé."],
['Tu veux ___ soupe ?',['du','de la',"de l'",'des'],1,'soupe is feminine: de la.','Tu veux de la soupe ?']],
'My, this, describing': [
['C\'est ___ sœur.',['mon','ma','mes','moi'],1,'sœur is feminine: ma.',"C'est ma sœur."],
["Voici ___ amie Sara.",['ma','mon','mes','me'],1,'Before a vowel use mon, even for a woman.','Voici mon amie Sara.'],
['___ parents habitent en Inde.',['Mon','Ma','Mes','Moi'],2,'Plural: mes.','Mes parents habitent en Inde.'],
['___ homme est mon patron.',['Ce','Cet','Cette','Ces'],1,'Masculine + vowel sound: cet.','Cet homme est mon patron.'],
['___ semaine, je travaille.',['Ce','Cet','Cette','Ces'],2,'semaine is feminine: cette.','Cette semaine, je travaille.'],
['Ma chambre est ___.',['petit','petite','petits','petites'],1,'chambre is feminine: add e.','Ma chambre est petite.'],
['Les enfants sont ___.',['content','contente','contents','être content'],2,'Many: add s.','Les enfants sont contents.'],
["C'est une ___ voiture.",['nouveau','nouvelle','nouveaux','neuve nouveau'],1,'Feminine of nouveau is nouvelle.',"C'est une nouvelle voiture."],
['Which is correct?',['une rouge voiture','une voiture rouge','un voiture rouge','une voiture rouges'],1,'Colour goes after the noun and matches it.','une voiture rouge'],
['Le train est ___ rapide que le bus.',['plus','très','beaucoup','bon'],0,'plus … que = more … than.','Le train est plus rapide que le bus.'],
['Ce café est ___ que le thé.',['plus bon','meilleur','mieux','plus meilleur'],1,'better (describing a thing) = meilleur.','Ce café est meilleur que le thé.']],
'Not and questions': [
['Il ___ pas français.',['ne parle','parle ne','ne pas parle',"n'est parle"],0,'ne + verb + pas.','Il ne parle pas français.'],
["Je ___ viande. (never)",['ne mange jamais de','mange jamais la','ne mange plus rien','ne jamais mange de'],0,'jamais takes the place of pas.','Je ne mange jamais de viande.'],
['"I did not understand."',["Je n'ai pas compris.","Je n'ai compris pas.",'Je ne pas ai compris.','Je ne comprendre pas.'],0,'ne and pas go around the helper verb.',"Je n'ai pas compris."],
['___ est-ce que tu habites ?  À Mississauga.',['Quand','Où','Qui','Combien'],1,'The answer is a place: où.','Où est-ce que tu habites ?'],
['___ est-ce que le cours commence ?  À neuf heures.',['Quand','Où','Pourquoi','Qui'],0,'The answer is a time: quand.','Quand est-ce que le cours commence ?'],
['___ tu apprends le français ?  Parce que je veux rester ici.',['Comment est-ce que','Pourquoi est-ce que','Où est-ce que',"Qui est-ce que"],1,'parce que answers pourquoi.','Pourquoi est-ce que tu apprends le français ?'],
["___ heure est-il ?",['Quel','Quelle','Quels','Quelles'],1,'heure is feminine: quelle.','Quelle heure est-il ?'],
['___ que vous faites dans la vie ?',["Qu'est-ce",'Est-ce','Quoi','Quel est'],0,'What = qu\'est-ce que.',"Qu'est-ce que vous faites dans la vie ?"],
['"There is no problem."',["Il n'y a pas de problème.","Il y a pas un problème.",'Il ne pas a de problème.',"Ce n'a pas problème."],0,"il y a → il n'y a pas de.","Il n'y a pas de problème."]],
'Past and future': [
["Hier, j'___ au restaurant.",['ai mangé','mange','ai manger','vais manger'],0,'Yesterday, finished: avoir + past form.',"Hier, j'ai mangé au restaurant."],
['Elle ___ à huit heures.',['a arrivé','est arrivée','est arrivé','as arrivée'],1,'arriver uses être, and elle adds e.','Elle est arrivée à huit heures.'],
['Demain, nous ___ étudier.',['allons','allez','sommes','avons'],0,'aller + basic verb = going to.','Demain, nous allons étudier.'],
["Quand j'étais petit, je ___ dehors.",['jouais','ai joué','joue','jouerai'],0,'A habit in the past: imparfait.',"Quand j'étais petit, je jouais dehors."],
['Je dormais quand le téléphone ___.',['sonnait','a sonné','sonne','sonnera'],1,'A sudden event: passé composé.','Je dormais quand le téléphone a sonné.'],
["Si j'ai le temps, je ___.",['viendrai','venais','viendrais','suis venu'],0,'si + present, then future.',"Si j'ai le temps, je viendrai."],
["Si j'avais le temps, je ___.",['viendrai','viendrais','viens','venir'],1,'si + imparfait, then the "would" form.',"Si j'avais le temps, je viendrais."],
['Je ___ de finir mon travail. (just)',['viens','vais','suis','ai'],0,'venir de + verb = just did.','Je viens de finir mon travail.'],
['Ils ___ le bus ce matin.',['ont pris','ont prendu','sont pris','ont prendre'],0,'prendre → pris, with avoir.','Ils ont pris le bus ce matin.'],
["L'année prochaine, tu ___ au Québec.",['iras','vas allé','allais','es allé'],0,'aller has the future stem ir-.',"L'année prochaine, tu iras au Québec."]],
'Little pronouns and linking': [
['Tu vois Marc ?  Oui, je ___ vois.',['la','le','lui','les'],1,'Marc = him: le.','Oui, je le vois.'],
['Tu parles à Sara ?  Oui, je ___ parle.',['la','le','lui','elle'],2,'parler à someone: lui (to him / to her).','Oui, je lui parle.'],
['Tu vas à la banque ?  Oui, j\'___ vais.',['en','y','la','le'],1,'y = there.',"Oui, j'y vais."],
['Tu veux du café ?  Oui, j\'___ veux.',['en','y','le','lui'],0,'en = some of it.',"Oui, j'en veux."],
["C'est un ami ___ habite à Montréal.",['que','qui','où','dont'],1,'A verb follows: qui.',"C'est un ami qui habite à Montréal."],
['Le livre ___ je lis est intéressant.',['que','qui','où','quoi'],0,'A person (je) follows: que.','Le livre que je lis est intéressant.'],
['La ville ___ je suis né est petite.',['que','qui','où','quand'],2,'Place: où.','La ville où je suis né est petite.'],
['Je suis malade, ___ je reste à la maison.',['mais','donc','parce que','ou'],1,'donc = so.','Je suis malade, donc je reste à la maison.'],
["Il faut que tu ___ à l'heure.",['es','sois','seras','être'],1,'il faut que + subjunctive: sois.',"Il faut que tu sois à l'heure."],
['Le prix est élevé. ___, le service est excellent.',['Cependant','Donc','Parce que','Par exemple'],0,'cependant = however.','Le prix est élevé. Cependant, le service est excellent.']]
};
// Tap the wrong word: [sentence, index of wrong word, right word, why]
const SPOT = [
['Je suis vingt-quatre ans.',1,"ai (J'ai)",'French says "I have 24 years": J\'ai vingt-quatre ans.'],['Elle est fatigué ce soir.',2,'fatiguée','elle needs the extra e.'],
['Nous parlez français au travail.',1,'parlons','nous ends in -ons.'],['Je vais à le magasin.',[3,2],'au (à + le)','à + le always joins into au.'],['Il a mange une pomme.',2,'mangé','The past form of an -er verb ends in é.'],
["Ils n'ont pas une voiture.",3,'de','After pas, une becomes de.'],["J'ai besoin des aide.",2,"d' (d'aide)","avoir besoin de, and d' before a vowel."],['Hier, je suis travaillé.',2,"ai (j'ai)",'travailler uses avoir: j\'ai travaillé.'],
['Mon mère habite en Inde.',0,'Ma','mère is feminine: ma mère.'],['Tu peux parles français ?',2,'parler','After pouvoir the second verb stays basic.'],['Elle a allé au bureau.',1,'est','aller uses être: elle est allée. '],
['Je bois beaucoup du café.',3,'de','After beaucoup, only de.'],['Il habite en Montréal.',2,'à','City = à.'],['Les enfant sont à la maison.',1,'enfants','Plural noun: add s.'],["C'est une bon question.",2,'bonne','question is feminine, so bonne.'],['Je regarde le film qui tu aimes.',4,'que','A person follows: que.']];
SPOT[10] = ['Ils ont arrivés en retard.',1,'sont','arriver uses être: ils sont arrivés.'];
// Reading and listening: { t: text, q: [[question, options, right index, why]] }
const READ = [
{t:"Bonjour, je m'appelle Karim. J'ai trente ans et j'habite à Ottawa avec ma femme et nos deux enfants. Je suis infirmier. Je travaille la nuit, alors je dors le matin.",q:[['How many children does Karim have?',['One','Two','Three','None'],1,'nos deux enfants = our two children.'],['When does Karim sleep?',['In the morning','At night','In the evening','He does not say'],0,'je dors le matin.']]},
{t:"À LOUER : appartement de deux chambres, au troisième étage. Chauffage inclus. Pas d'animaux. Libre le 1er mars. Appelez après 18 h.",q:[['Who cannot live there?',['A family','A student','Someone with a dog','Someone with a car'],2,"Pas d'animaux = no animals."],['What is included in the rent?',['Internet','Heating','Parking','Furniture'],1,'Chauffage inclus = heating included.']]},
{t:"Salut Léa ! Je ne peux pas venir samedi parce que je travaille. Est-ce que dimanche après-midi te convient ? On pourrait aller au cinéma. À bientôt, Tom",q:[['Why can Tom not come on Saturday?',['He is sick','He is working','He has no car','He is travelling'],1,'parce que je travaille.'],['Que propose Tom ?',['Un restaurant samedi','Un film dimanche','Un café lundi','Rien'],1,'dimanche après-midi, aller au cinéma.']]},
{t:"La bibliothèque sera fermée du 24 décembre au 2 janvier. Vous pouvez rendre vos livres dans la boîte à l'entrée. Il n'y aura pas de frais de retard pendant cette période.",q:[['Pendant cette période, on peut…',['emprunter des livres','rendre des livres','étudier sur place','payer moins cher'],1,'rendre = to return. The box at the entrance is for returns.'],['Que se passe-t-il si un livre est en retard ?',['On paie des frais','On ne paie rien','On perd sa carte','On doit appeler'],1,"pas de frais de retard = no late fees."]]},
{t:"Chers collègues, la réunion de jeudi est déplacée à vendredi, à 10 h, dans la salle B. Merci de lire le document ci-joint avant la réunion et de préparer vos questions.",q:[['Qu\'est-ce qui change ?',['Le jour de la réunion','Le sujet du document','Le nom du directeur','Le nombre de collègues'],0,'jeudi est déplacée à vendredi.'],['Avant la réunion, il faut…',['réserver une salle','lire un document','écrire un rapport','appeler un client'],1,'Merci de lire le document.']]},
{t:"De plus en plus de Canadiens travaillent à la maison. Selon eux, ils gagnent du temps et dépensent moins. Cependant, certains se sentent seuls et ont du mal à séparer le travail et la vie de famille. Pour cette raison, beaucoup préfèrent aller au bureau deux ou trois jours par semaine.",q:[['Quel est un problème du travail à la maison ?',['Le coût','La solitude','Le transport','Le salaire'],1,'certains se sentent seuls = some feel lonely.'],['Quelle solution beaucoup de personnes préfèrent-elles ?',['Rester toujours à la maison','Mélanger bureau et maison','Changer d\'emploi','Travailler moins'],1,'aller au bureau deux ou trois jours par semaine.']]}
];
const HEAR = [
{t:"Le train pour Québec part à quinze heures vingt, voie numéro quatre.",q:[['What time does the train leave?',['3:20 p.m.','5:20 p.m.','3:04 p.m.','4:20 p.m.'],0,'quinze heures vingt = 15:20.']]},
{t:"Bonjour, vous êtes bien au cabinet du docteur Martin. Nous sommes fermés le mercredi. Pour un rendez-vous, rappelez demain matin.",q:[['Which day is the office closed?',['Monday','Tuesday','Wednesday','Friday'],2,'mercredi = Wednesday.']]},
{t:"Bonjour ! Je voudrais un café et deux croissants, s'il vous plaît. C'est combien ?  Ça fait neuf dollars cinquante.",q:[['How much is it?',['$5.90','$9.15','$9.50','$19.50'],2,'neuf dollars cinquante = 9.50.']]},
{t:"Demain, il va neiger toute la matinée. L'après-midi, il fera froid, mais il y aura du soleil.",q:[['What is the weather tomorrow afternoon?',['Snow','Cold and sunny','Warm','Rain'],1,'il fera froid, du soleil.']]},
{t:"Allô Sophie, c'est Marc. Je suis en retard, il y a beaucoup de circulation. J'arrive dans vingt minutes. Commence sans moi !",q:[['Pourquoi est-ce que Marc est en retard ?',['Il est malade','Il y a de la circulation','Il a oublié','Son bus est en panne'],1,'beaucoup de circulation = a lot of traffic.']]},
{t:"Attention, chers clients, le magasin ferme dans dix minutes. Merci de vous diriger vers les caisses.",q:[['Où est-ce que les clients doivent aller ?',['À la sortie de secours','Aux caisses','Au deuxième étage','Au stationnement'],1,'les caisses = the checkouts.']]},
{t:"Avant, j'habitais en ville, mais c'était trop cher et trop bruyant. Maintenant, j'habite à la campagne et je suis beaucoup plus calme.",q:[['Pourquoi est-ce que cette personne a déménagé ?',['Pour son travail','Pour ses enfants','À cause du prix et du bruit','À cause du froid'],2,'trop cher et trop bruyant.']]}
];
// Write it in French: [English, a model answer]
const TASKS = [['I am a student.','Je suis étudiant.'],['I live in Canada.',"J'habite au Canada."],['I do not have a car.',"Je n'ai pas de voiture."],['I am 24 years old.',"J'ai vingt-quatre ans."],['We eat bread.','Nous mangeons du pain.'],['She is tired.','Elle est fatiguée.'],['I am going to the store.','Je vais au magasin.'],['Where do you live?','Où est-ce que vous habitez ?'],['I want to learn French.','Je veux apprendre le français.'],['My sister works in a bank.','Ma sœur travaille dans une banque.'],['They do not speak English.','Ils ne parlent pas anglais.'],['I would like a coffee, please.',"Je voudrais un café, s'il vous plaît."],['Yesterday I worked.',"Hier, j'ai travaillé."],['She went to Montréal.','Elle est allée à Montréal.'],['We are going to leave tomorrow.','Nous allons partir demain.'],['I have a lot of work.',"J'ai beaucoup de travail."],['There is a problem.','Il y a un problème.'],['When I was little, I lived in India.',"Quand j'étais petit, j'habitais en Inde."],['I see him every day.','Je le vois tous les jours.'],['If I have time, I will come.',"Si j'ai le temps, je viendrai."],['In my opinion, it is a good idea.',"À mon avis, c'est une bonne idée."],['I am learning French because I want to stay in Canada.',"J'apprends le français parce que je veux rester au Canada."]];
if (typeof module !== 'undefined') module.exports = { BANK, SPOT, READ, HEAR, TASKS };
