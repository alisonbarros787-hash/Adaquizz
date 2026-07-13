// // ════════════════════════════════════════════
// //   ADAQUIZ — script.js
// //   Certaines fonctions sont déjà écrites.
// //   Les fonctions marquées TODO sont à compléter.
// // ════════════════════════════════════════════


// // ── Sélection des éléments DOM ──────────────
// // Ces lignes récupèrent les éléments HTML par leur id.
// // Tu n'as pas besoin de les modifier.

// // const btnCommencer = document.getElementById('btn-commencer')
// // const ecranAccueil = document.getElementById('ecran-accueil')
// // const ecranQuestion = document.getElementById('ecran-question')
// // const ecranResultats = document.getElementById('ecran-resultats')
// // const titreQuiz = document.getElementById('titre-quiz')
// // const descriptionQuiz = document.getElementById('description-quiz')
// // const nbQuestions = document.getElementById('nb-questions')
// //... Crée autant de constantes que d'éléments HTML à récupére


// // ── État du quiz ─────────────────────────────
// // Ces variables stockent les données en cours de partie.
// // Tu n'as pas besoin de les modifier.

// // let questions = []   // tableau des questions chargées depuis le JSON
// // let indexCourant = 0    // numéro de la question en cours (commence à 0)
// // let score = 0    // nombre de bonnes réponses


// // ── Chargement du JSON ───────────────────────
// // Cette fonction est déjà écrite.
// // Elle charge le fichier questions.json et remplit l'écran d'accueil.

// fetch('questions.json')
//   .then(response => response.json())
//   .then(data => {
//     questions = data
//     titreQuiz.textContent = '>C:ADAQUIZZ.exe Know your meme'
//     descriptionQuiz.textContent = 'Prêt.e à faire valoir tes compétences durement aquises à la sueur de ta box ? Alors réponds donc à ces'
//     nbQuestions.textContent = questions.length + ' questions'
//   })


// // ── Navigation entre les écrans ──────────────
// // Cette fonction est déjà écrite.
// // Elle cache tous les écrans puis affiche celui qu'on lui donne.

// const afficher = (ecran) => {
//   ecranAccueil.classList.add('cache')
//   ecranQuestion.classList.add('cache')
//   ecranResultats.classList.add('cache')
//   ecran.classList.remove('cache')
// }


// // ════════════════════════════════════════════
// //   TODO — Fonctions à compléter
// // ════════════════════════════════════════════


// // ── TODO : afficherQuestion ──────────────────
// // Cette fonction doit afficher la question en cours.
// // Elle est appelée au début de chaque nouvelle question.
// //
// // Ce qu'elle doit faire :
// //   1. Récupérer la question courante : questions[indexCourant]
// //   2. Mettre à jour la barre de progression
// //   3. Mettre à jour le compteur ("Question X / Y")
// //   4. Afficher le texte de la question dans #texte-question
// //   5. Cacher le bouton "Question suivante"
// //   6. Vider #liste-reponses, puis créer un bouton pour chaque réponse
// //      Chaque bouton doit appeler verifierReponse() au clic

// const afficherQuestion = () => {
//   // Écris ton code ici
//   const question = questions[indexCourant]

//   const enonce = questions[indexCourant].question

//   const images = questions[indexCourant].image

//   const reponses = questions[indexCourant].reponses

//   const btnSuivant = document.getElementById("question-btn")  


//   const enonce_balise = document.getElementById("ennonce-question")
//   enonce_balise.textContent = enonce
  
//   const conteneurReponses = document.getElementById('response_container')

//  question.reponses.forEach((texteReponse, index) => {
//   const bouton = document.createElement('button')
//   bouton.textContent = texteReponse
//   conteneurReponses.appendChild(bouton)

//   btnSuivant.classList.add('cache')
 
//   listeReponses.innerHTML = ''
//   question.reponses.forEach((texteReponse, index) => {
//     const bouton = document.createElement('button')
//     bouton.textContent = texteReponse
//     bouton.addEventListener('click', () => verifierReponse(index))
//     listeReponses.appendChild(bouton)
//   }
// )
//  }
// )
 

//   // listeReponses.innerHTML = ''


// // ── TODO : verifierReponse ───────────────────
// // Cette fonction est appelée quand une apprenante clique sur une réponse.
// // Elle reçoit en paramètre l'index de la réponse choisie (0, 1, 2 ou 3).
// //
// // Ce qu'elle doit faire :
// //   1. Récupérer la question courante
// //   2. Désactiver tous les boutons de réponse
// //   3. Colorier en vert la bonne réponse (ajouter la classe "correcte")
// //   4. Si la réponse choisie est mauvaise, la colorier en rouge ("incorrecte")
// //   5. Si la réponse est bonne, incrémenter le score
// //   6. Afficher le bouton "Question suivante"

// const verifierReponse = (indexChoisi) => {
//   // Écris ton code ici
//   listeReponses.innerHTML = ''
//   question.reponses.forEach((texteReponse, index) => {
//     const bouton = document.createElement('button')
//     bouton.textContent = texteReponse
//     bouton.addEventListener('click', () => verifierReponse(index))
//     listeReponses.appendChild(bouton)
//   })
// }
 

// // ── TODO : afficherResultats ─────────────────
// // Cette fonction est appelée quand toutes les questions ont été répondues.
// //
// // Ce qu'elle doit faire :
// //   1. Afficher le score dans #score-final (ex. "4 / 7")
// //   2. Afficher un message dans #message-fin selon le score
// //   3. Appeler afficher(ecranResultats) pour passer à l'écran résultats

// const afficherResultats = () => {
//   // Écris ton code ici
// }


