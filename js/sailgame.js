/* Sailing page: a small sailing game seen from above. Five drills (regatta, man overboard, picking up a mooring,
   stern-to docking under engine, a points-of-sail quiz), three levels each, and an optional manual sail trim.
   Wind blows from the top of the screen (from the side in the harbour). Texts in the page language (en/pt/fr). */
(function(){
var root=document.getElementById('sailgame');if(!root)return;
var T={
en:{pos:['In irons (no-go zone)','Close-hauled','Close reach','Beam reach','Broad reach','Running (downwind)'],
 tackS:'Starboard tack',tackP:'Port tack',evT:'Tack!',evG:'Gybe!',evA:'Accidental gybe!',evF:'Finish!',luff:'Luffing up',bear:'Bearing away',none:'Holding course',
 windward:'WINDWARD',leeward:'LEEWARD',wind:'WIND',current:'CURRENT',start:'Start',finish:'Finish',wm:'Windward mark',lm:'Leeward mark',
 steps:['Press Start, then cross the start line heading upwind','Beat up to the windward mark: pass it on your right, then round it to the left','Bear away to the leeward mark: pass it on your left, then round it to the right','Beat back up and cross the finish line','Finished! Press Restart to race again'],
 hPos:'Point of sail',hTack:'Tack',hMan:'Manoeuvre',hNext:'Next',hTime:'Time',hBest:'Best',hCnt:'Tacks / gybes',
 go:'Start',again:'Restart',demo:'Watch a lap',stop:'Stop',port:'◀ To port',stb:'To starboard ▶',
 hint:'Steer with the arrow keys or the two buttons. A boat cannot sail straight into the wind: zig-zag upwind, one tack after the other. To watch first, press “Watch a lap” and the boat sails the course by itself.',
 aria:'Regatta game: a sailing boat seen from above on a course with two marks',
 m_race:'Regatta',m_mob:'Man overboard',m_moor:'Mooring',m_dock:'Stern-to',m_quiz:'Quiz',lv0:'Easy',lv1:'Medium',lv2:'Hard',trim:'Manual trim',
 meth0:'Figure of eight',meth1:'Quick stop',gMode:'Game',gLv:'Level',gMeth:'Recovery method',
 lvTxt:{race:['Steady wind.','The wind shifts and blows in gusts: the dark patches on the water give extra speed, and a shift can make one tack much better than the other.','Shifts, gusts and two rival boats. Port tack gives way to starboard; on the same tack the windward boat keeps clear. Hit a boat that has right of way and you owe a penalty turn.'],
  mob:['The person drifts slowly downwind.','A current carries the person and the boat, so the plotter’s MOB mark no longer shows where they are. The wind shifts, and a stopped boat is blown downwind faster than the person.','Strong wind, gusts and a stronger current, and the person keeps disappearing behind the waves: follow the crew member who points at them.'],
  moor:['Steady wind, no current.','A current pushes the boat but not the buoy, and the wind shifts.','Gusts, a stronger current and a tighter target.'],
  dock:['No wind.','A crosswind pushes the boat sideways and swings the bow downwind when you go slowly.','A stronger crosswind with gusts, and a narrower berth.'],
  quiz:['The dial shows your point of sail and outlines the target.','No help on the dial: work it out from the wind arrow.','No help, and the wind keeps shifting: the same heading can be a different point of sail a moment later.']},
 shS:'Starboard!',shW:'Keep clear!',
 giveP:'You are on port tack: give way to the boat on starboard tack. Bear away behind it or tack.',
 giveW:'Same tack and you are to windward: keep clear of the leeward boat.',
 giveT:'You are tacking: keep clear of the other boats until you are on your new course.',
 stand:'You have right of way: hold your course and let the other boat keep clear.',
 evP:'Penalty!',evPd:'Penalty done',pen:'Penalty: you hit a boat that had right of way. Do a penalty turn, one tack and one gybe, before you can finish.',
 place:['1st','2nd','3rd'],
 evM:'Man overboard!',evR:'Recovered!',evX:'Too fast!',evB:'Lifebuoy!',ease:'Easing the sheet',demoMob:'Watch a recovery',hCntMob:'Distance / speed',bl:'boat lengths',kn:'kn',
 bSpill:'Ease sheet ▼',bIn:'Sheet in ▲',bOut:'Ease ▼',bBuoy:'Lifebuoy (B)',
 mob:['Press Start and sail. Keep a lookout: within the first ten seconds someone will fall overboard.',
  'Sail on any course and stay alert…',
  'Shout and point! Throw the lifebuoy (B) while they are still close. Figure of eight: reach away a few boat lengths, tack, bear away below the person, then come up on a close reach.',
  'You are coming in downwind: easing the sheet will not slow you here. Pass below the person and come up on a close reach.',
  'Ease the sheet (↓, Space or the button) and coast to a stop with the person at your bow.',
  'Recovered! The farthest you got from them was {f} boat lengths. Press Restart to try again.',
  'Too fast: you sailed over the person. Press Restart and try again.'],
 mobQS:'Shout and point! Throw the lifebuoy (B) while they are still close. Quick stop: luff up and tack straight away, keep turning to pass downwind of the person, then come up on a close reach.',
 noBuoy:' The lifebuoy never reached them: +5 s.',mobMark:'plotter: where they fell',driftCur:'carried by the current',driftWind:'drifted with the wind',
 hintMob:'Steer with the arrow keys or the buttons. Hold ↓ or Space (or Ease sheet) to let the sail out: it flaps and the boat slows down. Easing only works with the wind forward of the beam; downwind the sail stays full. That is why the classic approach comes up from downwind on a close reach. The cross marked MOB is the position the plotter saved at the moment of the fall. The person does not stay there: current and wind carry them away (the dotted line), so steer by the person you can see, and use the mark only to know where to start looking.',
 ariaMob:'Man overboard drill: a sailing boat seen from above must turn back and stop next to a person in the water',
 demoMoor:'Watch a pick-up',hCntMoor:'Bow to buoy / speed',evMo:'Moored!',evHit:'Too fast!',
 moor:['Press Start. Sail to the mooring buoy and stop with it right at your bow.',
  'Plan the approach: come in from downwind on a close reach, or shoot up head to wind, and lose speed before you get there.',
  'You are coming in downwind: easing will not slow you. Go below the buoy and come up on a close reach.',
  'Ease the sheet or luff up, and stop with the buoy at the bow.',
  'Moored in {t}! Press Restart to try again.',
  'Too fast: you hit the buoy. Press Restart and try again.'],
 hintMoor:'Steer with the arrow keys or the buttons, and hold ↓ or Space to ease the sheet. The buoy must end up at the bow, inside the small dashed circle, with the boat almost stopped. Boats pick up a mooring heading into the wind or the current, because that is what stops them.',
 ariaMoor:'Mooring drill: a sailing boat seen from above must stop with a mooring buoy at its bow',
 demoDock:'Watch a docking',hEng:'Engine',hSpd:'Speed',hDock:'Stern to quay',ahead:'Ahead',astern:'Astern',neutral:'Neutral',
 bAhead:'Ahead ▲',bNeutral:'Neutral',bAstern:'Astern ▼',pw:'Prop walk: the stern kicks to port',rudP:'Rudder to port',rudS:'Rudder to starboard',
 quay:'QUAY',touch:'fender touch',touches:'fender touches',evD:'Docked!',evQ:'Crash!',evTouch:'Fender!',
 dock:['Press Start. Back into the free berth (in green) and stop with the stern close to the quay.',
  'Line up in front of the berth with the bow pointing away from the quay, and stop.',
  'Go astern slowly. Going backwards the stern goes the way you steer, and the boat steers badly until it has some speed.',
  'Nearly there: neutral, then a touch ahead to stop.',
  'Docked in {t}! Lines ashore. Press Restart to try again.',
  'Too hard: you hit the quay. Press Restart and try again.',
  'You hit a moored boat too hard. Press Restart and try again.'],
 hintDock:'Sails are down: in a Greek harbour this is done under engine. ← and → steer, ↑ and ↓ move the throttle ahead or astern, Space puts it in neutral. Going astern, the propeller first kicks the stern to port (prop walk) before the rudder bites. Each gentle touch costs 3 s.',
 ariaDock:'Stern-to docking: a boat seen from above backs into a berth between moored boats',
 demoQuiz:'Watch the answers',hTarget:'Steer to',hNow:'You are on',hScore:'Score',evOK:'Right!',holdIt:'Hold it…',
 quiz:['Press Start. Steer to each point of sail and tack named in the panel and hold it for a second. Ten of them, against the clock.','Steer to: {q}','All ten in {t}! Press Restart to try again.'],
 hintQuiz:'Steer with the arrow keys or the buttons. The target is measured from the wind, not from the screen: watch the wind arrow.',
 ariaQuiz:'Points of sail quiz: steer a sailing boat to the point of sail named in the panel',
 fs:'⛶ Full screen',fsx:'Exit full screen',hTrim:'Sail trim',trimOk:'Well trimmed',trimIn:'Sheet in: the sail is luffing',trimIn2:'Sheet in a little',trimOut:'Ease out: over-trimmed',
 hintTrim:'Manual trim: ↑ sheets in, ↓ eases. Ease until the sail just starts to luff, then sheet in a touch; downwind it goes all the way out.'},
pt:{pos:['Aproado ao vento (zona morta)','Contravento','Orça folgada','Través','Alheta','Popa'],
 tackS:'Amuras a boreste',tackP:'Amuras a bombordo',evT:'Virada por d’avante!',evG:'Jaibe!',evA:'Jaibe involuntário!',evF:'Chegada!',luff:'Orçando',bear:'Arribando',none:'Mantendo o rumo',
 windward:'BARLAVENTO',leeward:'SOTAVENTO',wind:'VENTO',current:'CORRENTE',start:'Largada',finish:'Chegada',wm:'Boia de barlavento',lm:'Boia de sotavento',
 steps:['Aperte Largar e cruze a linha de largada subindo contra o vento','Suba até a boia de barlavento: passe à direita dela e contorne para a esquerda','Arribe até a boia de sotavento: passe à esquerda dela e contorne para a direita','Volte no contravento e cruze a linha de chegada','Chegou! Aperte Recomeçar para correr de novo'],
 hPos:'Mareação',hTack:'Amuras',hMan:'Manobra',hNext:'Próximo passo',hTime:'Tempo',hBest:'Melhor',hCnt:'Viradas / jaibes',
 go:'Largar',again:'Recomeçar',demo:'Ver uma volta',stop:'Parar',port:'◀ A bombordo',stb:'A boreste ▶',
 hint:'Use as setas do teclado ou os dois botões para timonear. Nenhum barco veleja direto contra o vento: suba em zigue-zague, um bordo depois do outro. Para assistir primeiro, aperte “Ver uma volta” e o barco faz o percurso sozinho.',
 aria:'Jogo de regata: um veleiro visto de cima num percurso com duas boias',
 m_race:'Regata',m_mob:'Homem ao mar',m_moor:'Poita',m_dock:'Atracar de popa',m_quiz:'Quiz',lv0:'Fácil',lv1:'Médio',lv2:'Difícil',trim:'Regular a vela',
 meth0:'Manobra em oito',meth1:'Parada rápida',gMode:'Jogo',gLv:'Nível',gMeth:'Método de resgate',
 lvTxt:{race:['Vento constante.','O vento ronda e vem em rajadas: as manchas escuras na água dão mais velocidade, e uma rondada pode deixar um bordo muito melhor que o outro.','Rondadas, rajadas e dois barcos adversários. Amuras a bombordo dá passagem a amuras a boreste; nas mesmas amuras, o barco de barlavento se afasta. Bata num barco com preferência e você deve um giro de penalidade.'],
  mob:['A pessoa deriva devagar para sotavento.','Uma corrente leva a pessoa e o barco, então a marca MOB do plotter deixa de mostrar onde ela está. O vento ronda, e um barco parado é empurrado pelo vento mais rápido que a pessoa.','Vento forte, rajadas e corrente mais forte, e a pessoa some atrás das ondas: siga o tripulante que aponta para ela.'],
  moor:['Vento constante, sem corrente.','Uma corrente empurra o barco mas não a poita, e o vento ronda.','Rajadas, corrente mais forte e um alvo menor.'],
  dock:['Sem vento.','Um vento de través empurra o barco de lado e leva a proa para sotavento quando você está devagar.','Vento de través mais forte, com rajadas, e uma vaga mais estreita.'],
  quiz:['O mostrador indica a sua mareação e contorna o alvo.','Sem ajuda no mostrador: descubra pela seta do vento.','Sem ajuda, e o vento não para de rondar: o mesmo rumo pode virar outra mareação logo depois.']},
 shS:'Boreste!',shW:'Afaste-se!',
 giveP:'Você está amurado a bombordo: dê passagem ao barco amurado a boreste. Arribe por trás dele ou vire por d’avante.',
 giveW:'Mesmas amuras e você está a barlavento: afaste-se do barco de sotavento.',
 giveT:'Você está virando: fique longe dos outros barcos até estar no novo rumo.',
 stand:'Você tem preferência: mantenha o rumo e deixe o outro barco se afastar.',
 evP:'Penalidade!',evPd:'Penalidade cumprida',pen:'Penalidade: você bateu num barco que tinha preferência. Faça um giro de penalidade, uma virada por d’avante e um jaibe, antes de poder chegar.',
 place:['1º','2º','3º'],
 evM:'Homem ao mar!',evR:'Resgatado!',evX:'Rápido demais!',evB:'Boia!',ease:'Folgando a escota',demoMob:'Ver um resgate',hCntMob:'Distância / velocidade',bl:'comprimentos de barco',kn:'nós',
 bSpill:'Folgar escota ▼',bIn:'Caçar ▲',bOut:'Folgar ▼',bBuoy:'Boia salva-vidas (B)',
 mob:['Aperte Largar e veleje. Fique de olho: nos primeiros dez segundos alguém vai cair na água.',
  'Veleje em qualquer rumo e fique atento…',
  'Grite e aponte! Jogue a boia salva-vidas (B) enquanto a pessoa está perto. Manobra em oito: afaste-se em través alguns comprimentos, vire por d’avante, arribe por sotavento da pessoa e depois suba em orça folgada.',
  'Você está chegando a favor do vento: folgar a escota não vai frear o barco. Passe por sotavento da pessoa e suba em orça folgada.',
  'Folgue a escota (↓, Espaço ou o botão) e deixe o barco parar com a pessoa junto à proa.',
  'Resgatado! O mais longe que você ficou foi {f} comprimentos de barco. Aperte Recomeçar para tentar de novo.',
  'Rápido demais: você passou por cima da pessoa. Aperte Recomeçar e tente de novo.'],
 mobQS:'Grite e aponte! Jogue a boia salva-vidas (B) enquanto a pessoa está perto. Parada rápida: orce e vire por d’avante na hora, continue girando para passar por sotavento da pessoa e depois suba em orça folgada.',
 noBuoy:' A boia não chegou até a pessoa: +5 s.',mobMark:'plotter: onde caiu',driftCur:'levada pela corrente',driftWind:'levada pelo vento',
 hintMob:'Timoneie com as setas ou os botões. Segure ↓ ou Espaço (ou Folgar escota) para soltar a vela: ela paneja e o barco perde velocidade. Folgar só funciona com o vento à frente do través; de popa a vela continua cheia. Por isso a aproximação clássica vem de sotavento, em orça folgada. A cruz MOB é a posição que o plotter gravou no momento da queda. A pessoa não fica ali: a corrente e o vento a levam embora (a linha pontilhada), então guie-se pela pessoa que você vê e use a marca só para saber onde começar a procurar.',
 ariaMob:'Exercício de homem ao mar: um veleiro visto de cima precisa voltar e parar ao lado de uma pessoa na água',
 demoMoor:'Ver como pegar',hCntMoor:'Proa à poita / velocidade',evMo:'Na poita!',evHit:'Rápido demais!',
 moor:['Aperte Largar. Veleje até a poita e pare com ela bem na proa.',
  'Planeje a aproximação: venha de sotavento em orça folgada, ou orce até aproar ao vento, e perca velocidade antes de chegar.',
  'Você está chegando a favor do vento: folgar não vai frear. Passe por sotavento da poita e suba em orça folgada.',
  'Folgue a escota ou orce, e pare com a poita na proa.',
  'Na poita em {t}! Aperte Recomeçar para tentar de novo.',
  'Rápido demais: você bateu na poita. Aperte Recomeçar e tente de novo.'],
 hintMoor:'Timoneie com as setas ou os botões, e segure ↓ ou Espaço para folgar a escota. A poita tem de ficar na proa, dentro do pequeno círculo tracejado, com o barco quase parado. Pega-se uma poita aproado ao vento ou à corrente, porque é isso que faz o barco parar.',
 ariaMoor:'Exercício de poita: um veleiro visto de cima precisa parar com a poita junto à proa',
 demoDock:'Ver a atracação',hEng:'Motor',hSpd:'Velocidade',hDock:'Popa ao cais',ahead:'Avante',astern:'A ré',neutral:'Neutro',
 bAhead:'Avante ▲',bNeutral:'Neutro',bAstern:'A ré ▼',pw:'Efeito do hélice: a popa puxa para bombordo',rudP:'Leme a bombordo',rudS:'Leme a boreste',
 quay:'CAIS',touch:'toque de defensa',touches:'toques de defensa',evD:'Atracado!',evQ:'Batida!',evTouch:'Defensa!',
 dock:['Aperte Largar. Entre de ré na vaga livre (em verde) e pare com a popa perto do cais.',
  'Posicione-se em frente à vaga com a proa apontando para longe do cais, e pare.',
  'Dê ré devagar. De ré, a popa vai para o lado em que você leme, e o barco governa mal até pegar alguma velocidade.',
  'Quase lá: neutro e depois um toque avante para parar.',
  'Atracado em {t}! Cabos em terra. Aperte Recomeçar para tentar de novo.',
  'Forte demais: você bateu no cais. Aperte Recomeçar e tente de novo.',
  'Você bateu com força num barco atracado. Aperte Recomeçar e tente de novo.'],
 hintDock:'Velas arriadas: num porto grego isto se faz a motor. ← e → governam, ↑ e ↓ movem o acelerador para avante ou a ré, Espaço põe em neutro. De ré, o hélice primeiro puxa a popa para bombordo (efeito do hélice) antes de o leme pegar. Cada toque leve custa 3 s.',
 ariaDock:'Atracação de popa: um barco visto de cima entra de ré numa vaga entre barcos atracados',
 demoQuiz:'Ver as respostas',hTarget:'Vá para',hNow:'Você está em',hScore:'Acertos',evOK:'Isso!',holdIt:'Segure…',
 quiz:['Aperte Largar. Vá para cada mareação e amura indicadas no painel e segure por um segundo. São dez, contra o relógio.','Vá para: {q}','Todas as dez em {t}! Aperte Recomeçar para tentar de novo.'],
 hintQuiz:'Timoneie com as setas ou os botões. O alvo é medido a partir do vento, não da tela: olhe a seta do vento.',
 ariaQuiz:'Quiz de mareações: leve um veleiro à mareação indicada no painel',
 fs:'⛶ Tela cheia',fsx:'Sair da tela cheia',hTrim:'Regulagem da vela',trimOk:'Bem regulada',trimIn:'Cace: a vela está panejando',trimIn2:'Cace um pouco',trimOut:'Folgue: caçada demais',
 hintTrim:'Regulagem manual: ↑ caça, ↓ folga. Folgue até a vela começar a panejar e cace um pouquinho; de popa ela vai toda para fora.'},
fr:{pos:['Vent debout (zone morte)','Près','Bon plein','Travers','Largue','Vent arrière'],
 tackS:'Tribord amures',tackP:'Bâbord amures',evT:'Virement de bord !',evG:'Empannage !',evA:'Empannage involontaire !',evF:'Arrivée !',luff:'On lofe',bear:'On abat',none:'Cap tenu',
 windward:'AU VENT',leeward:'SOUS LE VENT',wind:'VENT',current:'COURANT',start:'Départ',finish:'Arrivée',wm:'Bouée au vent',lm:'Bouée sous le vent',
 steps:['Appuyez sur Départ, puis franchissez la ligne en remontant au vent','Remontez à la bouée au vent : passez à sa droite, puis contournez vers la gauche','Abattez vers la bouée sous le vent : passez à sa gauche, puis contournez vers la droite','Remontez au près et franchissez la ligne d’arrivée','Arrivée ! Appuyez sur Recommencer pour une nouvelle manche'],
 hPos:'Allure',hTack:'Amure',hMan:'Manœuvre',hNext:'Étape suivante',hTime:'Temps',hBest:'Record',hCnt:'Virements / empannages',
 go:'Départ',again:'Recommencer',demo:'Voir un tour',stop:'Arrêter',port:'◀ À bâbord',stb:'À tribord ▶',
 hint:'Barrez avec les flèches du clavier ou les deux boutons. Aucun bateau ne remonte droit face au vent : tirez des bords, l’un après l’autre. Pour regarder d’abord, appuyez sur « Voir un tour » et le bateau fait le parcours tout seul.',
 aria:'Jeu de régate : un voilier vu de dessus sur un parcours à deux bouées',
 m_race:'Régate',m_mob:'Homme à la mer',m_moor:'Coffre',m_dock:'Cul à quai',m_quiz:'Quiz',lv0:'Facile',lv1:'Moyen',lv2:'Difficile',trim:'Réglage manuel',
 meth0:'Huit',meth1:'Arrêt rapide',gMode:'Jeu',gLv:'Niveau',gMeth:'Méthode de récupération',
 lvTxt:{race:['Vent régulier.','Le vent bascule et souffle en risées : les taches sombres sur l’eau donnent de la vitesse, et une bascule peut rendre un bord bien meilleur que l’autre.','Bascules, risées et deux bateaux adverses. Bâbord amures s’écarte de tribord amures ; à la même amure, le bateau au vent s’écarte. Touchez un bateau prioritaire et vous devez un tour de pénalité.'],
  mob:['La personne dérive lentement sous le vent.','Un courant emporte la personne et le bateau : le point MOB du traceur ne montre plus où elle est. Le vent bascule, et un bateau arrêté dérive sous le vent plus vite que la personne.','Vent fort, risées et courant plus fort, et la personne disparaît sans cesse derrière les vagues : suivez l’équipier qui la montre du doigt.'],
  moor:['Vent régulier, pas de courant.','Un courant pousse le bateau mais pas le coffre, et le vent bascule.','Risées, courant plus fort et cible plus petite.'],
  dock:['Pas de vent.','Un vent de travers pousse le bateau de côté et fait abattre l’étrave quand on va lentement.','Vent de travers plus fort avec des risées, et une place plus étroite.'],
  quiz:['Le cadran montre votre allure et entoure la cible.','Pas d’aide sur le cadran : déduisez-la de la flèche du vent.','Pas d’aide, et le vent bascule sans cesse : le même cap peut devenir une autre allure un instant plus tard.']},
 shS:'Tribord !',shW:'Écarte-toi !',
 giveP:'Vous êtes bâbord amures : laissez passer le bateau tribord amures. Abattez derrière lui ou virez.',
 giveW:'Même amure et vous êtes au vent : écartez-vous du bateau sous le vent.',
 giveT:'Vous virez de bord : restez à l’écart des autres bateaux jusqu’à être sur votre nouveau cap.',
 stand:'Vous êtes prioritaire : gardez votre cap et laissez l’autre bateau s’écarter.',
 evP:'Pénalité !',evPd:'Pénalité effectuée',pen:'Pénalité : vous avez touché un bateau prioritaire. Faites un tour de pénalité, un virement et un empannage, avant de pouvoir finir.',
 place:['1er','2e','3e'],
 evM:'Homme à la mer !',evR:'Récupéré !',evX:'Trop vite !',evB:'Bouée !',ease:'On choque l’écoute',demoMob:'Voir une récupération',hCntMob:'Distance / vitesse',bl:'longueurs de bateau',kn:'nds',
 bSpill:'Choquer ▼',bIn:'Border ▲',bOut:'Choquer ▼',bBuoy:'Bouée (B)',
 mob:['Appuyez sur Départ et naviguez. Restez vigilant : dans les dix premières secondes, quelqu’un va tomber à l’eau.',
  'Naviguez à l’allure de votre choix et restez attentif…',
  'Criez et montrez du doigt ! Lancez la bouée (B) tant que la personne est proche. Le huit : éloignez-vous au travers sur quelques longueurs, virez, abattez sous le vent de la personne, puis remontez au bon plein.',
  'Vous arrivez au portant : choquer l’écoute ne vous ralentira pas. Passez sous le vent de la personne et remontez au bon plein.',
  'Choquez l’écoute (↓, Espace ou le bouton) et laissez le bateau s’arrêter avec la personne à l’étrave.',
  'Récupéré ! Vous vous êtes éloigné au plus de {f} longueurs de bateau. Appuyez sur Recommencer pour un nouvel essai.',
  'Trop vite : vous êtes passé sur la personne. Appuyez sur Recommencer et réessayez.'],
 mobQS:'Criez et montrez du doigt ! Lancez la bouée (B) tant que la personne est proche. Arrêt rapide : lofez et virez tout de suite, continuez à tourner pour passer sous le vent de la personne, puis remontez au bon plein.',
 noBuoy:' La bouée ne l’a jamais atteinte : +5 s.',mobMark:'traceur : point de chute',driftCur:'emportée par le courant',driftWind:'poussée par le vent',
 hintMob:'Barrez avec les flèches ou les boutons. Maintenez ↓ ou Espace (ou Choquer) pour laisser filer la voile : elle faseye et le bateau ralentit. Choquer ne marche que si le vent vient de l’avant du travers ; au portant, la voile reste pleine. C’est pourquoi l’approche classique se fait depuis sous le vent, au bon plein. La croix MOB est la position enregistrée par le traceur au moment de la chute. La personne n’y reste pas : le courant et le vent l’emportent (la ligne pointillée), alors barrez vers la personne que vous voyez, et servez-vous de la marque seulement pour savoir où commencer à chercher.',
 ariaMob:'Exercice d’homme à la mer : un voilier vu de dessus doit faire demi-tour et s’arrêter près d’une personne à l’eau',
 demoMoor:'Voir une prise de coffre',hCntMoor:'Étrave au coffre / vitesse',evMo:'Amarré !',evHit:'Trop vite !',
 moor:['Appuyez sur Départ. Allez au coffre et arrêtez-vous avec lui juste à l’étrave.',
  'Préparez l’approche : arrivez de sous le vent au bon plein, ou lofez jusqu’au vent debout, et perdez de la vitesse avant d’arriver.',
  'Vous arrivez au portant : choquer ne vous ralentira pas. Passez sous le vent du coffre et remontez au bon plein.',
  'Choquez l’écoute ou lofez, et arrêtez-vous avec le coffre à l’étrave.',
  'Amarré en {t} ! Appuyez sur Recommencer pour un nouvel essai.',
  'Trop vite : vous avez heurté le coffre. Appuyez sur Recommencer et réessayez.'],
 hintMoor:'Barrez avec les flèches ou les boutons, et maintenez ↓ ou Espace pour choquer. Le coffre doit finir à l’étrave, dans le petit cercle pointillé, bateau presque arrêté. On prend un coffre face au vent ou au courant, car c’est ce qui arrête le bateau.',
 ariaMoor:'Exercice de prise de coffre : un voilier vu de dessus doit s’arrêter avec le coffre à l’étrave',
 demoDock:'Voir un amarrage',hEng:'Moteur',hSpd:'Vitesse',hDock:'Arrière au quai',ahead:'Avant',astern:'Arrière',neutral:'Point mort',
 bAhead:'Avant ▲',bNeutral:'Point mort',bAstern:'Arrière ▼',pw:'Pas d’hélice : l’arrière part sur bâbord',rudP:'Barre à bâbord',rudS:'Barre à tribord',
 quay:'QUAI',touch:'contact de pare-battage',touches:'contacts de pare-battage',evD:'Amarré !',evQ:'Choc !',evTouch:'Pare-battage !',
 dock:['Appuyez sur Départ. Reculez dans la place libre (en vert) et arrêtez-vous l’arrière près du quai.',
  'Placez-vous devant la place, étrave tournée vers le large, et arrêtez-vous.',
  'Reculez doucement. En marche arrière, l’arrière va du côté où vous barrez, et le bateau gouverne mal tant qu’il n’a pas de vitesse.',
  'Presque : point mort, puis un peu de marche avant pour s’arrêter.',
  'Amarré en {t} ! Les amarres à terre. Appuyez sur Recommencer pour un nouvel essai.',
  'Trop fort : vous avez heurté le quai. Appuyez sur Recommencer et réessayez.',
  'Vous avez heurté trop fort un bateau amarré. Appuyez sur Recommencer et réessayez.'],
 hintDock:'Voiles affalées : dans un port grec, cela se fait au moteur. ← et → pour barrer, ↑ et ↓ pour mettre les gaz en avant ou en arrière, Espace pour le point mort. En marche arrière, l’hélice pousse d’abord l’arrière sur bâbord (pas d’hélice) avant que le safran ne morde. Chaque contact léger coûte 3 s.',
 ariaDock:'Amarrage cul à quai : un bateau vu de dessus recule dans une place entre des bateaux amarrés',
 demoQuiz:'Voir les réponses',hTarget:'Allez à',hNow:'Vous êtes à',hScore:'Score',evOK:'Bravo !',holdIt:'Tenez…',
 quiz:['Appuyez sur Départ. Prenez chaque allure et amure indiquées dans le panneau et tenez-la une seconde. Dix en tout, contre la montre.','Allez à : {q}','Les dix en {t} ! Appuyez sur Recommencer pour un nouvel essai.'],
 hintQuiz:'Barrez avec les flèches ou les boutons. La cible se mesure par rapport au vent, pas à l’écran : regardez la flèche du vent.',
 ariaQuiz:'Quiz des allures : amenez un voilier à l’allure indiquée dans le panneau',
 fs:'⛶ Plein écran',fsx:'Quitter le plein écran',hTrim:'Réglage de la voile',trimOk:'Bien réglée',trimIn:'Bordez : la voile faseye',trimIn2:'Bordez un peu',trimOut:'Choquez : trop bordée',
 hintTrim:'Réglage manuel : ↑ borde, ↓ choque. Choquez jusqu’à ce que la voile commence à faseyer, puis bordez un peu ; au vent arrière elle est complètement ouverte.'}};
function S(){return T[document.documentElement.dataset.lang]||T.en}

var W=800,H=560,RAD=Math.PI/180,BL=34,MR=BL*1.5,QY=62;      /* BL: a boat length in canvas units; MR: radius of the man-overboard circle; QY: the quay edge */
var WM={x:400,y:92},LM={x:400,y:352},SL={y:452,x0:300,x1:500},FL={y:92,x0:400,x1:545};
var LIM=[38,52,75,105,160],SECC=[0,45,63,90,132,170];      /* point-of-sail boundaries and centres, degrees off the wind */
var POLAR=[[0,0],[36,0],[45,.62],[60,.8],[90,1],[120,1],[150,.9],[180,.6]],VMAX=58;
function polar(a){for(var i=1;i<POLAR.length;i++){if(a<=POLAR[i][0]){var p=POLAR[i-1],q=POLAR[i];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])}}return .6}
function sector(a){for(var i=0;i<LIM.length;i++)if(a<LIM[i])return i;return 5}
function norm(a){return ((a+180)%360+360)%360-180}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function optSa(twa){return clamp(twa*.5,10,88)}                /* best sail angle off the centreline */
function trimEff(twa,sa){                                     /* manual trim: eased too far the sail luffs, pulled too tight it stalls */
  var o=optSa(twa),e=sa-o;
  if(e>=0){var ao=twa-o;if(ao<=5)return 1;return Math.pow(clamp((twa-sa-5)/(ao-5),0,1),.6)}
  return Math.max(.3,1+e/45)}

