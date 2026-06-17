# Les tâches pour mener à bien le projet

> ecran_accueil

- [x] mise en place écran d'accueil
    - [x] architecture html
    - [x] mise en page CSS

> ecran_question

- [x] mise en place écran question
    - [x] architecture html
    - [x] mise en page CSS

> ecran_resultat

- [ ] mise en place écran résultat
    - [ ] architecture html
    - [ ] mise en page CSS

> question

- [x] question.json : compléter avec des questions

> afficher_question

- [x] afficherQuestion()
    - [x] récupérer les données
    - [ ] mettre à jour la question dans le html
    - [ ] générer des boutons pour la liste de réponse

> verifier_reponse

- [ ] verifierReponse()
    - [ ] récupérer la question courante
    - [ ] désactive les boutons
    - [ ] colorer la mauvaise réponse s'il y a
    - [ ] colorer la bonne réponse
    - [ ] afficher le bouton "question suivante"

> change_screen

- [ ] changement d'écran et chargement des questions
    - [x] évènement pour passer de l'écran présentation à l'écran question
    - [ ] évènement question suivante
        - [ ] ajoute un évènement lors de la réponse
        - [ ] charge la question suivante
        - [ ] envoyer vers la page résultat s'il n'y a plus de question

> gestion_score

- [ ] gestion du score
    - [ ] incrémenter le score dans verifierReponse()
    - [ ] afficherResultats()
        - [ ] affiche le score final
        - [ ] message personalisé selon le score
