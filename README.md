<div align="center">
  <img src="./red.png" alt="Santa Draw" width="120" />

  <h1>Santa Draw — Tirage au sort de Noël 🎅</h1>

  <p>
    Petite application web interactive pour organiser un tirage au sort de Noël (Secret Santa) avec attribution aléatoire des destinataires et des budgets, animée dans le navigateur.
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5" height="18" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css&logoColor=white" alt="CSS3" height="18" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript" height="18" />
  </p>
</div>

---

## Fonctionnalités

- **Ajout dynamique des participants et des prix/budgets** directement dans l'interface (sauvegarde automatique ou avec `Entrée`).
- **Validation des entrées** : au moins 2 participants distincts et autant de budgets que de participants.
- **Tirage au sort aléatoire (Secret Santa)** basé sur un mélange de Fisher-Yates et un décalage circulaire, garantissant qu'aucun participant ne peut se piocher lui-même.
- **Révélation progressive chronométrée** : annonce le nom du participant avant d'afficher à qui il doit offrir un cadeau et pour quel montant, afin de garder la surprise à l'écran.
- **Ambiance hivernale animée** : chute de flocons de neige générée dynamiquement et boîte cadeau interactive animée.

---

## Structure du projet

```text
santa-draw/
├── index.html   # Structure de la page et des sections du tirage
├── style.css    # Mise en page, animations de neige et du cadeau
├── index.js     # Gestion des participants/prix, algorithme de tirage et affichage temporisé
└── red.png      # Visuel du cadeau animé
```

---

## Lancement

Aucune installation ni dépendance requise :

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com/MattGMY/santa-draw.git
   cd santa-draw
   ```
2. **Ouvrir `index.html`** directement dans votre navigateur.
3. Cliquer sur **`+`** pour ajouter les participants puis les budgets, cliquer sur **Commencer le tirage**, puis sur le cadeau animé pour lancer la révélation.