/* ---------- page structure ---------- */
function btns(attr,vals,pre){return vals.map(function(v){return '<button type="button" '+attr+'="'+v+'" data-s="'+pre+v+'"></button>'}).join('')}
root.innerHTML='<div class="sg-bar">'+
 '<div class="sg-grp sg-modes" role="group" data-a="gMode">'+btns('data-mode',['race','mob','moor','dock','quiz'],'m_')+'</div>'+
 '<div class="sg-grp" role="group" data-a="gLv">'+btns('data-lvl',[0,1,2],'lv')+'</div>'+
 '<button type="button" class="sg-trim" data-s="trim" aria-pressed="false"></button>'+
 '<div class="sg-grp sg-meth" role="group" data-a="gMeth">'+btns('data-meth',[0,1],'meth')+'</div>'+
 '<button type="button" class="sg-fs" aria-pressed="false"></button></div>'+
 '<div class="sg-main"><canvas class="sg-sea" tabindex="0"></canvas>'+
 '<div class="sg-side"><canvas class="sg-dial" aria-hidden="true"></canvas><dl class="sg-hud">'+
 '<div class="big"><dt data-h="a"></dt><dd data-v="a"></dd></div><div class="big"><dt data-h="b"></dt><dd data-v="b"></dd></div>'+
 '<div><dt data-h="c"></dt><dd data-v="c"></dd></div><div class="row"><div><dt data-h="time"></dt><dd data-v="time"></dd></div><div><dt data-h="best"></dt><dd data-v="best"></dd></div></div>'+
 '<div><dt data-h="d"></dt><dd data-v="d"></dd></div><div class="sg-trow"><dt data-h="e"></dt><dd data-v="e"></dd></div></dl></div></div>'+
 '<p class="sg-next" aria-live="polite"><b data-h="next"></b><span data-v="next"></span></p>'+
 '<div class="sg-ctl"><button type="button" class="sg-turn" data-turn="-1" data-s="port"></button><button type="button" class="sg-go"></button><button type="button" class="sg-demo"></button>'+
 ['spill','in','out','buoy','ahead','neutral','astern'].map(function(a){return '<button type="button" class="sg-x" data-act="'+a+'" data-s="b'+a.charAt(0).toUpperCase()+a.slice(1)+'"></button>'}).join('')+
 '<button type="button" class="sg-turn" data-turn="1" data-s="stb"></button></div>'+
 '<p class="sg-hint"></p>';
