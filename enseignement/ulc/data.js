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
      id: "admreseau",
      code: "MIAGE",
      titre: "Administration réseaux sous Linux",
      niveau: "Licence",
      environnement: "Debian 13",
      resume: "Services réseau sous Linux : adressage, routage, DHCP, DNS, pare-feu.",
      tds: []
    },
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
          titre: "TD n°2 — Installer et configurer un serveur DHCP",
          publie: "2026-12-03",
          remise: "",            // date de remise à renseigner
          duree: "1 h 30",
          objectifs: [
            "Installer le rôle Serveur DHCP sur Windows Server",
            "Créer une étendue avec une exclusion et ses options (passerelle, DNS, domaine)",
            "Vérifier qu'un client reçoit sa configuration et lire un bail",
            "Créer une réservation pour donner toujours la même adresse à une machine",
            "Refaire toute la configuration en PowerShell"
          ],
          pdf: "docs/admwindows/td02.pdf?v=20261203a",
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
