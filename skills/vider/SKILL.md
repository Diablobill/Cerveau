---
name: vider
description: Supprime pour de bon les conversations archivées déjà versées dans le cerveau. Permanently deletes archived conversations already in the brain. Seulement quand la personne le demande, « vide les intégrées », "empty the brain archive".
---

# Vider les conversations intégrées

La suppression est définitive. Ne fais jamais ceci dans une tâche planifiée.

1. Lis `~/.claude/cerveau/INDEX.md` et `journal.md`, puis liste les conversations avec les archivées.
2. Retiens seulement celles qui sont archivées, non épinglées, notées « lue en entier : oui », et absentes de « ne jamais archiver ».
3. Pour celles notées « fichiers à elle : oui », compare la copie aux fichiers d'origine. Copie absente ou incomplète : écarte la conversation et dis-le.
4. Annonce le nombre et rappelle que c'est irréversible. Attends un oui.
5. Appelle `delete_session` par lots de 25 au plus : l'appli demande l'accord de la personne à chaque lot. N'efface jamais les fichiers de conversation autrement.
6. Note la suppression au journal et dis combien ont été supprimées et combien ont été écartées, avec la raison.