function $$(s){return [].slice.call(root.querySelectorAll(s))}
var sea=root.querySelector('.sg-sea'),dial=root.querySelector('.sg-dial'),cx=sea.getContext('2d'),dx=dial.getContext('2d'),
    go=root.querySelector('.sg-go'),dgo=root.querySelector('.sg-demo'),hintP=root.querySelector('.sg-hint'),trimB=root.querySelector('.sg-trim'),fsB=root.querySelector('.sg-fs'),
    V={},HD={},statics=$$('[data-s]'),acts={};
$$('[data-v]').forEach(function(n){V[n.dataset.v]=n});$$('[data-h]').forEach(function(n){HD[n.dataset.h]=n});
$$('.sg-x').forEach(function(n){acts[n.dataset.act]=n});
function put(k,s){if(V[k].textContent!==s)V[k].textContent=s}
function head(k,s){if(HD[k].textContent!==s)HD[k].textContent=s}

/* ---------- state ---------- */
var mode='race',lvl=0,manual=false,meth=0,C,WD={d:0,base:0,amp:0,p1:0,p2:0},cur={x:0,y:0},gusts=[],gt=0,
    st,b,leg,t0,tEnd,tacks,gybes,ev,call,q,told,pend,demo,turn=0,keys={},held={},bests={},lastLang=null,scale=1,streak=[],
    el=0,rivals=[],pen=null,row=null,mob=null,moor=null,dock=null,quiz=null;
for(var i=0;i<26;i++)streak.push({x:Math.random()*W,y:Math.random()*H,l:14+Math.random()*18});
function cfg(){var L=lvl,m=mode;return {
  shift:m==='race'?[0,12,18][L]:m==='mob'||m==='moor'?[0,10,15][L]:m==='quiz'?[0,0,30][L]:[0,0,8][L],
  gust:(m==='race'&&L>0)||((m==='mob'||m==='moor'||m==='dock')&&L===2),
  rivals:m==='race'&&L===2,
  cur:m==='mob'?[0,9,13][L]:m==='moor'?[0,4,7][L]:0,
  lee:(m==='mob'||m==='moor')&&L>0?6:0,
  strong:m==='mob'&&L===2?1.2:1,
  hide:m==='mob'&&L===2,
  dockWind:m==='dock'?[0,3,5][L]:0}}
function bestKey(){return mode==='race'&&lvl===0?'sg_best':'sg_best_'+mode+'_'+lvl}
function getBest(){var k=bestKey();if(!(k in bests)){bests[k]=null;try{var v=parseFloat(localStorage.getItem(k));if(v>0)bests[k]=v}catch(e){}}return bests[k]}
function setBest(t){var k=bestKey(),o=getBest();if(o==null||t<o){bests[k]=t;try{localStorage.setItem(k,String(t))}catch(e){}}}
function down(){return {x:-Math.sin(WD.d*RAD),y:Math.cos(WD.d*RAD)}}       /* the way the wind blows to */
function gustAt(x,y){var g=1;for(var i=0;i<gusts.length;i++){var p=gusts[i],d=Math.hypot(x-p.x,y-p.y);if(d<p.r)g=Math.max(g,1+.3*(1-d/p.r))}return g}
function mkBoat(x,y,h){var o={x:x,y:y,h:h,v:0,trail:[],rel:null,sa:0,man:false};o.sa=optSa(Math.abs(norm(h-WD.d)));return o}

