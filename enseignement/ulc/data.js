/* =====================================================================
   ESPACE ULC — seul fichier à modifier pour cette école.
   Ne jamais mentionner une autre école dans ce fichier.
   ===================================================================== */
window.SITE = {
  // Adresse publique de cet espace (sert à fabriquer les QR codes)
  baseUrl: "https://lewys242.github.io/enseignement/ulc/",

  ecole: {
    sigle: "ULC",
    nom: "Université Libre du Congo"
  },

  enseignant: {
    nom: "Clevy AMEGBOH",
    titre: "Ingénieur systèmes et réseaux — Enseignant",
    email: "amegbohclevy1@gmail.com",
    // Laisser vide ("") pour ne pas afficher le lien
    linkedin: "",
    portfolio: ""
  },

  cours: [
    {
      id: "adminlinux",
      code: "LINUX",          // à remplacer par le code du cours dans les références ULC
      titre: "Administration des systèmes Linux",
      niveau: "Licence",
      environnement: "Debian 13 arm64 (netinst)",
      resume: "Installer, configurer et administrer un serveur Debian : comptes, droits, services, réseau et SSH.",
      tds: [
        {
          id: "td01",
          titre: "TD n°1 — Synthèse du chapitre 1 : système de fichiers et commandes",
          publie: "2026-12-03",
          remise: "",            // TD de synthèse non noté
          duree: "1 h 30",
          objectifs: [
            "Parler au shell : commande, option, argument, aide et raccourcis clavier",
            "Se déplacer dans l'arborescence avec des chemins absolus et relatifs",
            "Créer, copier, renommer et supprimer des fichiers et des dossiers",
            "Lire un fichier, rediriger un résultat et enchaîner des commandes",
            "Chercher un mot avec grep et un fichier avec find"
          ],
          pdf: "docs/adminlinux/td01.pdf?v=20261203a",
          ressources: [],
          errata: [],
          corrige: null,
          parametres: null
        },
        {
          id: "td02",
          titre: "TD n°2 — Synthèse du chapitre 2 : utilisateurs, groupes et permissions",
          publie: "2026-12-17",
          remise: "",            // TD de synthèse non noté
          duree: "1 h 30",
          objectifs: [
            "Lire les comptes et repérer UID, groupe principal, répertoire et shell",
            "Créer des comptes et un groupe, gérer groupes principal et secondaires",
            "Lire et modifier les permissions avec chmod (lettres et octal)",
            "Changer le propriétaire avec chown et reconnaître les bits SUID, SGID et sticky",
            "Donner un droit précis à une personne avec une ACL",
            "Élever ses privilèges avec sudo et limiter un compte avec visudo"
          ],
          pdf: "docs/adminlinux/td02.pdf?v=20261217a",
          ressources: [],
          errata: [],
          corrige: null,
          parametres: null
        }
      ]
    },

    /* ------------------------------------------------------------- */
    {
      id: "admwindows",
      code: "MIAGE",          // à remplacer par le code du cours dans les références ULC
      titre: "Administration Windows Server",
      niveau: "Licence",
      environnement: "Windows Server 2022 (VirtualBox)",
      resume: "Installer, configurer et administrer Windows Server : rôles et services réseau.",
      tds: [
        {
          id: "td02",
          titre: "TD n°2 — Installer un serveur DHCP en mode graphique",
          publie: "2026-12-15",
          remise: "",            // date de remise à renseigner
          duree: "1 h 30",
          objectifs: [
            "Installer le rôle Serveur DHCP avec l'assistant Ajout de rôles et de fonctionnalités",
            "Terminer la configuration post-installation du rôle",
            "Créer une étendue avec une exclusion et ses options (passerelle, DNS, domaine) dans la console DHCP",
            "Vérifier qu'un client reçoit sa configuration et lire un bail",
            "Créer une réservation pour donner toujours la même adresse à une machine",
            "Désactiver et réactiver une étendue, et lire ses statistiques"
          ],
          pdf: "docs/admwindows/td02.pdf?v=20261215b",
          ressources: [
            { label: "VirtualBox — téléchargements", url: "https://www.virtualbox.org/wiki/Downloads" }
          ],
          errata: [],
          corrige: null,
          parametres: null
        }
      ]
    }
  ]
};
