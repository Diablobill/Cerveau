# Cerveau

*English below.*

> **Version d'essai.** Le panneau est testé, mais les commandes n'ont pas encore tourné en entier sur une installation neuve. Signalez ce qui ne va pas dans les *Issues*.

Claude ne se souvient pas de vos anciennes conversations. Cerveau les lit pour vous, garde l'utile dans **une fiche par projet**, puis peut **archiver** les conversations déjà lues. La barre latérale se vide et vous n'avez plus à tout réexpliquer.

## Ce qu'il fait

- **Des fiches simples** : des fichiers texte dans `~/.claude/cerveau/`, à ouvrir avec n'importe quel éditeur. Chaque info est datée.
- **Une ligne toujours visible** au-dessus de la zone de message, et un panneau pour lire les fiches (`/cerveau`).
- **Un passage par jour**, si vous le voulez.
- **Rien n'est supprimé sans vous** : l'archivage est réversible et désactivé au départ. La suppression définitive demande votre accord dans l'appli.

## Installer

Il faut l'appli de bureau Claude (onglet Code). Dans Claude Code, ouvert dans un terminal :

```
/plugin install cerveau --marketplace Diablobill/Cerveau
```

Ou dans l'appli : **+** à côté de la zone de message, **Plugins**, ajoutez la source `Diablobill/Cerveau`, puis le plugin.

Choisissez `fr` comme langue. Puis, dans une nouvelle conversation de l'appli, demandez : **« installe le cerveau »**.

## Utiliser

| Vous dites | Ce qui se passe |
|---|---|
| « installe le cerveau » | crée les fiches et demande vos réglages |
| « intègre mes conversations » | lit les conversations terminées et complète les fiches |
| « vide les intégrées » | supprime pour de bon, après votre accord, les conversations archivées |

## Bon à savoir

- Lire des conversations consomme une part de votre forfait, surtout au début s'il y en a beaucoup.
- Une fiche est un résumé : des détails se perdent. Jugez les premières fiches avant d'activer l'archivage.
- Claude a pour consigne de ne jamais copier de mot de passe ni de clé. Relisez quand même vos fiches avant de les montrer.
- Cerveau n'envoie rien à un autre service. Claude lit les conversations et les fiches comme le reste de vos échanges avec lui.
- La tâche de chaque jour ne tourne que si l'appli est ouverte et l'ordinateur réveillé.

---

# Cerveau ("brain")

> **Trial version.** The panel is tested, but the commands have not yet run end to end on a fresh install. Please report problems in *Issues*.

Claude does not remember your past conversations. Cerveau reads them for you, keeps what matters in **one note per project**, and can then **archive** the conversations it has read. Your sidebar empties and you stop explaining everything again.

## What it does

- **Plain notes**: text files in `~/.claude/cerveau/` that any editor opens. Every fact is dated.
- **A line that stays visible** above the message box, and a panel to read the notes (`/cerveau`).
- **One pass a day**, if you want it.
- **Nothing is deleted without you**: archiving is reversible and off at first. Permanent deletion asks for your approval in the app.

## Install

You need the Claude desktop app (Code tab). In Claude Code, opened in a terminal:

```
/plugin install cerveau --marketplace Diablobill/Cerveau
```

Or in the app: **+** next to the message box, **Plugins**, **Add marketplace** with `Diablobill/Cerveau`, then add the plugin.

Then, in a new conversation in the app, ask: **"set up the brain"**.

## Use

| You say | What happens |
|---|---|
| "set up the brain" | creates the notes and asks for your settings |
| "update the brain" | reads finished conversations and completes the notes |
| "empty the brain archive" | permanently deletes archived conversations, once you approve |

## Good to know

- Reading conversations uses part of your plan's limits, mostly at the start if you have many.
- A note is a summary, so details are lost. Judge the first notes before turning archiving on.
- Claude is told never to copy passwords or keys. Still, read your notes before showing them to anyone.
- Cerveau sends nothing to any other service. Claude reads the conversations and notes like the rest of your exchanges with it.
- The daily pass only runs while the app is open and the computer is awake.