// // ── TODO : écouteurs d'événements ───────────
// // Branche les boutons sur les bonnes fonctions.
// //
// // À faire :
// //   - btn-commencer → afficher l'écran question + appeler afficherQuestion()
// //   - btn-suivant   → passer à la question suivante ou aux résultats
// //   - btn-rejouer   → remettre indexCourant et score à 0, revenir à l'accueil

// // Écris ton code ici
// btnCommencer.addEventListener('click', () => {
//   console.log('START a été cliqué !')
//   afficher(ecranQuestion)
//   afficherQuestion()

//   btnSuivant.addEventListener('click', questionSuivante);

// })

// btnSuivant.addEventListener('click', () => {
//   indexCourant++
//   if (indexCourant < questions.length) {
//     afficherQuestion()
//   } else {
//     afficherResultats()
//   }
// })

//   bouton.addEventListener('click', () => verifierReponse(index))


// }

// ════════════════════════════════════════════
//   ADAQUIZ — script.js
// ════════════════════════════════════════════


// ── Sélection des éléments DOM ──────────────

const btnCommencer = document.getElementById('btn-commencer')
const ecranAccueil = document.getElementById('ecran-accueil')
const ecranQuestion = document.getElementById('ecran-question')
const ecranResultats = document.getElementById('ecran-resultats')
const titreQuiz = document.getElementById('titre-quiz')
const descriptionQuiz = document.getElementById('description-quiz')
const nbQuestions = document.getElementById('nb-questions')

const compteurQuestion = document.getElementById('compteur-question')
const imgQuestion = document.getElementById('img-question')
const enonceQuestion = document.getElementById('ennonce-question')
const detailReponse = document.getElementById('detail-reponse')
const conteneurReponses = document.getElementById('response_container')
const btnSuivant = document.getElementById('question-btn')

const scoreFinal = document.getElementById('score-final')
const messageFin = document.getElementById('message-fin')
const btnRejouer = document.getElementById('btn-rejouer')


// ── État du quiz ─────────────────────────────

let questions = []   // tableau des questions chargées depuis le JSON
let indexCourant = 0    // numéro de la question en cours (commence à 0)
let score = 0    // nombre de bonnes réponses


// ── Chargement du JSON ───────────────────────

fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    questions = data
    titreQuiz.textContent = '>C:ADAQUIZZ.exe Know your meme'
    descriptionQuiz.textContent = 'Prêt.e à faire valoir tes compétences durement aquises à la sueur de ta box ? Alors réponds donc à ces'
    nbQuestions.textContent = questions.length + ' questions'
  })


// ── Navigation entre les écrans ──────────────

const afficher = (ecran) => {
  ecranAccueil.classList.add('cache')
  ecranQuestion.classList.add('cache')
  ecranResultats.classList.add('cache')
  ecran.classList.remove('cache')
}


// ── afficherQuestion ──────────────────────────
// Affiche la question en cours : image, énoncé, compteur, boutons de réponse.

const afficherQuestion = () => {
  const question = questions[indexCourant]

  compteurQuestion.textContent = 'Question ' + (indexCourant + 1) + ' / ' + questions.length

  enonceQuestion.textContent = question.question

  imgQuestion.src = question.image
  imgQuestion.alt = question.question

  detailReponse.textContent = ''

  btnSuivant.classList.add('cache')

  conteneurReponses.innerHTML = ''
  question.reponses.forEach((texteReponse, index) => {
    const bouton = document.createElement('button')
    bouton.textContent = texteReponse
    bouton.addEventListener('click', () => verifierReponse(index))
    conteneurReponses.appendChild(bouton)
  })
}


// ── verifierReponse ───────────────────────────
// Appelée quand on clique sur une réponse : colore les boutons,
// met à jour le score, révèle l'explication (et l'image alternative si fournie).

const verifierReponse = (indexChoisi) => {
  const question = questions[indexCourant]
  const boutons = conteneurReponses.querySelectorAll('button')

  boutons.forEach((bouton, index) => {
    bouton.disabled = true
    if (index === question.bonne_reponse) {
      bouton.classList.add('correcte')
    } else if (index === indexChoisi) {
      bouton.classList.add('incorrecte')
    }
  })

  if (indexChoisi === question.bonne_reponse) {
    score++
  }

  detailReponse.textContent = question.explication

  // Si la question fournit une image "réponse" (champ optionnel
  // "image_reponse" dans questions.json), on l'affiche à la place
  // de l'image de départ pour révéler la solution.
  if (question.image_reponse) {
    imgQuestion.src = question.image_reponse
    imgQuestion.alt = question.explication
  }

  btnSuivant.classList.remove('cache')
}


// ── afficherResultats ─────────────────────────
// Affiche le score final et un message adapté.

const afficherResultats = () => {
  scoreFinal.textContent = score + ' / ' + questions.length

  const pourcentage = (score / questions.length) * 100
  let message = ''
  if (pourcentage === 100) {
    message = "Score parfait ! Tu es une légende d'internet !"
  } else if (pourcentage >= 50) {
    message = 'Pas mal ! Tu connais bien tes memes.'
  } else {
    message = "Retour sur les bancs de l'école du meme..."
  }
  messageFin.textContent = message

  afficher(ecranResultats)
}


// ── Écouteurs d'événements ───────────────────

btnCommencer.addEventListener('click', () => {
  afficher(ecranQuestion)
  afficherQuestion()
})

btnSuivant.addEventListener('click', () => {
  indexCourant++
  if (indexCourant < questions.length) {
    afficherQuestion()
  } else {
    afficherResultats()
  }
})

btnRejouer.addEventListener('click', () => {
  indexCourant = 0
  score = 0
  afficher(ecranAccueil)
})