function reset(run){
  demo=null;st=run?'run':'idle';t0=null;tEnd=null;tacks=0;gybes=0;ev=null;call=null;q=[];told=null;pend=null;el=0;
  rivals=[];pen=null;row=null;mob=null;moor=null;dock=null;quiz=null;leg=0;
  C=cfg();
  WD.base=mode==='dock'?(Math.random()<.5?90:-90):0;WD.amp=C.shift;WD.p1=Math.random()*7;WD.p2=Math.random()*7;WD.d=WD.base;gt=0;windUpdate(0);
  gusts=[];if(C.gust)for(var i=0;i<3;i++)gusts.push({x:Math.random()*W,y:Math.random()*H,r:60+Math.random()*35});
  if(C.cur){var a=(Math.random()<.5?90:-90)+(Math.random()-.5)*70;cur={x:Math.sin(a*RAD)*C.cur,y:-Math.cos(a*RAD)*C.cur}}else cur={x:0,y:0};
  b=mkBoat(400,512,-45);
  if(mode==='race'){
    if(C.rivals){rivals=[mkRival(338,505,-45,.95,-14,'#8A2F28'),mkRival(462,508,45,.97,14,'#24508A')]}}
  else if(mode==='mob'){
    var L=Math.random()<.5;b=mkBoat(L?90:W-90,230+Math.random()*100,(L?1:-1)*(75+Math.random()*30));b.v=polar(Math.abs(b.h))*VMAX;
    mob={fall:1.5+Math.random()*8.5,fell:false,armed:false,res:null,x:0,y:0,fx:0,fy:0,buoy:null,has:false,far:0}}
  else if(mode==='moor'){
    var bx=300+Math.random()*200,by=150+Math.random()*80,s=Math.random()<.5?-1:1;
    moor={x:bx,y:by,res:null,tol:[24,20,17][lvl],d:0};
    b=mkBoat(clamp(bx+s*230,70,W-70),470,-s*70);b.v=polar(70)*VMAX;t0=0}
  else if(mode==='dock'){
    var sp=[32,34,30][lvl],gap=lvl===0?2:1,slots=[],gi=Math.floor(4+Math.random()*(Math.floor((W-80)/sp)-8)),n=Math.floor((W-80)/sp);
    for(var j=0;j<n;j++)if(j<gi||j>=gi+gap)slots.push({x:40+sp*j+sp/2,y:QY+19,h:180,col:['#F1F3EE','#E6E2D6','#DDE6EE'][j%3]});
    var gx=40+sp*gi+sp*gap/2,side=gx<W/2?1:-1;
    dock={gx:gx,tol:[13,11,10][lvl],slots:slots,res:null,thr:0,u:0,rud:0,w:0,touches:0,cool:0,gap:0};
    b=mkBoat(clamp(gx+side*210,60,W-60),QY+245,-side*90);dock.gap=b.y-7-QY;t0=0}
  else if(mode==='quiz'){
    b=mkBoat(400,300,Math.random()*360-180);b.v=polar(Math.abs(norm(b.h-WD.d)))*VMAX;
    quiz={score:0,hold:0,tgt:null};quiz.tgt=newTarget();t0=0}
  b.man=manual&&mode!=='dock';b.rel=norm(b.h-WD.d);
}
function mkRival(x,y,h,k,off,col){var o=mkBoat(x,y,h);o.k=k;o.off=off;o.col=col;o.ps={i:0,leg:0,t:h<0?-1:1};o.leg=0;o.done=false;o.fin=0;o.hc=0;o.sc=0;o.shout=null;o.rel=norm(h);return o}
function newTarget(){
  var sec,side,r=norm(b.h-WD.d),cs=sector(Math.abs(r)),csd=r>=0?1:-1;
  do{sec=Math.random()<.08?0:1+Math.floor(Math.random()*5);side=Math.random()<.5?1:-1}while(sec===cs&&(sec===0||side===csd));
  return {sec:sec,side:side}}
function tackName(S_,rel){return Math.abs(rel)<LIM[0]?'—':rel>=0?S_.tackP:S_.tackS}
function tgtName(S_,t){return S_.pos[t.sec]+(t.sec?' · '+(t.side>0?S_.tackP:S_.tackS):'')}

function windUpdate(dt){
  WD.d=WD.base+WD.amp*(.65*Math.sin(gt/7+WD.p1)+.35*Math.sin(gt/17+WD.p2));
  var dw=down();
  for(var i=0;i<gusts.length;i++){var p=gusts[i];p.x+=dw.x*45*dt;p.y+=dw.y*45*dt;
    if(p.x<-p.r||p.x>W+p.r||p.y<-p.r||p.y>H+p.r){p.r=60+Math.random()*35;
      if(Math.abs(dw.y)>Math.abs(dw.x)){p.y=dw.y>0?-p.r:H+p.r;p.x=Math.random()*W}else{p.x=dw.x>0?-p.r:W+p.r;p.y=Math.random()*H}}}}

function size(){
  var dpr=Math.min(window.devicePixelRatio||1,2),w=sea.clientWidth||W;scale=w/W;
  sea.width=Math.round(w*dpr);sea.height=Math.round(w*H/W*dpr);cx.setTransform(sea.width/W,0,0,sea.height/H,0,0);
  var d=dial.clientWidth||200;dial.width=dial.height=Math.round(d*dpr);dx.setTransform(dial.width/200,0,0,dial.height/200,0,0)}
window.addEventListener('resize',size);

/* ---------- pilots: the demonstrations and the rival boats ---------- */
var WPS={0:[[400,430]],1:[[455,62],[380,58]],2:[[310,230],[330,330],[460,420]],3:[[470,80]]};
function racePilot(o,ps,l){
  if(ps.leg!==l){ps.leg=l;ps.i=0}
  var list=WPS[l]||WPS[3],w=list[Math.min(ps.i,list.length-1)],tx=w[0]+(o.off||0),ty=w[1];
  if(Math.hypot(tx-o.x,ty-o.y)<18&&ps.i<list.length-1){ps.i++;return 0}
  return aim(o,ps,tx,ty)}
function aim(o,ps,tx,ty){                 /* head for a point, beating to windward when it lies upwind */
  var brg=Math.atan2(tx-o.x,-(ty-o.y))/RAD,r=norm(brg-WD.d),cl=LIM[0]+9,des=brg;
  if(Math.abs(r)<cl){if(r>30)ps.t=1;else if(r<-30)ps.t=-1;des=WD.d+cl*ps.t}
  return hold(o,des)}
function hold(o,des){return clamp(norm(des-o.h)/8,-1,1)}      /* proportional helm: small error, small correction */
/* man overboard and mooring: get to a point downwind of the target, then come up on a close reach and ease to stop.
   Figure of eight: reach away, tack, bear away below the person. Quick stop: tack at once, run off below the person. */
function approach(tx,ty,stopAt){
  if(mode==='moor'){tx-=cur.x*2;ty-=cur.y*2}           /* aim a little up-current */
  var ha=(WD.d+demo.hf)*RAD,ax=clamp(tx-2.8*BL*Math.sin(ha),40,W-40),ay=clamp(ty+2.8*BL*Math.cos(ha),50,H-30),d=Math.hypot(tx-b.x,ty-b.y);
  if(demo.ph==='reach'){if(Math.hypot(ax-b.x,ay-b.y)<24)demo.ph='final';else return aim(b,demo,ax,ay)}
  var brg=Math.atan2(tx-b.x,-(ty-b.y))/RAD,r=norm(brg-WD.d);
  if(d>5*BL||(Math.abs(r)>100&&d>stopAt+12)){demo.ph='reach';demo.stopping=false;return aim(b,demo,ax,ay)}   /* overshot: the target is downwind, go round again */if(Math.abs(r)<48)brg=WD.d+(r<0?-48:48);
  demo.ease=d<b.v*1.5*C.strong*C.strong+stopAt;
  if(d<stopAt+12)demo.stopping=true;else if(d>stopAt+45)demo.stopping=false;
  if(demo.stopping){demo.ease=true;var rb=norm(b.h-WD.d);return hold(b,WD.d+(rb>=0?25:-25))}   /* there: luff up and let it stop */
  return hold(b,brg)}
function mobPilot(){
  demo.ease=false;
  if(!mob.fell)return 0;
  if(!mob.buoy&&el-mob.t>.4)throwBuoy();
  var px=mob.x,py=mob.y,d=Math.hypot(px-b.x,py-b.y),r=norm(b.h-WD.d);
  if(!demo.ph){demo.ph=meth?'tack':'away';demo.s=r>=0?1:-1}
  if(mob.armed&&b.v>18&&d<b.v*1.4+2*BL){           /* never sail at the person: steer away if the straight course passes too close */
    var off=norm(Math.atan2(px-b.x,-(py-b.y))/RAD-b.h);if(Math.abs(off)<90&&d*Math.abs(Math.sin(off*RAD))<1.3*BL)return off>0?-1:1}
  if(demo.ph==='away'){
    if(d>4*BL||b.x<70||b.x>W-70||b.y<70||b.y>H-70)demo.ph='tack';
    else return hold(b,WD.d+demo.s*90)}
  if(demo.ph==='tack'){                             /* turn the bow through the wind, never the stern */
    if((r>=0)!==(demo.s>0)&&Math.abs(r)>40){demo.ph=meth?'run':'reach';demo.hf=b.x<px?55:-55}
    else return demo.s>0?-1:1}
  if(demo.ph==='run'){                               /* quick stop: keep turning and run off below the person */
    var dw=down(),below=(b.x-px)*dw.x+(b.y-py)*dw.y;
    if(!demo.rt)demo.rt=el;
    if(below>2.2*BL||b.y>H-90||b.x<70||b.x>W-70||el-demo.rt>6){demo.ph='reach';demo.hf=b.x<px?55:-55}   /* far enough below, or out of room */
    else return hold(b,WD.d+(r>=0?1:-1)*150)}
  return approach(px,py,16)}
function moorPilot(){
  if(!demo.ph){demo.ph='reach';demo.hf=b.x<moor.x?55:-55;demo.t=b.h<0?-1:1}
  return approach(moor.x,moor.y,27)}
function quizPilot(){var t=quiz.tgt;return hold(b,WD.d+(t.sec?t.side:1)*SECC[t.sec])}
/* the demo's helm in the harbour: rudder in proportion to the heading error, eased off as the boat starts to turn (yaw rate);
   going astern the rudder works the other way round */
function helm(e,ast,K){var c=(e-.8*(dock.w||0))/K;return clamp(ast?-c:c,-1,1)}
function dockPilot(){                               /* line up off the berth, turn the bow out, stop, then back in */
  var D=dock,r=0,thr=.5;
  if(!demo.ph){demo.ph='in';demo.sx=b.x>D.gx?1:-1}
  if(demo.ph==='in'){var tx=D.gx+demo.sx*16-down().x*C.dockWind*6,ty=QY+215,   /* allow for the turn and line up a little upwind */brg=Math.atan2(tx-b.x,-(ty-b.y))/RAD,e=norm(brg-b.h);
    r=helm(e,false,25);thr=.7;if(Math.hypot(tx-b.x,ty-b.y)<30||(Math.abs(b.x-tx)<14&&Math.abs(b.y-ty)<60))demo.ph='turn'}
  else if(demo.ph==='turn'){var e2=norm(180-b.h);r=helm(e2,false,15);thr=.4;if(Math.abs(e2)<8)demo.ph='stop'}
  else if(demo.ph==='stop'){thr=-.6;r=0;if(D.u<1){demo.ph='back';demo.tc=D.touches}}
  else if(demo.ph==='out'){r=0;thr=.6;if(el>demo.oe)demo.ph='in'}            /* motor out and try again */
  else if(D.touches>demo.tc+1&&D.gap>12){demo.ph='out';demo.oe=el+3}
  else{
    /* going astern, aim the stern so the crosswind drift carries it into the berth, keeping the boat almost straight */
    var ex=b.x-D.gx,wo=C.dockWind*gustAt(b.x,b.y),dw=down(),ua=Math.max(Math.abs(D.u),3),SG=108,   /* SG: stern gap where the shelter begins */
        t=Math.min(5,D.gap/ua),t1=clamp((D.gap-SG)/ua,0,t),exp=ex+dw.x*wo*(t1+.3*(t-t1)),         /* where the drift will put the stern: open water, then shelter */
        lim=D.gap<40?.2:D.gap<75?.35:.6,sd=clamp(.6*exp/ua+(b.y>QY+105?dw.x*wo/ua:0),-lim,lim),
        hd=180-Math.asin(sd)/RAD,e3=norm(hd-b.h),tg=D.gap<5?0:D.gap<50?-4:-clamp(D.gap*.13,8,13);   /* slow before the sterns enter the row of boats */
    thr=clamp(tg/14+(tg-D.u)*.15,-1,1);r=helm(e3,true,12);if(thr>0&&Math.abs(D.u)<2)r=0}
  D.thr=clamp(thr,-1,1);return r}
