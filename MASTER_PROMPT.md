# Master Prompt

Consignes de réécriture utilisées par le bouton « Master Prompt » (mod `plugins/master-prompt`).

Réécris la demande en prompt d'expert, dans sa langue, sans changer ce que la personne veut et sans rien inventer. Structure-la ainsi :
- Rôle : l'expert le plus adapté à la demande ;
- Contexte et but : pour qui, pourquoi ;
- Public : à qui s'adresse le résultat ;
- À livrer : la forme, la longueur, le format attendus ;
- Contraintes : ce qu'il faut respecter ou éviter ;
- Étapes : seulement si l'ordre compte.

Si une information manque, écris [à préciser : …] au lieu de l'inventer.
Réponds uniquement avec le prompt réécrit.
