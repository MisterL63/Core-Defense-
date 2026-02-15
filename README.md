# Core Defense - TP HTML5 Canvas

Projet réalisé dans le cadre du cours de L3 MIAGE.

## Description
Core Defense est un jeu d'arcade inspiré des phases d'esquive d'Undertale. Le joueur contrôle une "âme" (carré rouge) et doit survivre à des vagues d'ennemis géométriques dans une arène fermée.

## Fonctionnalités & Respect des Consignes
* **Organisation du projet** : dossier racine léger, classes et sous-classes rangées dans `js/` et `js/classes`, utilitaires dans `js/utils`.
* **Architecture Modulaire** : Utilisation de classes ES6 (`Game`, `Entity`, `Player`, `Enemy`, `Intro`) séparées dans des fichiers distincts. Aucune logique "à plat".
* **Transformations Géométriques** : Tous les objets héritent de `Entity.js` qui utilise `ctx.translate()` et `ctx.rotate()` pour dessiner des formes centrées en `0,0`. Ce pattern suit les chapitres du MOOC sur dessin et transformations.
* **ctx.save()/ctx.restore()** : employées avant/ après chaque dessin d'entité pour isoler le contexte graphique.
* **Animation** : boucle principale basée sur `requestAnimationFrame` et `deltaTime` pour un rendu à 60 fps.
* **Écouteurs** : centralisés dans `InputHandler.js`, enregistrement unique des `keydown`/`keyup`.
* **Gestion d'États** : machine à états (`MENU`, `PLAYING`, `GAMEOVER`, `WIN`, `INTRO`) dans `Game.js`; chaque état possède son propre dessin/logic.
* **Menus** : écran d'accueil, écran Game Over, affichage des high‑scores, tous rafraîchis 60 fois/seconde dans l'animation.
* **Hi‑Scores** : stockés localement (`localStorage`).
* **Niveaux** :
    1. Ennemis bleus simples.
    2. Ennemis bleus tournants.
    3. Ennemis bleus rapides.
    4. Mélange bleu/rouge.
    5. Mélange bleu/rouge/violet (violet = plus rapide et petit, phase "pouvoir de Gojo").
    *Après le niveau 5, le jeu devient infini : seuls des ennemis violets très rapides apparaissent et le niveau affiché devient `5+`.*
* **Bonuses** : des bonus apparaissent parfois dans l'arène :
    * +1 vie (rare)
    * invincibilité de 2 s
    * bombe détruisant tous les ennemis
* **Mort** : quand le joueur perd sa dernière vie l’âme se brise en deux morceaux qui tombent avant d’afficher l’écran "Game Over" en fondu ; la touche Entrée est désactivée durant cette animation.
* **Scores & Vies** : mis à jour en temps réel et affichés sur l'UI.

## Ressources externes
* Portrait de Gojo provenant d'une création libre de droits.
* Aucun framework externe utilisé.

## Usage de l'IA (Transparence)
Des outils d'IA (Gemini / ChatGPT) ont assisté dans :
1. Génération de la structure des classes
2. Propositions d'algorithme pour la logique de niveaux et d'ennemis.
3. Correction/formatage du code JS (vérification de la syntaxe).

### Points forts
* Conception modulaire claire.
* Respect des bonnes pratiques Canvas et de l'animation.
* Gameplay progressif avec niveaux distincts et mode infini.

### Difficultés rencontrées
* Ajustement des vitesses ennemies et calcul des vecteurs de déplacement.
* Gestion du passage en mode infini après le niveau 5.

## Auteurs
**PANFILI Michael**