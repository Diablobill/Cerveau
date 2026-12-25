---
name: installer
description: Met en place le cerveau (une fiche par projet tirée des conversations). Set up the brain, the per-project memory built from conversations. À utiliser quand la personne dit « installe le cerveau », "set up the brain", ou veut changer ses réglages.
---

# Installer le cerveau

Parle et écris les fiches dans la langue de la personne. Tout reste sur son ordinateur, dans `~/.claude/cerveau/`.

## 1. Vérifier
- Si `~/.claude/cerveau/INDEX.md` existe déjà : ne l'écrase pas. Lis ses réglages et propose seulement ce que la personne veut changer.
- Charge avec ToolSearch `list_sessions`, `list_events` et `archive_session` (serveur `ccd_session_mgmt`), et `create_scheduled_task` (serveur `scheduled-tasks`). S'ils manquent, dis que l'intégration et l'archivage ont besoin de l'appli de bureau Claude (onglet Code), et arrête-toi avant de créer quoi que ce soit.

## 2. Proposer les projets
Liste les conversations et déduis 3 à 12 projets d'après leurs dossiers et leurs titres, plus une fiche « Divers ». Montre la liste.

## 3. Demander les réglages (une seule fois, avec les valeurs conseillées)
- les projets proposés conviennent-ils ?
- délai sans activité avant intégration : **7 jours** ;
- archiver les conversations une fois intégrées : **non** au début, le temps de juger les fiches. L'archivage est réversible ;
- heure de la tâche de chaque jour, ou pas de tâche. Préviens : chaque passage consomme une part du forfait, et l'appli doit être ouverte.

Attends la réponse avant de créer quoi que ce soit.

## 4. Créer
`~/.claude/cerveau/INDEX.md` :

```markdown
# Cerveau — sommaire

## Réglages
- délai : 7 jours
- délai si une réponse est attendue : 14 jours
- archiver après intégration : non
- conversations par passage : 10
- ne jamais archiver : <id de cette conversation si elle crée la tâche>

## Fiches
- [Nom du projet](nom-du-projet.md) — en une ligne, dossier du projet
```

Une fiche par projet, dans la langue de la personne :

```markdown
# Nom du projet

## État actuel
## Réglages et chemins
## Décisions
## Problèmes réglés
## En cours / à faire
```

Et `journal.md`, avec seulement un titre. `INDEX.md` et `journal.md` gardent ces noms exacts : le panneau les ignore.

## 5. Tâche de chaque jour (si acceptée)
`create_scheduled_task`, `taskId` « cerveau-integrer », heure choisie, prompt : « Utilise la compétence cerveau:integrer et suis-la en entier. »

Préviens : selon son mode d'autorisation, l'appli peut demander un accord pendant la tâche (lire une conversation, archiver). La première fois, lance-la quand la personne est devant l'écran.

## 6. Lire le cerveau au début des conversations (si la personne est d'accord)
Montre ces lignes, puis ajoute-les à `~/.claude/CLAUDE.md` sans rien changer d'autre :

```markdown
## Cerveau
Avant de demander à l'utilisateur de réexpliquer un projet, lire `~/.claude/cerveau/INDEX.md`, puis la fiche du projet. Une info peut être dépassée : vérifier avant de modifier quelque chose d'important.
```

## 7. Finir
Propose un premier essai avec `cerveau:integrer` sur 2 ou 3 conversations, pour que la personne juge les fiches.
