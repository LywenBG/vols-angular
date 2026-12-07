# Vols Angular

Mini-application de recherche et de réservation de vols, réalisée en **Angular 21** pour apprendre le framework.

## Fonctionnalités

- **Liste des vols** filtrable par ville de départ ou d'arrivée, mise à jour à chaque frappe
- **Page de détail** pour chaque vol, accessible par son URL (`/vols/:id`)
- **Formulaire de réservation** avec validation (nom, email, nombre de passagers) et calcul du total
- Réservation impossible sur un vol annulé
- Dates et prix affichés au format français

## Notions Angular utilisées

| Notion | Où |
| --- | --- |
| Composants standalone | Tous les composants |
| Signals, `computed()`, `toSignal()` | Liste filtrée, chargement des vols |
| `input()` (communication parent → enfant) | `VolCard`, `Reservation` |
| Service injectable + `HttpClient` | `VolService` |
| Routing avec paramètre | `app.routes.ts`, `VolDetail` |
| Reactive forms + validateurs | `Reservation` |
| Contrôle de flux `@if` / `@for` | Templates |
| Pipes `date` et `currency` | `VolCard`, `VolDetail` |

## Structure

```
src/app/
├── models/
│   └── vol.model.ts          # Interface Vol
├── services/
│   └── vol.service.ts        # Accès aux données
├── pages/                    # Composants affichés par le router
│   ├── vol-list/             # /vols
│   └── vol-detail/           # /vols/:id
├── components/               # Composants réutilisables
│   ├── vol-card/
│   └── reservation/
├── app.routes.ts
└── app.config.ts
public/
└── vols.json                 # Données de démonstration
```

Les **pages** récupèrent les données via le service. Les **composants** de `components/` les reçoivent par `input()`, ce qui les rend réutilisables et simples à tester.

## Lancer le projet

Prérequis : Node.js 22 ou plus et Angular CLI.

```bash
npm install
ng serve
```

Puis ouvrir http://localhost:4200.

> Si `npm install` échoue avec l'erreur `Cannot read properties of null (reading 'edgesOut')`, utiliser `npm install --legacy-peer-deps`.

## Améliorations possibles

- Brancher une API Spring Boot à la place du fichier JSON
- Gérer les erreurs HTTP et le cas d'un vol introuvable
- Ajouter des tests unitaires sur les composants et le service
- Charger les pages en lazy loading

## Auteur

Martin Baras, étudiant en Master 2 MIAGE à l'Université Côte d'Azur.
