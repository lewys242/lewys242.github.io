/* =====================================================================
   ESPACE ESGAE — seul fichier à modifier pour cette école.
   Ne jamais mentionner une autre école dans ce fichier.
   ===================================================================== */
window.SITE = {
  // Adresse publique de cet espace (sert à fabriquer les QR codes)
  baseUrl: "https://lewys242.github.io/enseignement/esgae/",

  ecole: {
    sigle: "ESGAE",
    nom: "École Supérieure de Gestion et d'Administration des Entreprises"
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
    /* ------------------------------------------------------------- */
    {
      id: "inf1312",
      code: "INF1312",
      titre: "Système d'exploitation et initiation à Linux",
      niveau: "Licence 1",
      semestre: "Semestre 1",
      environnement: "",
      resume: "Comprendre les fonctions d'un système d'exploitation moderne et maîtriser l'utilisation fondamentale d'un poste Linux.",
      support: "docs/inf1312/support-de-cours.pdf?v=20261129k",
      affiche: "docs/inf1312/affiche-qr-classe.pdf?v=20261129k",
      objectif: "Permettre à l'étudiant de comprendre les fonctions d'un système d'exploitation moderne et de maîtriser l'utilisation fondamentale d'un poste Linux : installation, configuration, ligne de commande, gestion des utilisateurs et des processus.",
      prerequis: [],
      volume: "",
      evaluation: ["Devoirs et participation en classe : 10 %", "Contrôle continu : 20 %", "Travaux pratiques et projet : 20 %", "Examen final, écrit et pratique : 50 %"],
      chapitres: [
        { titre: "Introduction — Historique des systèmes d'exploitation et de Linux", sections: ["Des origines aux systèmes multitâches et multiutilisateurs", "UNIX, GNU et le logiciel libre", "Le noyau Linux, Debian et Ubuntu", "Les systèmes d'exploitation contemporains"] },
        { titre: "Chapitre 1 — Rôle d'un système d'exploitation", sections: ["Couches matérielles, noyau et espace utilisateur", "Processus et ordonnancement", "Mémoire et fichiers", "Panorama : Windows, Linux, macOS et Android"] },
        { titre: "Chapitre 2 — Installation et prise en main de Linux", sections: ["Distribution et choix", "Installation et partitionnement", "Environnements de bureau", "Gestion des paquets"] },
        { titre: "Chapitre 3 — Ligne de commande sous Linux", sections: ["Arborescence normalisée", "Navigation et manipulation de fichiers", "Redirections, tubes et filtres", "Recherche et traitement de texte"] },
        { titre: "Chapitre 4 — Utilisateurs, droits et processus", sections: ["Comptes et groupes", "Permissions et propriétaires", "Élévation de privilèges", "Surveillance des processus"] },
        { titre: "Chapitre 5 — Automatisation et diagnostic", sections: ["Variables et premiers scripts shell", "Tâches planifiées", "Journaux du système", "Diagnostic d'un démarrage défaillant"] },
        { titre: "Conclusion, bibliographie et annexes", sections: ["Conclusion générale", "Bibliographie", "Annexe 1 — Tableau de synthèse des commandes Linux", "Annexe 2 — Liste de contrôle des compétences avant l'examen"] }
      ],
      tds: [
        {
          id: "td01",
          titre: "TD n°1 — Synthèse du chapitre 1 : rôle d'un système d'exploitation",
          publie: "2026-11-29",
          remise: "",            // TD de synthèse non noté
          duree: "1 h 30",
          objectifs: [
            "Distinguer le matériel, le noyau et l'espace utilisateur sur un vrai ordinateur",
            "Observer des processus, leur PID et l'ordonnancement, puis arrêter un processus",
            "Mesurer la mémoire vive, la mémoire virtuelle et repérer le système de fichiers",
            "Découvrir le noyau de son téléphone et comparer Windows, Linux, macOS et Android"
          ],
          pdf: "docs/inf1312/td01.pdf?v=20261129k",
          ressources: [
            { label: "Support de cours — chapitre 1", url: "docs/inf1312/support-de-cours.pdf?v=20261129k" }
          ],
          errata: [],
          corrige: null,
          parametres: null
        },
      ]
    },

    /* ------------------------------------------------------------- */
    {
      id: "inf2211",
      code: "INF2211",
      titre: "Administration Linux",
      niveau: "Licence 2",
      semestre: "Semestre 3",
      environnement: "Debian 13 arm64 (netinst)",
      resume: "Administrer un système GNU/Linux en ligne de commande : comptes, droits, services, réseau, scripts et journaux.",
      support: "docs/inf2211/support-de-cours.pdf?v=20261129k",
      affiche: "docs/inf2211/affiche-qr-classe.pdf?v=20261129k",
      objectif: "Rendre l'étudiant capable d'administrer un système GNU/Linux en ligne de commande et d'acquérir le socle indispensable aux travaux de déploiement et d'intégration continue du cycle.",
      prerequis: ["INF1312 Système d'exploitation et initiation à Linux", "INF1212 Introduction aux réseaux informatiques"],
      volume: "CM 8 h · TD 4 h · TP 14 h · TPE 4 h — 3 crédits",
      evaluation: ["Participation et cahier de laboratoire : 10 %", "Contrôle continu : 15 %", "Travaux pratiques notés et projet : 35 %", "Examen final, écrit et pratique sur machine : 40 %"],
      chapitres: [
        { titre: "Introduction générale", sections: ["Qu'est-ce qu'un système d'exploitation", "Historique et genèse de Linux", "Notions de noyau et de distribution"] },
        { titre: "Chapitre 1 — Système de fichiers et commandes", sections: ["Le shell et la ligne de commande", "Arborescence normalisée", "Commandes de navigation et de manipulation", "Redirections, tubes et filtres", "Recherche et traitement de texte"] },
        { titre: "Chapitre 2 — Utilisateurs, groupes et permissions", sections: ["Comptes et groupes", "Permissions, propriétaires et bits spéciaux", "Listes de contrôle d'accès (ACL)", "Élévation de privilèges et sudo"] },
        { titre: "Chapitre 3 — Processus, services et paquets", sections: ["Processus et signaux", "Gestionnaire de services (systemd)", "Gestion des paquets", "Tâches planifiées"] },
        { titre: "Chapitre 4 — Réseau et services courants", sections: ["Configuration réseau", "Serveur SSH et accès par clés", "Serveur Web et serveur de fichiers", "Pare-feu local"] },
        { titre: "Chapitre 5 — Scripts et journaux", sections: ["Scripts shell : variables, tests, boucles", "Fonctions et arguments", "Journalisation du système", "Analyse d'un incident à partir des journaux"] }
      ],
      tds: [
        {
          id: "td01",
          titre: "TD n°1 — Synthèse du chapitre 1 : système de fichiers et commandes",
          publie: "2026-11-29",
          remise: "",            // TD de synthèse non noté
          duree: "1 h 30",
          objectifs: [
            "Parler au shell : commande, option, argument, aide et raccourcis clavier",
            "Se déplacer dans l'arborescence avec des chemins absolus et relatifs",
            "Créer, copier, renommer et supprimer des fichiers et des dossiers",
            "Lire un fichier, rediriger un résultat et enchaîner des commandes",
            "Chercher un mot avec grep et un fichier avec find"
          ],
          pdf: "docs/inf2211/td01.pdf?v=20261129k",
          ressources: [
            { label: "Support de cours — chapitre 1", url: "docs/inf2211/support-de-cours.pdf?v=20261129k" }
          ],
          errata: [],
          corrige: null,
          parametres: null
        },
        {
          id: "td02",
          titre: "TD n°2 — Synthèse du chapitre 2 : utilisateurs, groupes et permissions",
          publie: "2026-12-11",
          remise: "",            // TD de synthèse non noté
          duree: "1 h 30",
          objectifs: [
            "Lire les comptes d'un système (UID, groupes, /etc/passwd) et repérer les comptes de service",
            "Créer des utilisateurs et un groupe, puis ajouter un utilisateur à un groupe",
            "Lire et modifier les permissions avec chmod, en lettres et en octal",
            "Changer le propriétaire avec chown et reconnaître les bits SUID, SGID et sticky",
            "Donner un droit précis à une personne avec une ACL, puis déléguer une commande avec sudo"
          ],
          pdf: "docs/inf2211/td02.pdf?v=20261211a",
          ressources: [
            { label: "Support de cours — chapitre 2", url: "docs/inf2211/support-de-cours.pdf?v=20261129k" }
          ],
          errata: [],
          corrige: null,
          parametres: null
        },
        /* MODÈLE DE TD — copier ce bloc (sans les lignes de commentaire) pour publier un TD :
        {
          id: "td01",
          titre: "Mission de TP — Système de fichiers et commandes",
          publie: "2026-12-01",
          remise: "2026-12-08",
          duree: "3 h",
          objectifs: ["...", "..."],
          pdf: "docs/inf2211/td01.pdf?v=20261129k",
          ressources: [ { label: "...", url: "https://..." } ],
          errata: [],
          corrige: { date: "2026-12-09", url: "docs/inf2211/td01-corrige.pdf?v=20261129k" },
          parametres: [
            { label: "Réseau", modele: "10.{n}.0.0/24" },
            { label: "Nom d'hôte", modele: "srv-{n}" }
          ]
        },
        */
      ]
    },

    /* ------------------------------------------------------------- */
    {
      id: "clc3111",
      code: "CLC3111",
      titre: "Orchestration de conteneurs",
      niveau: "Licence 3 — parcours DevOps",
      semestre: "",
      environnement: "Cluster k3s (2 machines virtuelles)",
      resume: "Déployer, exposer, configurer et exploiter des applications conteneurisées sur Kubernetes, puis automatiser l'infrastructure.",
      support: "docs/clc3111/support-de-cours.pdf?v=20261129k",
      affiche: "docs/clc3111/affiche-qr-classe.pdf?v=20261129k",
      objectif: "Rendre l'étudiant capable de déployer, d'exposer, de configurer et d'exploiter des applications conteneurisées sur un cluster Kubernetes, puis d'automatiser la création de l'infrastructure et les déploiements. Fil rouge : l'entreprise fictive « Congo Logistique », dont on déploie le site web et la base de données au fil des chapitres.",
      prerequis: ["INF2211 Administration Linux", "Notions de virtualisation et de réseaux IP"],
      volume: "",
      evaluation: ["Participation et cahier de laboratoire : 10 %", "Contrôle continu : 15 %", "Travaux pratiques notés et projet : 35 %", "Examen final, écrit et pratique sur machine : 40 %"],
      chapitres: [
        { titre: "Chapitre 1 — Des conteneurs à l'orchestration", sections: ["Comprendre les conteneurs avant Kubernetes", "Le rôle de l'orchestrateur", "L'architecture d'un cluster Kubernetes", "kubectl, l'outil pour parler au cluster"] },
        { titre: "Chapitre 2 — Déployer des applications", sections: ["Le Pod, la plus petite unité", "Écrire un fichier YAML", "Espaces de noms, étiquettes et sélecteurs", "ReplicaSet et Deployment"] },
        { titre: "Chapitre 3 — Exposer les applications", sections: ["Le réseau des Pods", "Le Service et ses types", "Le DNS interne", "L'Ingress, la porte d'entrée web"] },
        { titre: "Chapitre 4 — Configurer les applications", sections: ["La ConfigMap", "Le Secret", "Configuration par variables et par fichier", "Quand la configuration change"] },
        { titre: "Chapitre 5 — Stockage persistant", sections: ["PV, PVC et StorageClass", "Une base MariaDB persistante", "Le StatefulSet", "Persistant ne veut pas dire sauvegardé"] },
        { titre: "Chapitre 6 — Exploiter une application en production", sections: ["Ressources : réservations et limites", "Les sondes", "Mettre à jour sans couper le site", "La mise à l'échelle automatique (HPA)"] },
        { titre: "Chapitre 7 — Outillage et diagnostic", sections: ["Helm, le gestionnaire de paquets", "Une méthode de diagnostic", "Les quatre commandes du diagnostic", "Les pannes courantes"] },
        { titre: "Chapitre 8 — Automatiser l'infrastructure et les déploiements", sections: ["L'infrastructure décrite par le code", "Git, Terraform et Ansible", "La chaîne complète", "Déploiement continu et GitOps, en aperçu"] }
      ],
      tds: [
        {
          id: "tp1",
          titre: "TP n°1 — Prendre en main un cluster Kubernetes",
          publie: "2026-11-29",
          remise: "",            // date de remise du compte rendu, ex. "2026-12-10"
          duree: "1 h 30 en salle + suite à la maison",
          objectifs: [
            "Installer un cluster Kubernetes de 2 machines avec k3s (PC Windows ou Mac)",
            "Vérifier le cluster et savoir à quel cluster on parle (le contexte)",
            "Retrouver les composants du cluster vus en cours",
            "Observer la réconciliation : Kubernetes corrige seul l'écart entre ce qu'on veut et ce qui existe",
            "Publier le site Congo Logistique et le voir dans le navigateur"
          ],
          pdf: "docs/clc3111/tp1.pdf?v=20261130a",
          ressources: [
            { label: "PC Windows — VirtualBox 7 (lien « Windows hosts »)", url: "https://www.virtualbox.org/wiki/Downloads" },
            { label: "PC Windows — Ubuntu Server LTS (image ISO)", url: "https://ubuntu.com/download/server" },
            { label: "Mac — UTM", url: "https://mac.getutm.app" },
            { label: "Mac — Ubuntu Server LTS pour ARM (image ISO)", url: "https://ubuntu.com/download/server/arm" },
            { label: "k3s v1.37.1+k3s1 — fichiers téléchargés dans la VM à l'étape 0.6", url: "https://github.com/k3s-io/k3s/releases/tag/v1.37.1%2Bk3s1" },
            { label: "Étape 8 — le fichier du site Congo Logistique", url: "docs/clc3111/congo-logistique.yaml" },
            { label: "Documentation Kubernetes en français", url: "https://kubernetes.io/fr/docs/" }
          ],
          errata: [],
          corrige: null,
          parametres: null       // plan d'adressage identique pour toute la classe
        }
      ]
    }
  ]
};
