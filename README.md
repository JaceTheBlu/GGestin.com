# GGestin.com

Portfolio de Gaëtan Gestin, construit avec [Hugo](https://gohugo.io) et un thème maison (aucune dépendance npm/Go, aucun framework JS).

## Modifier le contenu

Tout le contenu est dans `data/<langue>/` (FR et EN) :

| Fichier | Contenu |
| --- | --- |
| `author.yaml` | nom, photo, phrases du hero (machine à écrire), contacts |
| `site.yaml` | description SEO, Open Graph |
| `sections/about.yaml` | présentation, réseaux, lien du CV, jauges, certifications |
| `sections/skills.yaml` | compétences |
| `sections/experiences.yaml` | expériences pro (sans `end` = « Présent ») |
| `sections/education.yaml` | formations |
| `sections/projects.yaml` | projets + boutons de filtre (filtrés par `tags`) |

Chaque section a un bloc `section:` (`enable`, `weight` pour l'ordre, `showOnNavbar`).
Les icônes acceptent le nom Font Awesome (`github`, `fab fa-github`…) si le SVG existe dans `assets/icons/`.
Les images vont dans `assets/images/` (converties automatiquement en WebP), les PDF dans `static/files/`.

## Développement

```sh
hugo server
```

Hugo **extended ≥ 0.158** requis (version de référence : 0.172.2, voir `Dockerfile`).

## Déploiement (Coolify)

Le `Dockerfile` build le site avec Hugo puis le sert avec nginx (port 80, healthcheck sur `/healthz`).

1. Coolify → *New Resource* → *Public/Private Repository* → ce dépôt, branche `main`.
2. Build Pack : **Dockerfile**. Port exposé : **80**.
3. Domaine : `https://ggestin.com` (et `https://www.ggestin.com` si besoin) — Coolify gère le certificat Let's Encrypt.
4. Activer le *webhook* / auto-deploy pour redéployer à chaque push.

## Crédits

Icônes : [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0). Police : Mulish (SIL OFL 1.1).