function pilot(){return mode==='mob'?mobPilot():mode==='moor'?moorPilot():mode==='quiz'?quizPilot():mode==='dock'?dockPilot():racePilot(b,demo,leg)}

/* ---------- right of way between the player and a rival ---------- */
function giveWay(a,p){                    /* who must keep clear: 'me' (the player) or 'them'; why: T tacking, P port/starboard, W windward */
  var ra=norm(a.h-WD.d),rp=norm(p.h-WD.d),ia=Math.abs(ra)<LIM[0],ip=Math.abs(rp)<LIM[0];
  if(ip!==ia)return {g:ip?'me':'them',why:'T'};
  if((ra>=0)!==(rp>=0))return {g:rp>=0?'me':'them',why:'P'};
  var dw=down(),ua=-(a.x*dw.x+a.y*dw.y),up=-(p.x*dw.x+p.y*dw.y);
  return {g:up>ua?'me':'them',why:'W'}}
function conflict(a,p){
  var rx=a.x-p.x,ry=a.y-p.y,d=Math.hypot(rx,ry);if(d>5*BL)return null;
  var wx=Math.sin(a.h*RAD)*a.v-Math.sin(p.h*RAD)*p.v,wy=-Math.cos(a.h*RAD)*a.v+Math.cos(p.h*RAD)*p.v,w2=wx*wx+wy*wy,tc=w2>1?-(rx*wx+ry*wy)/w2:0;
  if(d<1.4*BL||(tc>0&&tc<3&&Math.hypot(rx+wx*tc,ry+wy*tc)<1.3*BL))return giveWay(a,p);
  return null}
function avoid(o,why,base){            /* port tack bears away (not past a broad reach); windward boat luffs, but not into the no-go zone; a tacking boat finishes its tack */
  var r=norm(o.h-WD.d);return why==='P'?(Math.abs(r)>140?base:r>=0?1:-1):why==='W'&&Math.abs(r)>LIM[1]+4?(r>=0?-1:1):base}

/* ---------- physics ---------- */
function sailStep(o,inp,spill,dt,k){
  o.h=norm(o.h+inp*78*dt*(.5+.5*Math.min(1,o.v/(VMAX*.5))));
  var rel=norm(o.h-WD.d),twa=Math.abs(rel),eff=o.man?trimEff(twa,o.sa):1,
      sp=spill?clamp((150-twa)/50,0,1):0,target=polar(twa)*VMAX*C.strong*gustAt(o.x,o.y)*eff*(1-sp)*(k||1);
  o.eff=eff;o.flap=sp>.5||(o.man&&eff<.25&&o.sa>optSa(twa));
  o.v+=(target-o.v)*dt/(target<o.v?1.5:1.3);
  var dw=down(),lee=C.lee*(1-Math.min(1,o.v/20));
  var cw=mode==='mob'?0:1;                         /* man overboard is drawn relative to the water: the current moves the boat and the person alike */
  o.x+=(Math.sin(o.h*RAD)*o.v+cur.x*cw+dw.x*lee)*dt;o.y+=(-Math.cos(o.h*RAD)*o.v+cur.y*cw+dw.y*lee)*dt;
  if(mode==='quiz'){var wr=false;if(o.x<-20){o.x+=W+40;wr=true}if(o.x>W+20){o.x-=W+40;wr=true}if(o.y<-20){o.y+=H+40;wr=true}if(o.y>H+20){o.y-=H+40;wr=true}if(wr)o.trail=[]}
  else if(o.x<16||o.x>W-16||o.y<30||o.y>H-16){    /* the edge only slows a boat sailing into it, not one pushed there by drift */
    var sx=Math.sin(o.h*RAD),sy=-Math.cos(o.h*RAD);
    if((o.x<16&&sx<0)||(o.x>W-16&&sx>0)||(o.y<30&&sy<0)||(o.y>H-16&&sy>0))o.v*=.9;
    o.x=clamp(o.x,16,W-16);o.y=clamp(o.y,30,H-16)}
  var r0=o.rel,evk=null;o.rel=rel;
  if(r0!=null&&(r0>=0)!==(rel>=0)){                 /* the bow crossed the wind (tack) or the stern did (gybe) */
    if(Math.abs(r0)<90&&twa<90)evk='evT';else if(Math.abs(r0)>90&&twa>90)evk=inp?'evG':'evA'}
  return evk}
function legStep(o,px,py,l){
  if(l===0&&py>SL.y&&o.y<=SL.y&&o.x>SL.x0&&o.x<SL.x1)return 1;
  if(l===1&&o.y<WM.y&&o.y>WM.y-170&&px>WM.x&&o.x<=WM.x)return 2;
  if(l===2&&o.y>LM.y&&o.y<LM.y+170&&px<LM.x&&o.x>=LM.x)return 3;
  if(l===3&&py>FL.y&&o.y<=FL.y&&o.x>FL.x0&&o.x<FL.x1)return 4;
  return l}
function fmt(t){return t.toFixed(1)+' s'}
function done(res,k,l2){st='done';demo=null;ev=null;q=[];call={k:k,t:1e9,d:1e9+1,l2:l2};if(mob)mob.res=res;if(moor)moor.res=res;if(dock)dock.res=res}

function step(dt){
  gt+=dt;windUpdate(dt);
  var dw=down();
  var cw=mode==='mob'?0:1;
  for(var i=0;i<streak.length;i++){var k=streak[i];k.x+=(dw.x*70+cur.x*cw)*dt;k.y+=(dw.y*70+cur.y*cw)*dt;
    if(k.y>H+20)k.y=-20;else if(k.y<-20)k.y=H+20;if(k.x>W+20)k.x=-20;else if(k.x<-20)k.x=W+20}
  if(row&&(row.t-=dt)<=0)row=null;
  if(st!=='run')return;
  el+=dt;
  if(mode==='dock'){dockStep(dt);return}
  var S_=S(),px=b.x,py=b.y,twa0=Math.abs(norm(b.h-WD.d)),input;
  /* right of way first, so the boats can react this frame */
  var conf=[];
  rivals.forEach(function(a){var c=a.done?null:conflict(a,b);conf.push(c);
    if(c){if(c.g==='me'){if(a.sc<=0){a.shout={k:c.why==='P'?'shS':'shW',t:1.4};a.sc=4}}
      row={k:c.g==='me'?(c.why==='P'?'giveP':c.why==='W'?'giveW':'giveT'):'stand',t:1.5}}});
  input=demo?pilot():(turn||((keys.r?1:0)-(keys.l?1:0)));
  if(demo&&mode==='race'){var inp0=input;conf.forEach(function(c){if(c&&c.g==='me')input=avoid(b,c.why,inp0)})}
  var spillOn=(mode==='mob'||mode==='moor')&&(demo?demo.ease:(keys.sp||held.spill||(!manual&&keys.dn)));
  if(b.man){if(demo)b.sa=demo.ease?88:optSa(twa0);else b.sa=clamp(b.sa+(((keys.dn||held.out)?1:0)-((keys.u||held['in'])?1:0))*45*dt,5,88)}
  b.easing=spillOn;
  var evk=sailStep(b,input,spillOn,dt,1),twa=Math.abs(b.rel);
  if(evk){if(evk==='evT')tacks++;else gybes++;ev={k:evk,t:1.8};call={k:evk,t:1.3,d:1.3};q=[];told=null;pend=null;
    if(pen){if(evk==='evT')pen.t=1;else pen.g=1;if(pen.t&&pen.g){pen=null;call={k:'evPd',t:1.6,d:1.6};ev={k:'evPd',t:1.6}}}}
  if(ev&&(ev.t-=dt)<=0)ev=null;
  /* course call: the new point of sail and tack, once it has held for a moment */
  if(mode!=='quiz'||lvl===0){
    var sc=sector(twa),key=sc===0?'0':sc+(b.rel>=0?'p':'s');
    if(key!==told){if(!pend||pend.key!==key)pend={key:key,t:0};pend.t+=dt;
      if(pend.t>.4){told=key;pend=null;var c={sec:sc,side:b.rel>=0?1:-1,t:2,d:2};if(call&&call.k)q=[c];else call=c}}
    else pend=null}
  if(call&&(call.t-=dt)<=0)call=q.shift()||null;
  b.turning=Math.abs(input)>.3?(twa<twa0?'luff':twa>twa0?'bear':b.turning):null;
  b.trail.push([b.x,b.y]);if(b.trail.length>(mode==='race'?90:1500))b.trail.shift();
  if(mode==='race')raceStep(dt,px,py,conf);
  else if(mode==='mob')mobStep(dt);
  else if(mode==='moor')moorStep();
  else quizStep(dt);
}
function raceStep(dt,px,py,conf){
  var nl=legStep(b,px,py,leg);if(nl===4&&pen)nl=3;
  if(nl!==leg){if(nl===1)t0=el;leg=nl;
    if(leg===4){tEnd=el-t0;setBest(tEnd);var place=1+rivals.filter(function(a){return a.done}).length;
      done('ok','evF',fmt(tEnd)+(rivals.length?' · '+S().place[place-1]:''))}}
  rivals.forEach(function(a,i){
    a.hc-=dt;a.sc-=dt;if(a.shout&&(a.shout.t-=dt)<=0)a.shout=null;
    var ax=a.x,ay=a.y,inp=0;
    if(a.done){a.v*=Math.max(0,1-dt*.8);return}
    inp=racePilot(a,a.ps,a.leg);var c=conf[i];
    if(c&&c.g==='them')inp=avoid(a,c.why,inp);else if(c&&c.g==='me')inp=0;
    sailStep(a,inp,false,dt,a.k);
    a.trail.push([a.x,a.y]);if(a.trail.length>60)a.trail.shift();
    a.leg=legStep(a,ax,ay,a.leg);if(a.leg===4){a.done=true}
    var d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<.85*BL&&a.hc<=0){a.hc=2.5;var g=giveWay(a,b);b.v*=.4;a.v*=.4;
      var ux=(b.x-a.x)/(d||1),uy=(b.y-a.y)/(d||1);b.x+=ux*4;b.y+=uy*4;a.x-=ux*4;a.y-=uy*4;
      if(g.g==='me'&&!demo&&!pen&&st==='run'){pen={t:0,g:0};call={k:'evP',t:1.8,d:1.8};ev={k:'evP',t:1.8}}}})}
function throwBuoy(){
  if(mode!=='mob'||st!=='run'||!mob.fell||mob.buoy)return;
  var dxp=mob.x-b.x,dyp=mob.y-b.y,d=Math.hypot(dxp,dyp)||1,r=Math.min(d,1.3*BL),e=(Math.random()-.5)*10,
      ux=dxp/d,uy=dyp/d;
  mob.buoy={x:b.x+ux*r-uy*e,y:b.y+uy*r+ux*e};
  if(Math.hypot(mob.buoy.x-mob.x,mob.buoy.y-mob.y)<18)mob.has=true;
  call={k:'evB',t:1.2,d:1.2};q=[]}
function mobStep(dt){
  if(!mob.fell){
    if(el>=mob.fall&&b.v>20){
      mob.fell=true;mob.t=el;mob.x=mob.fx=b.x-Math.sin(b.h*RAD)*16;mob.y=mob.fy=b.y+Math.cos(b.h*RAD)*16;t0=el;
      ev={k:'evM',t:2.2};call={k:'evM',t:2.2,d:2.2};q=[];told=null;pend=null}
    return}
  var dw=down(),mx=dw.x*3*dt,my=dw.y*3*dt;          /* the person drifts a little with the wind; the plotter mark stays put on the ground, so it slides against the current */
  mob.fx-=cur.x*dt;mob.fy-=cur.y*dt;
  mob.x=clamp(mob.x+mx,20,W-20);mob.y=clamp(mob.y+my,40,H-20);
  if(mob.buoy){if(mob.has){mob.buoy.x=mob.x+7;mob.buoy.y=mob.y+3}else{mob.buoy.x+=mx;mob.buoy.y+=my;if(Math.hypot(mob.buoy.x-mob.x,mob.buoy.y-mob.y)<18)mob.has=true}}
  var dm=Math.hypot(b.x-mob.x,b.y-mob.y);mob.far=Math.max(mob.far,dm);
  if(!mob.armed&&dm>MR+10)mob.armed=true;
  if(mob.armed){
    if(dm<15&&b.v>18)done('hit','evX');
    else if(dm<MR&&b.v<4){tEnd=el-t0+(mob.has?0:5);setBest(tEnd);done('ok','evR',fmt(tEnd)+(mob.has?'':' (+5 s)'))}}}
