export type Locale = "en" | "fr";

export const LOCALES: readonly Locale[] = ["en", "fr"] as const;

export type MessageKey =
  | "nav.product"
  | "nav.pricing"
  | "nav.login"
  | "nav.signup"
  | "nav.dashboard"
  | "nav.assets"
  | "nav.settings"
  | "nav.logout"
  | "home.title"
  | "home.subtitle"
  | "home.ctaPrimary"
  | "home.ctaSecondary"
  | "auth.email"
  | "auth.password"
  | "auth.company"
  | "auth.signin"
  | "auth.signup"
  | "auth.haveAccount"
  | "auth.noAccount"
  | "auth.logout"
  | "app.welcome"
  | "app.kpis.title"
  | "app.kpis.dau"
  | "app.kpis.wau"
  | "app.kpis.mau"
  | "assets.title"
  | "assets.subtitle"
  | "assets.new"
  | "assets.name"
  | "assets.category"
  | "assets.location"
  | "assets.status"
  | "assets.add"
  | "settings.title"
  | "settings.language"
  | "settings.firebaseMissing";

export const EN: Record<MessageKey, string> = {
  "nav.product": "Product",
  "nav.pricing": "Pricing",
  "nav.login": "Log in",
  "nav.signup": "Sign up",
  "nav.dashboard": "Dashboard",
  "nav.assets": "Assets",
  "nav.settings": "Settings",
  "nav.logout": "Log out",
  "home.title": "AssetOps — Asset Management for B2B Teams",
  "home.subtitle":
    "Track assets, lifecycle, and usage across locations. Built for operations, IT, and finance.",
  "home.ctaPrimary": "Go to dashboard",
  "home.ctaSecondary": "Create an account",
  "auth.email": "Work email",
  "auth.password": "Password",
  "auth.company": "Company name",
  "auth.signin": "Log in",
  "auth.signup": "Create account",
  "auth.haveAccount": "Already have an account?",
  "auth.noAccount": "No account yet?",
  "auth.logout": "Log out",
  "app.welcome": "Welcome back",
  "app.kpis.title": "KPI Snapshot",
  "app.kpis.dau": "DAU",
  "app.kpis.wau": "WAU",
  "app.kpis.mau": "MAU",
  "assets.title": "Assets",
  "assets.subtitle": "A lightweight asset registry for your team.",
  "assets.new": "New asset",
  "assets.name": "Name",
  "assets.category": "Category",
  "assets.location": "Location",
  "assets.status": "Status",
  "assets.add": "Add asset",
  "settings.title": "Settings",
  "settings.language": "Language",
  "settings.firebaseMissing":
    "Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE_* environment variables, then restart the dev server.",
};

export const FR: Record<MessageKey, string> = {
  "nav.product": "Produit",
  "nav.pricing": "Tarifs",
  "nav.login": "Connexion",
  "nav.signup": "Inscription",
  "nav.dashboard": "Tableau de bord",
  "nav.assets": "Actifs",
  "nav.settings": "Paramètres",
  "nav.logout": "Déconnexion",
  "home.title": "AssetOps — Gestion d’actifs pour équipes B2B",
  "home.subtitle":
    "Suivez vos actifs, leur cycle de vie et leur utilisation sur plusieurs sites. Conçu pour Ops, IT et Finance.",
  "home.ctaPrimary": "Aller au tableau de bord",
  "home.ctaSecondary": "Créer un compte",
  "auth.email": "Email professionnel",
  "auth.password": "Mot de passe",
  "auth.company": "Nom de l’entreprise",
  "auth.signin": "Se connecter",
  "auth.signup": "Créer un compte",
  "auth.haveAccount": "Vous avez déjà un compte ?",
  "auth.noAccount": "Pas encore de compte ?",
  "auth.logout": "Déconnexion",
  "app.welcome": "Ravi de vous revoir",
  "app.kpis.title": "Aperçu des KPIs",
  "app.kpis.dau": "DAU",
  "app.kpis.wau": "WAU",
  "app.kpis.mau": "MAU",
  "assets.title": "Actifs",
  "assets.subtitle": "Un registre d’actifs léger pour votre équipe.",
  "assets.new": "Nouvel actif",
  "assets.name": "Nom",
  "assets.category": "Catégorie",
  "assets.location": "Site",
  "assets.status": "Statut",
  "assets.add": "Ajouter l’actif",
  "settings.title": "Paramètres",
  "settings.language": "Langue",
  "settings.firebaseMissing":
    "Firebase n’est pas configuré. Ajoutez les variables d’environnement NEXT_PUBLIC_FIREBASE_*, puis redémarrez le serveur de dev.",
};

export const MESSAGES: Record<Locale, Record<MessageKey, string>> = {
  en: EN,
  fr: FR,
};

