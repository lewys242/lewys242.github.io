/* =====================================================================
   CONTENU DU SITE — c'est le seul fichier à modifier pour ajouter
   un cours, un TD, un errata ou publier un corrigé.
   Les TD d'INF2211 ci-dessous sont des EXEMPLES à remplacer.
   ===================================================================== */
window.SITE = {
  // Adresse publique de cette section (sert à fabriquer les QR codes)
  baseUrl: "https://lewys242.github.io/enseignement/",

  enseignant: {
    nom: "Clevy AMEGBOH",
    titre: "Ingénieur systèmes et réseaux — Enseignant",
    email: "amegbohclevy1@gmail.com",
    linkedin: "https://www.linkedin.com/in/clevy-amegboh-5793b8251/",
    portfolio: "https://lewys242.github.io/"
  },

  cours: [
    {
      id: "inf2211",
      code: "INF2211",
      titre: "Administration des systèmes Linux",
      niveau: "Licence 2",
      ecoles: ["ESGAE", "ULC"],
      environnement: "Debian 13 arm64 (netinst)",
      resume: "Installer, configurer et administrer un serveur Debian : comptes, droits, services, réseau et SSH.",
      tds: [
        {
          id: "td01",
          titre: "Installation de Debian 13 et premiers pas",
          publie: "2026-11-30",
          remise: "2026-12-07",
          duree: "3 h",
          objectifs: [
            "Installer Debian 13 netinst sur une machine virtuelle arm64",
            "Se repérer dans l'arborescence et le shell",
            "Mettre à jour le système avec apt"
          ],
          pdf: "docs/inf2211/td01.pdf",
          ressources: [
            { label: "Image Debian 13 netinst arm64", url: "https://www.debian.org/distrib/netinst" },
            { label: "Manuel d'installation Debian", url: "https://www.debian.org/releases/stable/installmanual" }
          ],
          errata: [],
          corrige: { date: "2026-12-08", url: "docs/inf2211/td01-corrige.pdf" },
          parametres: null
        },
        {
          id: "td02",
          titre: "Utilisateurs, groupes et droits",
          publie: "2026-12-07",
          remise: "2026-12-14",
          duree: "3 h",
          objectifs: [
            "Créer des comptes et des groupes",
            "Appliquer les droits rwx, chmod, chown",
            "Configurer sudo pour un groupe"
          ],
          pdf: "docs/inf2211/td02.pdf",
          ressources: [],
          errata: [
            { date: "2026-12-08", texte: "Exercice 3, question 2 : lire « groupe admins » et non « groupe admin »." }
          ],
          corrige: { date: "2026-12-15", url: "docs/inf2211/td02-corrige.pdf" },
          parametres: [
            { label: "Utilisateur principal", modele: "etu{n}" },
            { label: "Groupe projet", modele: "projet{n}" },
            { label: "Répertoire partagé", modele: "/srv/partage-{n}" }
          ]
        },
        {
          id: "td03",
          titre: "Configuration réseau statique et SSH",
          publie: "2026-12-14",
          remise: "2026-12-21",
          duree: "4 h",
          objectifs: [
            "Configurer une adresse IP statique",
            "Installer et sécuriser OpenSSH (clés, désactivation du mot de passe root)",
            "Vérifier la connectivité avec ip, ping et ss"
          ],
          pdf: "docs/inf2211/td03.pdf",
          ressources: [
            { label: "Debian — configuration réseau", url: "https://wiki.debian.org/NetworkConfiguration" }
          ],
          errata: [],
          corrige: { date: "2026-12-22", url: "docs/inf2211/td03-corrige.pdf" },
          parametres: [
            { label: "Réseau", modele: "10.{n}.0.0/24" },
            { label: "IP du serveur", modele: "10.{n}.0.10" },
            { label: "Passerelle", modele: "10.{n}.0.1" },
            { label: "Nom d'hôte", modele: "srv-{n}" },
            { label: "Port SSH", modele: "22{n2}" }
          ]
        }
      ]
    },
    {
      id: "admreseau",
      code: "MIAGE",
      titre: "Administration réseaux sous Linux",
      niveau: "Licence",
      ecoles: ["ULC"],
      environnement: "Debian 13",
      resume: "Services réseau sous Linux : adressage, routage, DHCP, DNS, pare-feu.",
      tds: []
    },
    {
      id: "clc3111",
      code: "CLC3111",
      titre: "Orchestration de conteneurs",
      niveau: "Licence 3",
      ecoles: ["ESGAE"],
      environnement: "Kubernetes",
      resume: "Déployer et exploiter des applications conteneurisées avec Kubernetes.",
      tds: []
    },
    {
      id: "virtcloud",
      code: "L3",
      titre: "Virtualisation des serveurs et cloud computing avancé",
      niveau: "Licence 3",
      ecoles: [],
      environnement: "",
      resume: "Hyperviseurs, virtualisation de serveurs et services cloud.",
      tds: []
    },
    {
      id: "secinfra",
      code: "L3",
      titre: "Sécurité et maintenance des infrastructures physiques",
      niveau: "Licence 3",
      ecoles: [],
      environnement: "",
      resume: "Salles serveurs, énergie, câblage, maintenance préventive et sécurité physique.",
      tds: []
    }
  ]
};