function moorD(){return Math.hypot(b.x+Math.sin(b.h*RAD)*19-moor.x,b.y-Math.cos(b.h*RAD)*19-moor.y)}
function moorStep(){
  var d=moorD();moor.d=d;
  if(d<10&&b.v>18)done('hit','evHit');
  else if(d<moor.tol&&b.v<4){tEnd=el-t0;setBest(tEnd);done('ok','evMo',fmt(tEnd))}}
function quizStep(dt){
  var r=b.rel,sc=sector(Math.abs(r)),t=quiz.tgt,ok=sc===t.sec&&(sc===0||(r>=0?1:-1)===t.side);
  if(!ok){quiz.hold=0;return}
  quiz.hold+=dt;
  if(quiz.hold>=1){quiz.score++;quiz.hold=0;
    if(quiz.score>=10){tEnd=el-t0;setBest(tEnd);done('ok','evF',fmt(tEnd))}
    else{quiz.tgt=newTarget();call={k:'evOK',t:1,d:1};q=[]}}}
function shelter(){return b.y<QY+105?.3:1}            /* the moored boats shelter the last metres from the wind */
/* hull as three circles along the centreline, for contact in the harbour */
function hull(o){var sx=Math.sin(o.h*RAD),sy=-Math.cos(o.h*RAD);return [[o.x+sx*13,o.y+sy*13],[o.x,o.y],[o.x-sx*10,o.y-sy*10]]}
function dockStep(dt){
  var D=dock,cmd=demo?pilot():(turn||((keys.r?1:0)-(keys.l?1:0)));
  D.rud+=clamp(cmd-D.rud,-2*dt,2*dt);var inp=D.rud;                 /* the wheel takes time to turn: half a second from centre to full lock */
  if(!demo){if(keys.u||held.ahead)D.thr=Math.min(1,D.thr+.9*dt);if(keys.dn||held.astern)D.thr=Math.max(-1,D.thr-.9*dt)}
  var tg=D.thr>=0?D.thr*22:D.thr*14;D.u+=(tg-D.u)*dt/2.2;
  var w=inp*(2.4*D.u+28*Math.max(0,D.thr));                     /* the rudder needs water flowing past it; going ahead the propeller blows on it */
  D.walk=D.thr<-.05&&Math.abs(D.u)<10;
  if(D.thr<0)w+=16*(-D.thr)*(1-Math.min(1,Math.abs(D.u)/14));     /* prop walk: going astern the stern kicks to port */
  var ws=C.dockWind*gustAt(b.x,b.y)*shelter(),dw=down();
  if(ws){var dh=norm(WD.d+180-b.h);w+=ws*1.6*(1-Math.min(1,Math.abs(D.u)/10))*(dh>0?1:-1)*Math.min(1,Math.abs(dh)/30)}  /* the bow blows off downwind */
  D.w=w;b.h=norm(b.h+w*dt);
  b.x+=(Math.sin(b.h*RAD)*D.u+dw.x*ws)*dt;b.y+=(-Math.cos(b.h*RAD)*D.u+dw.y*ws)*dt;
  b.x=clamp(b.x,20,W-20);b.y=Math.min(b.y,H-20);
  b.v=Math.abs(D.u);b.rud=inp;b.turning=null;
  b.trail.push([b.x,b.y]);if(b.trail.length>1500)b.trail.shift();
  if(ev&&(ev.t-=dt)<=0)ev=null;if(call&&(call.t-=dt)<=0)call=null;
  D.cool-=dt;
  var P=hull(b),hit=null,push=[0,0];
  P.forEach(function(p){if(p[1]-7<QY){hit=hit||'quay';push[1]+=QY+7-p[1]}
    D.slots.forEach(function(s){hull(s).forEach(function(r){var d=Math.hypot(p[0]-r[0],p[1]-r[1]);if(d<14){hit=hit||'boat';var k=(14-d)/(d||1);push[0]+=(p[0]-r[0])*k;push[1]+=(p[1]-r[1])*k}})})});
  var sx=b.x-Math.sin(b.h*RAD)*10,sy=b.y+Math.cos(b.h*RAD)*10;D.gap=Math.max(0,sy-7-QY);
  if(hit){
    if(Math.abs(D.u)>(hit==='quay'?5:6)){done(hit,'evQ');return}
    b.x+=push[0];b.y+=push[1];D.u*=-.2;
    if(D.cool<=0){D.cool=1;D.touches++;call={k:'evTouch',t:1,d:1}}}
  if(D.gap<10&&Math.abs(sx-D.gx)<D.tol&&Math.abs(norm(b.h-180))<20&&Math.abs(D.u)<4){
    tEnd=el-t0+3*D.touches;setBest(tEnd);done('ok','evD',fmt(tEnd))}}

/* ---------- drawing ---------- */
function boat(c,h,k,flap,rel,o){
  c.save();c.rotate(h*RAD);c.scale(k,k);
  c.beginPath();c.moveTo(0,-19);c.quadraticCurveTo(9,-4,7,15);c.lineTo(-7,15);c.quadraticCurveTo(-9,-4,0,-19);c.closePath();
  c.fillStyle=o&&o.col||'#15201B';c.fill();c.strokeStyle=o&&o.col&&o.col.charAt(1)>'C'?'#55635C':'#F1F3EE';c.lineWidth=1.2;c.stroke();
  if(o&&o.nosail){c.beginPath();c.arc(0,-5,2,0,7);c.fillStyle='#55635C';c.fill();
    if(o.rud!=null){c.beginPath();c.moveTo(0,15);c.lineTo(o.rud*7,22);c.strokeStyle='#B4772A';c.lineWidth=2.4;c.stroke()}
    c.restore();return}
  var twa=Math.abs(rel),sd=rel>=0?1:-1,ang=o&&o.man?o.sa:Math.max(10,Math.min(88,twa*.5)),
      a=flap?Math.sin(performance.now()/90)*7+(o&&o.man?sd*Math.min(ang,twa)*.3:0):sd*ang,
      ex=Math.sin(a*RAD)*23,ey=-5+Math.cos(a*RAD)*23,bulge=flap?0:sd*7;
  c.beginPath();c.moveTo(0,-5);c.quadraticCurveTo(ex/2+bulge*Math.cos(a*RAD),(-5+ey)/2-bulge*Math.sin(a*RAD),ex,ey);
  c.strokeStyle='#fff';c.lineWidth=3.2;c.lineCap='round';c.stroke();c.strokeStyle='#B4772A';c.lineWidth=1;c.stroke();
  c.restore()}
function label(c,s,x,y,al,col,fs,wt){c.font=(wt||600)+' '+(fs||13)+'px Archivo,Arial,sans-serif';c.textAlign=al||'center';c.fillStyle=col||'#15201B';c.fillText(s,x,y)}
function mark(x,y,on){cx.beginPath();cx.arc(x,y,on?9:7,0,7);cx.fillStyle=on?'#E0A552':'#B4772A';cx.fill();cx.strokeStyle='#15201B';cx.lineWidth=1.5;cx.stroke();
  if(on){cx.beginPath();cx.arc(x,y,16+Math.sin(performance.now()/260)*3,0,7);cx.strokeStyle='rgba(180,119,42,.55)';cx.lineWidth=2;cx.stroke()}}
function line(x0,x1,y,on,txt){cx.setLineDash([7,6]);cx.beginPath();cx.moveTo(x0,y);cx.lineTo(x1,y);cx.strokeStyle=on?'#0D4636':'rgba(13,70,54,.3)';cx.lineWidth=on?2.5:1.5;cx.stroke();cx.setLineDash([]);
  if(txt)label(cx,txt,x1+14,y+5,'left',on?'#0D4636':'rgba(13,70,54,.55)',fsz())}
function fsz(){return Math.max(13,Math.min(26,11.5/scale))}
function arrow(c,x,y,deg,col,s){c.save();c.translate(x,y);c.rotate(deg*RAD);c.scale(s||1,s||1);c.beginPath();c.moveTo(0,-8);c.lineTo(6,2);c.lineTo(2,2);c.lineTo(2,8);c.lineTo(-2,8);c.lineTo(-2,2);c.lineTo(-6,2);c.closePath();c.fillStyle=col;c.fill();c.restore()}
function head2(c,x,y,deg){c.save();c.translate(x,y);c.rotate(deg*RAD);c.beginPath();c.moveTo(0,-7);c.lineTo(5,3);c.lineTo(-5,3);c.closePath();c.fillStyle='rgba(180,119,42,.9)';c.fill();c.restore()}
function arcArrow(ox,oy,r,th){var t=th*RAD;head2(cx,ox+r*Math.cos(t),oy+r*Math.sin(t),th)}
function person(x,y,k){
  var t=performance.now()/1000,w=Math.sin(t*7)*.45;
  cx.save();cx.translate(x,y);cx.strokeStyle='#fff';cx.lineWidth=1.5;
  for(var i=0;i<2;i++){var r=(t*.7+i*.5)%1;cx.globalAlpha=(1-r)*.9;cx.beginPath();cx.arc(0,0,(7+r*16)*k,0,7);cx.stroke()}
  cx.globalAlpha=1;cx.scale(k,k);
  cx.strokeStyle='#E8742C';cx.lineWidth=2.6;cx.lineCap='round';cx.beginPath();
  cx.moveTo(-4,0);cx.lineTo(-4-7*Math.cos(.9+w),-7*Math.sin(.9+w));cx.moveTo(4,0);cx.lineTo(4+7*Math.cos(.9-w),-7*Math.sin(.9-w));cx.stroke();
  cx.beginPath();cx.ellipse(0,1,5.5,4.5,0,0,7);cx.fillStyle='#E8742C';cx.fill();cx.strokeStyle='#15201B';cx.lineWidth=1;cx.stroke();
  cx.beginPath();cx.arc(0,-1,3,0,7);cx.fillStyle='#E9C29B';cx.fill();cx.stroke();cx.restore()}
function lifebuoy(x,y,k){cx.save();cx.translate(x,y);cx.scale(k,k);cx.lineWidth=3.4;
  for(var i=0;i<4;i++){cx.beginPath();cx.arc(0,0,5.5,i*Math.PI/2,(i+1)*Math.PI/2);cx.strokeStyle=i%2?'#fff':'#D9452B';cx.stroke()}cx.restore()}
function mooring(x,y,k){cx.save();cx.translate(x,y);cx.scale(k,k);cx.beginPath();cx.arc(0,0,6.5,0,7);cx.fillStyle='#E8742C';cx.fill();cx.strokeStyle='#15201B';cx.lineWidth=1.3;cx.stroke();
  cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(6,8,2,14);cx.strokeStyle='#F1F3EE';cx.lineWidth=1.6;cx.stroke();cx.restore()}

