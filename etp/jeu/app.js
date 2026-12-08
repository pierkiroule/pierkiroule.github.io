'use strict';
const chapters=[
  {
    "title": "Le rêve d’un équipage",
    "story": "Nous venions de terminer nos 40 heures de formation. Sur le quai de Lamballe, nous avions une belle énergie et mille idées d’ateliers. Certains voulaient partir immédiatement. Une patiente partenaire nous a demandé : « Mais savons-nous qui souhaite embarquer, et pour aller où ? »",
    "question": "Pourquoi ne pas commencer directement par les ateliers que nous savons animer ?",
    "answer": [
      "Cette question nous a arrêtés net. Nous avons écouté des habitants vivant avec une maladie chronique, des professionnels et les partenaires du territoire. Nous avons découvert des besoins différents de ceux que nous imaginions, ainsi que des offres déjà existantes.",
      "Au lieu de tout lancer, nous avons choisi une première expérimentation modeste, à construire avec les personnes concernées. Nous avons aussi vérifié le cadre approprié : action éducative ciblée ou programme ETP."
    ],
    "key": "Évaluer les besoins et les ressources avant d’agir permet de choisir une offre pertinente.",
    "concept": "Diagnostic territorial · Coconstruction · Pertinence · Faisabilité",
    "weather": "calm"
  },
  {
    "title": "Le vent qui change tout",
    "story": "Une structure nous a offert une salle. Quelle chance ! Mais elle était loin de certaines communes. Nos équipiers étaient motivés, leurs agendas beaucoup moins disponibles. Le même vent qui gonflait nos voiles semblait nous éloigner de certains voyageurs.",
    "question": "Comment une opportunité peut-elle devenir une difficulté… et inversement ?",
    "answer": [
      "Nous avons activé notre radar stratégique. À bord : des forces, comme nos compétences et notre motivation, mais aussi des faiblesses, comme notre manque de temps et d’expérience. Autour de nous : des opportunités, comme la salle, et des menaces, comme les difficultés de mobilité.",
      "Nous avons croisé ces facteurs. La salle devenait intéressante si nous pouvions diversifier les lieux et partager les tâches. Nous avons décidé d’observer qui pouvait réellement accéder aux séances avant de développer l’offre."
    ],
    "key": "Le SWOT ne prédit pas la traversée. Il aide à ajuster sa stratégie en croisant facteurs internes et externes, facilitants et limitants.",
    "concept": "Radar stratégique · SWOT · Accessibilité · Ressources",
    "weather": "wind"
  },
  {
    "title": "Des voyageurs, des horizons",
    "story": "Les premiers voyageurs sont arrivés. L’un voulait comprendre sa maladie. Une autre n’osait plus sortir avec ses proches. Un troisième jonglait avec ses horaires de travail. Une quatrième disait avoir tout essayé. Nous avions préparé le même parcours pour tous.",
    "question": "Comment savoir ce qui serait réellement éducatif pour chacun de ces voyageurs ?",
    "answer": [
      "Nous avons sorti notre boussole : le bilan éducatif partagé. Nous avons commencé par écouter ce qu’ils vivaient, comprenaient, faisaient et souhaitaient, leurs émotions, leurs ressources et leurs difficultés. Nous avons vérifié nos hypothèses avec eux, au lieu de décider à leur place.",
      "La voyageuse inquiète nous a révélé qu’elle voulait surtout retrouver le plaisir de partir en randonnée avec ses amies. Son inquiétude n’était pas un profil figé, mais une situation à comprendre."
    ],
    "key": "Le BEP permet de partager une compréhension du vécu et de négocier les besoins éducatifs, à partir de ce qui compte pour la personne.",
    "concept": "Trame BEP · Écoute · Représentations · Ressources · Projet personnel",
    "weather": "calm"
  },
  {
    "title": "Une carte n’est pas un cap",
    "story": "Notre voyageuse voulait retrouver ses randonnées. Nous lui avions proposé un objectif : « mieux connaître sa maladie ». Elle nous a regardés : « D’accord, mais comment cela va-t-il m’aider à repartir avec mes amies ? »",
    "question": "Quelle différence faites-vous entre un projet personnel, une compétence et un objectif éducatif ?",
    "answer": [
      "Notre carte marine, le référentiel de compétences, nous aidait à repérer les capacités utiles : s’autosoigner, s’adapter, prendre des décisions. Mais c’était sa destination qui nous guidait.",
      "Nous avons négocié un objectif plus concret : être capable de préparer une randonnée en identifiant les adaptations nécessaires à sa situation, pour retrouver le plaisir de marcher avec ses amies. Le verbe d’action précisait l’apprentissage ; le « pour » lui donnait du sens."
    ],
    "key": "Projet personnel → besoin éducatif partagé → compétence → objectif négocié et observable.",
    "concept": "Référentiel · Autosoins et adaptation · Être capable de… pour…",
    "weather": "calm"
  },
  {
    "title": "L’escale qui plaisait à tous",
    "story": "Nous avions organisé un atelier très apprécié : un jeu, de la bonne humeur et beaucoup d’échanges. Au moment de préparer une vraie randonnée, pourtant, notre voyageuse ne savait toujours pas comment s’y prendre. Nous étions surpris.",
    "question": "Une séance appréciée est-elle forcément une séance qui permet d’apprendre ?",
    "answer": [
      "Nous avons repris le conducteur pédagogique. Cette fois, nous avons proposé de préparer concrètement une sortie : choisir ce qu’elle emportait, anticiper des situations et expliquer ses décisions. Nous avons adapté l’activité à ses connaissances, à sa situation et à ses préférences.",
      "Le conducteur reliait l’objectif, les étapes, les consignes, les moyens, le rôle de l’animateur et l’évaluation. Plutôt que demander seulement si l’atelier avait plu, nous avons observé ce qu’elle pouvait faire, puis prévu d’en reparler après une sortie."
    ],
    "key": "L’activité est un moyen. L’objectif indique l’apprentissage ; l’évaluation vérifie ce qui a été appris et peut être mobilisé.",
    "concept": "Conducteur pédagogique · Méthodes actives · Posture éducative · Transfert",
    "weather": "calm"
  },
  {
    "title": "Un message de la tour de contrôle",
    "story": "La tour de contrôle, l’ARS, nous rappelait l’importance de clarifier notre cadre et notre évaluation. Nous avons commencé à imaginer une multitude de questionnaires. Puis un équipier a demandé : « Combien de temps allons-nous passer à renseigner tout cela ? »",
    "question": "Quelles informations valent vraiment la peine d’être recueillies ?",
    "answer": [
      "Nous avons pensé à nos décisions futures. Pour adapter les horaires, il fallait comprendre l’accès et les absences. Pour améliorer les séances, observer les apprentissages et leurs usages. Pour préserver l’équipe, suivre le temps et les moyens mobilisés.",
      "Nous avons défini quelques indicateurs, leurs sources, leurs moments de recueil et leur utilisation. Nous avons distingué l’évaluation individuelle, utile au parcours de chacun, de l’évaluation du dispositif, utile à la coordination, en protégeant les informations personnelles."
    ],
    "key": "Avant de choisir un indicateur, demandons-nous : quelle décision cette information pourrait-elle éclairer ?",
    "concept": "ARS · Processus · Résultats · Indicateurs · Ressources · Confidentialité",
    "weather": "radio"
  },
  {
    "title": "La tempête des chiffres",
    "story": "Vingt voyageurs avaient embarqué. Huit avaient interrompu leur parcours. Parmi les douze restants, neuf sur dix répondants se disaient satisfaits. Six personnes sur dix évaluées avaient atteint leur objectif. Et nous avions consacré 60 heures au lieu des 40 prévues.",
    "question": "À votre avis, notre traversée était-elle une réussite ? Que nous manque-t-il pour en juger ?",
    "answer": [
      "Nous avons résisté à la tentation de crier victoire ou de parler d’échec. Neuf personnes satisfaites sur dix répondants, ce n’était pas neuf sur dix inscrits. Nous ignorions les raisons des interruptions et les effets pour les personnes non évaluées.",
      "En écoutant les voyageurs qui souhaitaient en parler et les équipiers, nous avons découvert des contraintes d’horaires et de déplacements. Nous avons décidé d’expérimenter des séances mieux réparties et une coordination plus simple, puis de vérifier les effets sur l’accès, les apprentissages et la charge."
    ],
    "key": "Les chiffres signalent. Les échanges aident à comprendre. L’équipe décide, puis évalue les effets de sa décision.",
    "concept": "Dénominateurs · Données manquantes · Analyse qualitative · Réajustement",
    "weather": "storm"
  },
  {
    "title": "Deux phares dans le brouillard",
    "story": "Malgré nos ajustements, certaines questions demeuraient. Comment améliorer nos BEP ? Comment partager nos outils ? Comment éviter de réinventer ce qui existait déjà ? Dans le brouillard, deux phares se sont allumés : l’UTEP et le Pôle ETP Bretagne.",
    "question": "À quel moment et pour quelles questions est-il utile de demander de l’aide ?",
    "answer": [
      "Nous avons cherché un appui de proximité auprès de l’UTEP et des ressources, des échanges d’expérience et du réseau auprès du Pôle ETP Bretagne, selon leurs missions effectives. Pour les questions de cadre et de déclaration, nous savions que la tour de contrôle ARS était notre interlocuteur.",
      "Les phares ne tenaient pas notre gouvernail. Ils nous aidaient à voir plus loin, à améliorer nos pratiques et à construire une coopération durable."
    ],
    "key": "Savoir mobiliser les ressources du territoire fait partie du pilotage collectif.",
    "concept": "UTEP · Pôle ETP Bretagne · ARS · Partenariats · Analyse de pratiques",
    "weather": "fog"
  },
  {
    "title": "Le retour au port",
    "story": "Notre voyageuse avait repris certaines randonnées, à son rythme. D’autres avaient trouvé de nouvelles manières de vivre avec leur maladie. Tous n’avaient pas atteint le même cap. Notre équipage avait lui aussi changé. Nous avions appris à observer, à écouter et à ajuster nos voiles.",
    "question": "Si vous étiez notre équipage aujourd’hui, que feriez-vous différemment pour votre première traversée ?",
    "answer": [
      "Nous ne chercherions plus à construire d’emblée le programme parfait. Nous partirions d’un besoin vérifié, d’une équipe disponible et d’une offre réalisable. Nous écouterions chaque voyageur, négocierions ses objectifs et choisirions les activités en fonction des apprentissages attendus.",
      "Nous garderions des instruments simples pour savoir où nous en sommes. Régulièrement, nous nous réunirions avec les personnes concernées : que conserver, modifier, arrêter ou développer ? Et nous fixerions un nouveau rendez-vous pour observer les effets de nos choix."
    ],
    "key": "Évaluer, ce n’est pas sanctionner la traversée. C’est se donner les moyens de mieux naviguer, ensemble, au service des projets de vie.",
    "concept": "Concevoir → Mettre en œuvre → Évaluer → Décider → Réajuster",
    "weather": "sun"
  }
];
const $=id=>document.getElementById(id);
const portrait='<svg class="portrait" viewBox="0 0 100 100" role="img" aria-label="Captain ETP"><circle cx="50" cy="50" r="48" fill="#22464d"/><path d="M19 93Q24 68 50 68T81 93" fill="#d8ae75"/><path d="M37 67L50 83 63 67" fill="#f0e2c6"/><path d="M29 36Q30 19 50 19T71 36V52Q69 68 50 73T29 52Z" fill="#dfb68a"/><path d="M29 49Q30 70 50 75T71 49Q60 57 50 57T29 49" fill="#dce2d2"/><path d="M26 36Q24 20 34 15Q52 5 70 18L75 35Z" fill="#f3e7c7"/><path d="M24 33H77L81 40Q50 44 24 40Z" fill="#172f3a"/><circle cx="50" cy="25" r="5" fill="#b38348"/><circle cx="41" cy="48" r="2" fill="#23363a"/><circle cx="59" cy="48" r="2" fill="#23363a"/><path d="M44 59Q50 64 56 59" stroke="#775a44" fill="none" stroke-width="1.7"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='etp-odyssee-recit-v2',last=1+chapters.length*3;
let page=0;
try{const p=Number(localStorage.getItem(key));if(Number.isInteger(p)&&p>=0&&p<=last)page=p}catch{}
function speech(paragraphs){return '<div class="story">'+portrait+'<div><div class="speaker">Captain ETP</div><div class="text">'+paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div></div></div>'}
function map(i,phase){
 const path=$('route'),l=path.getTotalLength(),f=page===0?0:page===last?1:(i+.3+phase*.28)/chapters.length;
 const pt=path.getPointAtLength(l*f);$('ship').style.transform='translate('+pt.x+'px,'+pt.y+'px)';
 $('stations').innerHTML=chapters.map((c,k)=>{const a=path.getPointAtLength(l*(k+.5)/chapters.length);return '<circle cx="'+a.x+'" cy="'+a.y+'" r="'+(k===i?5.5:3)+'" fill="'+(k<i?'#9cd8c8':k===i?'#edc285':'#446b72')+'"/>'}).join('');
 $('progress').innerHTML=chapters.map((c,k)=>'<span class="'+(k<i?'done':k===i?'current':'')+'"></span>').join('');
 const w=chapters[i]?.weather;$('weather').innerHTML=w==='wind'?'<g stroke="#b5d8ca" stroke-width="2" fill="none"><path d="M420 40h95l-10-7m10 7-10 7M460 55h80M440 70h55"/></g>':w==='storm'?'<g fill="#759098"><circle cx="640" cy="48" r="19"/><circle cx="665" cy="39" r="24"/><circle cx="693" cy="49" r="19"/><path d="M665 59l-12 22h12l-7 22 21-30h-12l8-14Z" fill="#edc285"/></g>':w==='fog'?'<g stroke="#c2d5d3" opacity=".5" stroke-width="5" stroke-linecap="round"><path d="M690 96h160M730 115h210M680 139h200"/></g>':w==='radio'?'<g fill="none" stroke="#edc285" stroke-width="2"><path d="M84 23q16 12 0 24M91 15q28 20 0 40"/></g>':'';
}
function render(){
 const i=Math.floor((page-1)/3),phase=(page-1)%3,c=chapters[i];let content='',next='';
 if(page===0){content='<p class="eyebrow">Une histoire de navigation collective</p><h1>Il était une fois…<br>L’Odyssée de l’ETP.</h1>'+speech(['Je suis Captain ETP. Je vais vous raconter comment notre équipage de la CPTS Lamballe a appris à naviguer avec les personnes vivant avec une maladie chronique. À chaque escale, je vous poserai une question. Échangez entre vous, puis je vous raconterai ce que nous avons appris.']);next='Embarquer →'}
 else if(page===last){content='<p class="eyebrow">Fin du récit · Début de votre aventure</p><h1>À vous de prendre le large.</h1><div class="flow">'+['Territoire / SWOT','Offre','BEP / projet de vie','Compétences','Objectifs','Séances','Évaluation','Décisions'].map((v,k)=>(k?'<i>→</i>':'')+'<span>'+v+'</span>').join('')+'<i>↺</i></div><div class="key">Le cap appartient aux voyageurs. Les phares éclairent. La tour de contrôle régule. L’équipage coopère. L’évaluation guide le gouvernail.</div>';next='Recommencer ↺'}
 else if(phase===0){content='<p class="eyebrow">Chapitre '+(i+1)+' / '+chapters.length+'</p><h2>'+esc(c.title)+'</h2>'+speech([c.story]);next='Et vous ? →'}
 else if(phase===1){content='<p class="eyebrow">Un temps pour réfléchir · '+(i+1)+' / '+chapters.length+'</p><h2 class="question">'+esc(c.question)+'</h2><p class="hint">Échangez en sous-groupes, puis partagez vos réflexions en grand groupe.</p>';next='Écoutons le Captain →'}
 else{content='<p class="eyebrow">Ce que nous avons appris · '+(i+1)+' / '+chapters.length+'</p><h2>'+esc(c.title)+'</h2>'+speech(c.answer)+'<div class="key">'+esc(c.key)+'</div><p class="concept">'+esc(c.concept)+'</p>';next=i===chapters.length-1?'Le mot de la fin →':'Poursuivre la traversée →'}
 $('screen').innerHTML=content;$('screen').classList.remove('enter');void $('screen').offsetWidth;$('screen').classList.add('enter');
 $('next').textContent=next;$('back').disabled=page===0;map(i,phase);
 try{localStorage.setItem(key,String(page))}catch{}
 window.scrollTo(0,0);
}
function advance(){if(page===last){if(!confirm('Recommencer le récit depuis le début ?'))return;page=0}else page++;render()}
function previous(){if(page>0){page--;render()}}
$('next').onclick=advance;$('back').onclick=previous;
$('restart').onclick=()=>{if(page===0||confirm('Revenir au début de l’histoire ?')){page=0;render()}};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else alert('Plein écran indisponible sur ce navigateur.')}catch{alert('Plein écran indisponible sur ce navigateur.')}};
document.addEventListener('keydown',e=>{if(e.target.closest('button,a,input,textarea')||e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==='ArrowRight'){e.preventDefault();advance()}else if(e.key==='ArrowLeft'){e.preventDefault();previous()}});
render();