# Lunetterie - Site e-commerce de lunettes

Architecture professionnelle pour un site de vente de lunettes en ligne.

## Stack technique

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Search**: Meilisearch
- **Deployment**: Vercel

## Structure du projet

```
web/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (marketing)/        # Pages marketing
│   │   ├── (shop)/            # Pages boutique
│   │   ├── (account)/         # Pages compte client
│   │   └── (admin)/           # Pages admin
│   ├── components/
│   │   ├── ui/                # Composants UI réutilisables
│   │   ├── features/          # Composants métier
│   │   └── layouts/           # Layouts partagés
│   ├── lib/
│   │   ├── db/                # Prisma client
│   │   ├── utils/             # Utilitaires
│   │   └── auth/              # Authentification
│   └── types/                 # Types TypeScript
├── prisma/
│   └── schema.prisma          # Schéma de base de données
└── public/                    # Assets statiques
```

## Modules métier

- **Catalog** - Gestion produits, catégories, marques, filtres avancés
- **Cart & Checkout** - Panier persistant, Stripe Checkout
- **Prescription** - Formulaires ordonnance, validation
- **Virtual Try-On** - Essayage virtuel AR
- **Authentication** - Comptes clients, adresses, historiques
- **Reviews & Ratings** - Avis vérifiés
- **Admin** - Dashboard, gestion stocks, commandes, analytics

## Installation

```bash
# Installer les dépendances
cd web
npm install

# Configurer les variables d'environnement
cp .env.example .env.local

# Initialiser Prisma
npx prisma migrate dev

# Lancer le serveur de développement
npm run dev
```

## Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run lint     # Linting
```

## License

MIT