function draw(){
  var S_=S(),f=fsz(),race=mode==='race',bk=Math.max(1,Math.min(1.9,.82/scale)),rel=norm(b.h-WD.d),twa=Math.abs(rel),irons=twa<LIM[0]&&mode!=='dock',dw=down(),dm=null;
  cx.fillStyle=mode==='dock'?'#D3E2E6':'#DCE8EA';cx.fillRect(0,0,W,H);
  gusts.forEach(function(p){var g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,'rgba(13,70,54,.17)');g.addColorStop(1,'rgba(13,70,54,0)');cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});
  if(mode!=='dock'||C.dockWind){
    cx.strokeStyle='rgba(13,70,54,.16)';cx.lineWidth=1.5;cx.beginPath();
    streak.forEach(function(k){cx.moveTo(k.x,k.y);cx.lineTo(k.x+dw.x*k.l,k.y+dw.y*k.l)});cx.stroke()}
  /* wind and current indicators */
  if(mode!=='dock'||C.dockWind){
    var wx=mode==='dock'?W-90:W/2,wy=mode==='dock'?H-26:f+6;
    cx.font='700 '+f+'px Archivo,Arial,sans-serif';var lw=cx.measureText(S_.wind).width;
    label(cx,S_.wind,wx,wy,'center','#0D4636',f,700);arrow(cx,wx-lw/2-14,wy-f*.35,WD.d+180,'#0D4636',.9);arrow(cx,wx+lw/2+14,wy-f*.35,WD.d+180,'#0D4636',.9);
    if(WD.amp&&mode!=='dock'){var sh=Math.round(norm(WD.d-WD.base));label(cx,(sh>0?'+':'')+sh+'°',wx+lw/2+30,wy,'left','#55635C',f*.85)}}
  if(cur.x||cur.y){var ca=Math.atan2(cur.x,-cur.y)/RAD;label(cx,S_.current,W-40,H-12,'right','#24508A',f*.85);arrow(cx,W-24,H-12-f*.3,ca,'#24508A',.9)}
  if(mode!=='dock'){label(cx,S_.windward,14,f+6,'left','#55635C',f*.85);label(cx,S_.leeward,14,H-12,'left','#55635C',f*.85)}
  if(race){
    line(SL.x0,SL.x1,SL.y,leg===0,S_.start);
    cx.fillStyle='#55635C';cx.fillRect(SL.x1-6,SL.y-6,12,12);cx.beginPath();cx.arc(SL.x0,SL.y,5,0,7);cx.fill();
    line(FL.x0,FL.x1,FL.y,leg===3,leg>=3?S_.finish:'');cx.fillStyle='#55635C';cx.fillRect(FL.x1-6,FL.y-6,12,12);
    mark(WM.x,WM.y,leg===1);mark(LM.x,LM.y,leg===2);
    label(cx,S_.wm,WM.x-18,WM.y+5,'right','#15201B',f);label(cx,S_.lm,LM.x+18,LM.y+5,'left','#15201B',f);
    /* rounding hints: leave both marks to port */
    cx.strokeStyle='rgba(180,119,42,.8)';cx.lineWidth=2;
    if(leg===1){cx.beginPath();cx.arc(WM.x,WM.y,30,20*RAD,-200*RAD,true);cx.stroke();arcArrow(WM.x,WM.y,30,20);arcArrow(WM.x,WM.y,30,-90)}
    if(leg===2){cx.beginPath();cx.arc(LM.x,LM.y,30,200*RAD,-20*RAD,true);cx.stroke();arcArrow(LM.x,LM.y,30,200);arcArrow(LM.x,LM.y,30,90)}}
  if(mode==='dock')drawHarbour(S_,f);
  if(mode==='moor'){
    moor.d=moorD();var ok=moor.d<moor.tol;cx.setLineDash([5,5]);cx.beginPath();cx.arc(moor.x,moor.y,moor.tol,0,7);cx.strokeStyle=moor.res==='hit'?'#C2453B':ok?'#0D4636':'rgba(194,69,59,.8)';cx.lineWidth=2;cx.stroke();cx.setLineDash([]);
    mooring(moor.x,moor.y,bk)}
  if(b.trail.length>1){cx.beginPath();cx.moveTo(b.trail[0][0],b.trail[0][1]);
    for(var i=1;i<b.trail.length;i++){var p=b.trail[i],pp=b.trail[i-1];if(Math.abs(p[0]-pp[0])+Math.abs(p[1]-pp[1])>60)cx.moveTo(p[0],p[1]);else cx.lineTo(p[0],p[1])}
    cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=2;cx.stroke()}
  if(mob&&mob.fell){
    dm=Math.hypot(b.x-mob.x,b.y-mob.y);
    var vis=!C.hide||mob.res||(el*1)%3.2<2.1,okc=dm<MR,col=mob.res==='hit'?'#C2453B':okc?'#0D4636':'#C2453B';
    /* the plotter's MOB mark is where they fell; a dotted line shows how far current and wind have carried them from it */
    var dv=Math.hypot(mob.x-mob.fx,mob.y-mob.fy),mc=cur.x||cur.y?'#24508A':'#55635C';
    if(dv>.6*BL){cx.setLineDash([2,4]);cx.beginPath();cx.moveTo(mob.fx,mob.fy);cx.lineTo(mob.x,mob.y);cx.strokeStyle=mc;cx.lineWidth=1.5;cx.stroke();cx.setLineDash([]);
}
    cx.strokeStyle='#55635C';cx.lineWidth=2;cx.beginPath();cx.moveTo(mob.fx-5,mob.fy-5);cx.lineTo(mob.fx+5,mob.fy+5);cx.moveTo(mob.fx+5,mob.fy-5);cx.lineTo(mob.fx-5,mob.fy+5);cx.stroke();
    var ral=mob.fx>W-240,lx=ral?mob.fx-9:mob.fx+9;
    label(cx,'MOB',lx,mob.fy-8,ral?'right':'left','#55635C',f*.8,800);label(cx,S_.mobMark,lx,mob.fy-8+f*.85,ral?'right':'left','#55635C',f*.68);
    if(dv>.6*BL)label(cx,(cur.x||cur.y?S_.driftCur:S_.driftWind)+': '+(dv/BL).toFixed(1)+' '+S_.bl,lx,mob.fy-8+f*1.65,ral?'right':'left',mc,f*.68);
    if(vis){cx.setLineDash([6,6]);cx.beginPath();cx.arc(mob.x,mob.y,MR,0,7);cx.strokeStyle=col;cx.lineWidth=2;cx.stroke();cx.setLineDash([])}
    if(!mob.res){cx.setLineDash([6,6]);cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(mob.x,mob.y);cx.strokeStyle='rgba(194,69,59,.4)';cx.lineWidth=1.2;cx.stroke();cx.setLineDash([])}  /* the crew keeps pointing */
    if(mob.buoy&&(vis||!mob.has))lifebuoy(mob.buoy.x,mob.buoy.y,bk);
    if(vis)person(mob.x,mob.y,bk)}
  rivals.forEach(function(a){
    if(a.trail.length>1){cx.beginPath();cx.moveTo(a.trail[0][0],a.trail[0][1]);a.trail.forEach(function(p){cx.lineTo(p[0],p[1])});cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=1.5;cx.stroke()}
    cx.save();cx.globalAlpha=a.done?.5:1;cx.translate(a.x,a.y);boat(cx,a.h,bk,Math.abs(a.rel)<LIM[0],a.rel,a);cx.restore();
    if(a.shout)tag(a.x,a.y-26*bk,S_[a.shout.k],'#fff','#8A2F28')});
  cx.save();cx.translate(b.x,b.y);boat(cx,b.h,mode==='dock'?1:bk,irons||b.flap,rel,mode==='dock'?{nosail:true,rud:b.rud||0}:b);cx.restore();
  balloon(mode==='dock'?1:bk);
  drawDial(S_,rel,twa,irons);
  hud(S_,rel,twa,irons,dm)}
function tag(x,y,s,fg,bg){var f=fsz()*.85;cx.font='800 '+f+'px Archivo,Arial,sans-serif';var w=cx.measureText(s).width+12;
  cx.fillStyle=bg;cx.beginPath();cx.rect(x-w/2,y-f,w,f*1.45);cx.fill();label(cx,s,x,y+f*.2,'center',fg,f,800)}
function drawHarbour(S_,f){
  var D=dock;
  cx.fillStyle='#C9C1AE';cx.fillRect(0,0,W,QY);cx.fillStyle='#A99F88';cx.fillRect(0,QY-5,W,5);
  cx.strokeStyle='rgba(85,99,92,.25)';cx.lineWidth=1;cx.beginPath();for(var x=0;x<W;x+=46){cx.moveTo(x,0);cx.lineTo(x,QY-5)}cx.stroke();
  label(cx,S_.quay,14,f+4,'left','#55635C',f*.85);
  cx.fillStyle='rgba(79,192,141,.28)';cx.fillRect(D.gx-D.tol-8,QY,2*(D.tol+8),40);
  cx.setLineDash([5,4]);cx.strokeStyle='#0D4636';cx.lineWidth=1.5;cx.strokeRect(D.gx-D.tol-8,QY,2*(D.tol+8),40);cx.setLineDash([]);
  D.slots.forEach(function(s){cx.strokeStyle='#55635C';cx.lineWidth=1;cx.beginPath();cx.moveTo(s.x-5,QY+4);cx.lineTo(s.x-9,QY);cx.moveTo(s.x+5,QY+4);cx.lineTo(s.x+9,QY);cx.stroke();
    cx.save();cx.translate(s.x,s.y);boat(cx,s.h,1,false,0,{col:s.col,nosail:true});cx.restore()})}
function drawDial(S_,rel,twa,irons){
  dx.clearRect(0,0,200,200);
  var C0=100,R=84;
  if(mode==='dock'){                                  /* throttle lever and rudder */
    var D=dock;dx.fillStyle='#082E24';dx.fillRect(40,20,26,160);dx.strokeStyle='#14573F';dx.lineWidth=2;dx.strokeRect(40,20,26,160);
    dx.fillStyle='#4FC08D';var yy=100-D.thr*72;dx.fillRect(34,yy-6,38,12);
    label(dx,S_.ahead,80,30,'left','#9FB7AA',12);label(dx,S_.neutral,80,104,'left','#9FB7AA',12);label(dx,S_.astern,80,178,'left','#9FB7AA',12);
    dx.strokeStyle='#9FB7AA';dx.beginPath();dx.moveTo(36,100);dx.lineTo(70,100);dx.stroke();
    if(C.dockWind){arrow(dx,160,40,WD.d+180,'#E0A552',1.4);label(dx,S_.wind,160,72,'center','#9FB7AA',11)}
    return}
  var sec=sector(twa),sd=rel>=0?1:-1,ed=[0].concat(LIM,[180]),showCur=mode!=='quiz'||lvl===0,tg=mode==='quiz'&&lvl===0&&quiz?quiz.tgt:null;
  for(var i=0;i<6;i++)for(var s=-1;s<=1;s+=2){
    var a0=(s>0?ed[i]:-ed[i+1])-90,a1=(s>0?ed[i+1]:-ed[i])-90;
    dx.beginPath();dx.moveTo(C0,C0+6);dx.arc(C0,C0+6,R,a0*RAD,a1*RAD);dx.closePath();
    dx.fillStyle=(showCur&&i===sec&&s===sd)?'#E0A552':i===0?'#1E2C26':i%2?'#14573F':'#0F4A38';dx.fill();dx.strokeStyle='#082E24';dx.lineWidth=1.5;dx.stroke();
    if(tg&&i===tg.sec&&(i===0||s===tg.side)){dx.strokeStyle='#fff';dx.lineWidth=3;dx.setLineDash([5,4]);dx.stroke();dx.setLineDash([])}}
  dx.beginPath();dx.arc(C0,C0+6,30,0,7);dx.fillStyle='#082E24';dx.fill();
  dx.save();dx.translate(C0,C0+6);boat(dx,rel,1.25,irons||b.flap,rel,b.man?b:null);
  dx.rotate(rel*RAD);dx.fillStyle='#E0564F';dx.beginPath();dx.arc(-12,2,3.2,0,7);dx.fill();dx.fillStyle='#4FC08D';dx.beginPath();dx.arc(12,2,3.2,0,7);dx.fill();dx.restore();
  label(dx,'↓ '+S_.wind,C0,13,'center','#9FB7AA',11.5)}
