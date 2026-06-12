# Rapport de réflexion — Refactorisation avec un patron de conception

## Contexte
Ce projet consistait à implémenter un système de panier d'achat en deux étapes : d'abord en programmation procédurale pure, puis en appliquant le patron **Singleton** combiné au **Module Pattern** en JavaScript.

---

## Défis rencontrés lors de la refonte

Le principal défi a été de **changer de paradigme mental** : en procédural, on pense en termes de fonctions isolées agissant sur des variables globales ; en orienté patron, il faut penser en termes d'encapsulation, d'état privé et de contrat d'interface. Concrètement, rendre `items` totalement privé via les champs privés ES2022 (`#items`) tout en exposant une API fluide a nécessité une réflexion sur la frontière entre ce qui est interne et ce qui est public. La mise en place du chaînage de méthodes (`return this`) était également nouvelle et a demandé d'adapter chaque méthode en conséquence.

---

## Améliorations apportées par le patron de conception

L'utilisation du Singleton + Module a apporté trois améliorations majeures :

1. **Cohérence des données** : une seule instance garantit que tous les modules de l'application partagent le même état du panier, évitant les désynchronisations.
2. **Encapsulation** : l'état (`#items`) est invisible de l'extérieur ; on ne peut l'accéder que via l'API publique, ce qui empêche les modifications accidentelles.
3. **Validation centralisée** : la méthode privée `#validateInput` centralise les contrôles en un seul endroit, rendant le code plus robuste et plus facile à maintenir.

---

## Quand choisir un patron de conception ?

Le code procédural reste pertinent pour des **scripts simples, rapides et à usage unique** où la maintenabilité n'est pas une priorité. En revanche, dès qu'un projet prend de l'ampleur — plusieurs développeurs, fonctionnalités évolutives, réutilisation du code dans différents contextes — un patron de conception s'impose. Le Singleton est particulièrement adapté aux ressources partagées (panier, configuration, connexion base de données). En résumé : **procédural pour prototyper vite, patron pour construire durablement**.
