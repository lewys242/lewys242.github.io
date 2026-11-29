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
      tds: []
    }
  ]
};