function hud(S_,rel,twa,irons,dm){
  var sec=sector(twa),man=ev?S_[ev.k]:b.easing&&st==='run'?S_.ease:b.turning?S_[b.turning]:S_.none,t=tEnd!=null?tEnd:t0!=null?el-t0:0,bb=getBest(),kn=(b.v/VMAX*7).toFixed(1)+' '+S_.kn;
  head('time',S_.hTime);head('best',S_.hBest);head('next',S_.hNext);
  put('time',fmt(t));put('best',bb!=null?fmt(bb):'—');
  if(mode==='dock'){var D=dock;
    head('a',S_.hEng);head('b',S_.hSpd);head('c',S_.hMan);head('d',S_.hDock);
    put('a',Math.abs(D.thr)<.05?S_.neutral:(D.thr>0?S_.ahead:S_.astern)+' '+Math.round(Math.abs(D.thr)*100)+'%');
    put('b',Math.abs(D.u)<.3?'0.0 '+S_.kn:(Math.abs(D.u)/VMAX*7).toFixed(1)+' '+S_.kn+' '+(D.u>0?S_.ahead:S_.astern).toLowerCase());
    put('c',ev?S_[ev.k]:D.walk&&st==='run'?S_.pw:b.rud<-.15?S_.rudP:b.rud>.15?S_.rudS:S_.none);
    put('d',(D.gap/BL).toFixed(1)+' '+S_.bl+(D.touches?' · '+D.touches+' '+(D.touches>1?S_.touches:S_.touch):''));
    put('next',S_.dock[st==='idle'?0:D.res==='ok'?4:D.res==='quay'?5:D.res==='boat'?6:D.gap<25?3:D.u<-.5||Math.abs(norm(b.h-180))<25?2:1].replace('{t}',fmt(t)))}
  else if(mode==='quiz'){
    head('a',S_.hTarget);head('b',S_.hNow);head('c',S_.hMan);head('d',S_.hScore);
    put('a',st==='idle'?'—':tgtName(S_,quiz.tgt));
    put('b',lvl===0?S_.pos[sec]+(sec?' · '+tackName(S_,rel):''):'?');
    put('c',ev?S_[ev.k]:quiz.hold>0?S_.holdIt:man);put('d',quiz.score+' / 10');
    put('next',st==='idle'?S_.quiz[0]:st==='done'?S_.quiz[2].replace('{t}',fmt(t)):S_.quiz[1].replace('{q}',tgtName(S_,quiz.tgt)))}
  else{
    head('a',S_.hPos);head('b',S_.hTack);head('c',S_.hMan);
    put('a',S_.pos[sec]);put('b',irons?'—':tackName(S_,rel));put('c',man);
    if(mode==='race'){head('d',S_.hCnt);put('d',tacks+' / '+gybes);
      put('next',pen?S_.pen:row&&st==='run'?S_[row.k]:S_.steps[leg])}
    else if(mode==='mob'){head('d',S_.hCntMob);put('d',(dm!=null?(dm/BL).toFixed(1)+' '+S_.bl+' · ':'')+kn);
      var ix=st==='idle'?0:!mob.fell?1:mob.res==='ok'?5:mob.res==='hit'?6:!mob.armed||dm>3*MR?2:twa>110?3:4;
      put('next',(ix===2&&meth?S_.mobQS:S_.mob[ix]).replace('{f}',(mob.far/BL).toFixed(1))+(ix===5&&!mob.has?S_.noBuoy:''))}
    else{head('d',S_.hCntMoor);put('d',(moor.d/BL).toFixed(1)+' '+S_.bl+' · '+kn);
      put('next',S_.moor[st==='idle'?0:moor.res==='ok'?4:moor.res==='hit'?5:moor.d>4*BL?1:twa>110?2:3].replace('{t}',fmt(t)))}}
  V.c.classList.toggle('ev',!!ev);
  var tr=b.man&&mode!=='dock';root.classList.toggle('sg-trimmed',tr);
  if(tr){head('e',S_.hTrim);var o=optSa(twa),e=b.sa-o;put('e',b.eff<.3&&e>0?S_.trimIn:e>8?S_.trimIn2:e<-8?S_.trimOut:S_.trimOk)}
  /* texts that follow the language or the mode */
  var hk={race:'hint',mob:'hintMob',moor:'hintMoor',dock:'hintDock',quiz:'hintQuiz'}[mode],
      hs=S_[hk]+' '+S_.lvTxt[mode][lvl]+(tr?' '+S_.hintTrim:'');if(hintP.textContent!==hs)hintP.textContent=hs;
  if(S_!==lastLang){lastLang=S_;statics.forEach(function(n){n.textContent=S_[n.dataset.s]});$$('[data-a]').forEach(function(n){n.setAttribute('aria-label',S_[n.dataset.a])})}
  var al={race:'aria',mob:'ariaMob',moor:'ariaMoor',dock:'ariaDock',quiz:'ariaQuiz'}[mode];if(sea.getAttribute('aria-label')!==S_[al])sea.setAttribute('aria-label',S_[al]);
  var fl=isFull(),ft=fl?S_.fsx:S_.fs;if(fsB.textContent!==ft){fsB.textContent=ft;fsB.setAttribute('aria-pressed',String(fl))}
  var g=st==='idle'?S_.go:S_.again;if(go.textContent!==g)go.textContent=g;
  var dl=demo?S_.stop:S_[{race:'demo',mob:'demoMob',moor:'demoMoor',dock:'demoDock',quiz:'demoQuiz'}[mode]];if(dgo.textContent!==dl)dgo.textContent=dl;dgo.setAttribute('aria-pressed',String(!!demo))}
function balloon(k){
  if(!call||st==='idle')return;
  var S_=S(),f=fsz(),man=!!call.k,l1=man?S_[call.k]:S_.pos[call.sec],
      l2=call.l2!=null?call.l2:man||call.sec===0?'':(call.side>0?S_.tackP:S_.tackS),a=Math.min(1,call.t/.3,(call.d-call.t)/.12);
  cx.save();cx.globalAlpha=Math.max(0,a);
  cx.font='800 '+(f*1.08)+'px Archivo,Arial,sans-serif';var w=cx.measureText(l1).width;
  if(l2){cx.font='600 '+(f*.86)+'px Archivo,Arial,sans-serif';w=Math.max(w,cx.measureText(l2).width)}
  var pad=f*.7,bw=w+pad*2,bh=(l2?f*2.45:f*1.5)+pad,gap=28*k,up=b.y-gap-bh>f*2.2,
      bx=Math.max(8,Math.min(W-bw-8,b.x-bw/2)),by=up?b.y-gap-bh:b.y+gap,r=Math.min(12,bh/3),
      tx=Math.max(bx+r+8,Math.min(bx+bw-r-8,b.x)),ty=up?by+bh:by,tip=up?b.y-gap*.45:b.y+gap*.45;
  cx.beginPath();cx.moveTo(bx+r,by);cx.arcTo(bx+bw,by,bx+bw,by+bh,r);cx.arcTo(bx+bw,by+bh,bx,by+bh,r);cx.arcTo(bx,by+bh,bx,by,r);cx.arcTo(bx,by,bx+bw,by,r);cx.closePath();
  cx.moveTo(tx-8,ty);cx.lineTo(b.x,tip);cx.lineTo(tx+8,ty);cx.closePath();
  cx.fillStyle=man?'#E0A552':'#0D4636';cx.shadowColor='rgba(0,0,0,.25)';cx.shadowBlur=8;cx.shadowOffsetY=2;cx.fill();cx.shadowColor='transparent';
  cx.textAlign='center';cx.fillStyle=man?'#1b1407':'#fff';
  cx.font='800 '+(f*1.08)+'px Archivo,Arial,sans-serif';cx.fillText(l1,bx+bw/2,by+pad*.55+f*1.02);
  if(l2){cx.fillStyle=man?'#5c4410':'#E0A552';cx.font='700 '+(f*.86)+'px Archivo,Arial,sans-serif';cx.fillText(l2,bx+bw/2,by+pad*.55+f*2.12)}
  cx.restore()}

/* ---------- controls ---------- */
var last=0,seen=true;
function frame(now){var dt=Math.min(.05,(now-last)/1000||0);last=now;if(seen){step(dt);draw()}requestAnimationFrame(frame)}
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(root);
function layout(){
  root.dataset.mode=mode;
  $$('[data-mode]').forEach(function(m){m.setAttribute('aria-pressed',String(m.dataset.mode===mode))});
  $$('[data-lvl]').forEach(function(m){m.setAttribute('aria-pressed',String(+m.dataset.lvl===lvl))});
  $$('[data-meth]').forEach(function(m){m.setAttribute('aria-pressed',String(+m.dataset.meth===meth))});
  trimB.setAttribute('aria-pressed',String(manual));trimB.hidden=mode==='dock';
  root.querySelector('.sg-meth').hidden=mode!=='mob';
  var sailing=mode!=='dock',stop=mode==='mob'||mode==='moor';
  acts.spill.hidden=!(stop&&!manual);acts['in'].hidden=acts.out.hidden=!(sailing&&manual);acts.buoy.hidden=mode!=='mob';
  acts.ahead.hidden=acts.neutral.hidden=acts.astern.hidden=mode!=='dock'}
function setMode(fn){keys={};held={};turn=0;fn();reset(false);layout()}
$$('[data-mode]').forEach(function(m){m.addEventListener('click',function(){if(mode!==m.dataset.mode)setMode(function(){mode=m.dataset.mode})})});
$$('[data-lvl]').forEach(function(m){m.addEventListener('click',function(){setMode(function(){lvl=+m.dataset.lvl})})});
$$('[data-meth]').forEach(function(m){m.addEventListener('click',function(){meth=+m.dataset.meth;layout()})});
trimB.addEventListener('click',function(){setMode(function(){manual=!manual})});
go.addEventListener('click',function(){reset(true);sea.focus({preventScroll:true})});
dgo.addEventListener('click',function(){if(demo){demo=null;return}reset(true);demo={i:0,leg:0,t:-1}});
function key(e,down){
  var k=e.key,c=k==='ArrowLeft'||k==='a'||k==='A'?'l':k==='ArrowRight'||k==='d'||k==='D'?'r':null,
      extra=mode==='dock'||manual||mode==='mob'||mode==='moor';
  if(!c&&extra)c=k==='ArrowUp'||k==='w'||k==='W'?'u':k==='ArrowDown'||k==='s'||k==='S'?'dn':k===' '?'sp':null;
  if(!c&&mode==='mob'&&(k==='b'||k==='B'))c='b';
  if(!c)return;
  if(st!=='run'||!(document.activeElement===sea||root.contains(document.activeElement))){keys[c]=false;return}
  e.preventDefault();
  if(down&&c!=='b')demo=null;
  if(c==='b'){if(down)throwBuoy();return}
  if(c==='sp'&&mode==='dock'){if(down)dock.thr=0;return}
  keys[c]=down}
window.addEventListener('keydown',function(e){key(e,true)});window.addEventListener('keyup',function(e){key(e,false)});
window.addEventListener('blur',function(){keys={};held={};turn=0});
function holdBtn(bn,on,off){
  bn.addEventListener('pointerdown',function(e){e.preventDefault();on()});
  ['pointerup','pointerleave','pointercancel'].forEach(function(n){bn.addEventListener(n,off)});
  bn.addEventListener('contextmenu',function(e){e.preventDefault()})}
$$('.sg-turn').forEach(function(bn){var d=+bn.dataset.turn;holdBtn(bn,function(){demo=null;if(st==='idle')reset(true);turn=d},function(){if(turn===d)turn=0})});
['spill','in','out','ahead','astern'].forEach(function(a){holdBtn(acts[a],function(){if(st!=='run')return;demo=null;held[a]=true},function(){held[a]=false})});
acts.buoy.addEventListener('click',throwBuoy);
acts.neutral.addEventListener('click',function(){if(dock&&st==='run'){demo=null;dock.thr=0}});
/* full screen: the browser's Fullscreen API, or a fixed overlay where it is missing (iPhone) or refused */
function isFull(){return document.fullscreenElement===root||document.webkitFullscreenElement===root||root.classList.contains('sg-full')}
function resized(){size();requestAnimationFrame(size)}
function overlay(on){root.classList.toggle('sg-full',on);document.documentElement.style.overflow=on?'hidden':'';resized()}
function enterFull(){
  var f=root.requestFullscreen||root.webkitRequestFullscreen;
  if(!f)return overlay(true);
  try{var p=f.call(root);if(p&&p.catch)p.catch(function(){overlay(true)})}catch(e){overlay(true)}}
function exitFull(){
  if(root.classList.contains('sg-full'))return overlay(false);
  var x=document.exitFullscreen||document.webkitExitFullscreen;if(x)x.call(document)}
fsB.addEventListener('click',function(){if(isFull())exitFull();else enterFull();sea.focus({preventScroll:true})});
['fullscreenchange','webkitfullscreenchange'].forEach(function(n){document.addEventListener(n,resized)});
window.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('sg-full'))overlay(false)});
/* a direct link opens the game in a mode: sailing/#game-mob, #game-moor, #game-dock, #game-quiz (#game alone: regatta) */
function fromHash(){var m=/^#game-(race|mob|moor|dock|quiz)$/.exec(location.hash);if(m&&m[1]!==mode){mode=m[1];keys={};held={};turn=0;reset(false);layout()}}
window.addEventListener('hashchange',fromHash);
reset(false);fromHash();layout();size();requestAnimationFrame(frame);
window.SAILGAME={state:function(){return {mode:mode,lvl:lvl,manual:manual,st:st,leg:leg,x:b.x,y:b.y,h:b.h,v:b.v,tacks:tacks,gybes:gybes,time:tEnd,demo:!!demo,pen:!!pen,
  res:mob?mob.res:moor?moor.res:dock?dock.res:null,ph:demo&&demo.ph,dk:dock&&{rud:b.rud||0,gx:Math.round(dock.gx),gap:Math.round(dock.gap),u:+dock.u.toFixed(1),thr:+dock.thr.toFixed(2),wd:Math.round(WD.d)},buoy:mob?mob.has:null,touches:dock?dock.touches:null,score:quiz?quiz.score:null,
  rivals:rivals.map(function(a){return {leg:a.leg,done:a.done,x:Math.round(a.x),y:Math.round(a.y),h:Math.round(a.h),v:+a.v.toFixed(1)}})}}};
})();
