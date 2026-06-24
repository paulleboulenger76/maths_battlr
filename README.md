# 🚀 Math Battle — Guide de déploiement

Site de quiz multijoueur en temps réel pour les élèves de 6ème.

---

## 📁 Structure des fichiers

```
mathquiz/
├── index.html          ← Accueil / connexion pseudo
├── lobby.html          ← Salle d'attente
├── game.html           ← Jeu en temps réel
├── results.html        ← Classement final
├── css/
│   └── style.css
└── js/
    ├── firebase-config.js  ← ⚠️ À configurer !
    └── questions.js        ← Banque de 38 questions
```

---

## 🔥 Étape 1 — Créer un projet Firebase

1. Va sur [console.firebase.google.com](https://console.firebase.google.com)
2. Clique **"Ajouter un projet"** → donne un nom (ex. `math-battle`)
3. Désactive Google Analytics (optionnel) → **Créer le projet**

### Activer Realtime Database

1. Dans le menu gauche → **Realtime Database** → **Créer une base de données**
2. Choisis la région **Europe (Belgium)** ou **Europe (Frankfurt)**
3. Commence en **mode test** (pour les premiers essais) :
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
   ```
   ⚠️ En production, utilise des règles plus restrictives (voir ci-dessous).

### Récupérer la config

1. Icône ⚙️ (engrenage) → **Paramètres du projet** → onglet **Général**
2. Descends jusqu'à **"Vos applications"** → clique **</>** (Web)
3. Donne un nom → **Enregistrer l'application**
4. Copie l'objet `firebaseConfig` affiché

---

## ⚙️ Étape 2 — Configurer le site

Ouvre `js/firebase-config.js` et remplace les valeurs :

```javascript
const firebaseConfig = {
  apiKey:            "AIzaSy...",
  authDomain:        "math-battle-xxxxx.firebaseapp.com",
  databaseURL:       "https://math-battle-xxxxx-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:         "math-battle-xxxxx",
  storageBucket:     "math-battle-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123456789:web:abcdef"
};
```

---

## 🐙 Étape 3 — Déployer sur GitHub Pages

1. Crée un dépôt GitHub (ex. `math-battle`)
2. Upload tous les fichiers du dossier `mathquiz/` à la **racine** du dépôt
3. Va dans **Settings** → **Pages**
4. Source : **Deploy from a branch** → branche `main` → dossier `/` (root)
5. **Save** → attends 1-2 minutes

Ton site sera disponible à :  
`https://TON_PSEUDO.github.io/math-battle/`

---

## 🔒 Règles Firebase recommandées (production)

Dans **Realtime Database → Règles** :

```json
{
  "rules": {
    "games": {
      ".read": true,
      "$gameId": {
        ".write": true,
        "players": {
          "$playerId": {
            ".write": true
          }
        }
      }
    },
    "players": {
      ".read": true,
      "$playerId": {
        ".write": true
      }
    }
  }
}
```

---

## 🎮 Comment fonctionne le jeu

1. **Accueil** : l'élève entre son pseudo → il rejoint automatiquement une partie en attente
2. **Lobby** : dès que 2+ joueurs sont présents, un compte à rebours de 5 secondes se lance
3. **Jeu** : 10 questions, 20 secondes chacune, tous voient la même question en simultané
   - Le **clavier virtuel** permet de jouer sur iPad sans clavier physique
   - Plus on répond vite et correctement, plus on gagne de points (bonus vitesse)
4. **Résultats** : classement final + détail de toutes les réponses

---

## ✏️ Ajouter des questions

Ouvre `js/questions.js` et ajoute des entrées dans le tableau `QUESTIONS` :

```javascript
{
  id: 39,
  category: "calcul",      // "calcul", "fraction" ou "geometrie"
  question: "17 × 3 = ?",
  answer: 51,              // ← toujours un entier !
  points: 15               // 10, 15, 20 ou 25
}
```

> **Important** : les réponses doivent toujours être des entiers (pas de virgule).

---

## 📱 Testé sur

- iPad (Safari) ✅
- iPhone (Safari) ✅
- Chrome / Firefox (PC) ✅

---

## 🤔 Dépannage

| Problème | Solution |
|---|---|
| Page blanche | Vérifier la console (F12) — probablement une erreur dans `firebase-config.js` |
| "Permission denied" | Vérifier les règles Firebase (mode test) |
| Les joueurs ne se voient pas | Vérifier que `databaseURL` est bien renseignée dans la config |
| La partie ne démarre pas | Il faut au moins 2 joueurs dans le lobby |
