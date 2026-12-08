// Contenus du site regroupés ici pour les modifier facilement.

export const ICONS = {
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  mob: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  glob: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  ai: '<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v5M9.5 10.5h5"/>',
  iot: '<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/><rect x="10" y="10" width="4" height="4" rx="1"/>',
  sec: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  ops: '<path d="M7 8a4 4 0 1 0 0 8c3 0 7-8 10-8a4 4 0 1 1 0 8c-3 0-7-8-10-8z"/>',
  bi: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
};

export const SERVICES = [
  { icon: 'web', color: '#1463F3', bg: '#EAF1FF', eyebrow: 'WEB · SAAS', title: 'Applications web', text: 'Plateformes, SaaS et outils métiers sur mesure, rapides et évolutifs.', points: ['Tableaux de bord & back-office', 'API & intégrations', 'Hébergement & maintenance'], service: 'Application web' },
  { icon: 'mob', color: '#E2551A', bg: '#FFF0E8', eyebrow: 'IOS · ANDROID', title: 'Applications mobiles', text: 'Apps natives ou cross-platform, de la conception UX/UI au déploiement sur les stores.', points: ['React Native / Flutter', 'UX/UI mobile', 'Publication sur les stores'], service: 'Application mobile' },
  { icon: 'glob', color: '#0891B2', bg: '#E0F5FA', eyebrow: 'VITRINE · E-COMMERCE', title: 'Sites web', text: 'Sites vitrines et boutiques en ligne modernes, rapides et optimisés pour Google.', points: ['Design sur mesure', 'SEO intégré', 'Rapide et responsive'], service: 'Site web' },
  { icon: 'ai', color: '#7C3AED', bg: '#F1E8FF', eyebrow: 'IA GÉNÉRATIVE', title: 'Chatbots & agents IA', text: 'Assistants intelligents et agents qui répondent à vos clients et automatisent vos tâches.', points: ['Chatbot service client', 'Agents d’automatisation', 'Intégration GPT / Claude'], service: 'IA · Chatbot / agent' },
  { icon: 'iot', color: '#16A34A', bg: '#E7F7EE', eyebrow: 'OBJETS CONNECTÉS', title: 'IoT, drones & robots', text: 'Capteurs, drones et robots connectés, pilotés par vos données en temps réel.', points: ['Capteurs & télémétrie', 'Drones et robots pilotés', 'Plateformes temps réel'], service: 'IoT · Drone / robot' },
  { icon: 'sec', color: '#DC2626', bg: '#FDECEC', eyebrow: 'SÉCURITÉ', title: 'Cybersécurité', text: 'Audit, protection et surveillance de vos systèmes, applications et données.', points: ['Audit & tests d’intrusion', 'Protection des données', 'Surveillance continue'], service: 'Cybersécurité' },
  { icon: 'ops', color: '#4F46E5', bg: '#ECEBFF', eyebrow: 'CLOUD', title: 'DevOps & Cloud', text: 'Infrastructure fiable et déploiements automatisés pour livrer plus vite.', points: ['CI/CD automatisé', 'Docker & Kubernetes', 'Monitoring & alertes'], service: 'DevOps & Cloud' },
  { icon: 'bi', color: '#D97706', bg: '#FEF3E2', eyebrow: 'DATA', title: 'Business Intelligence', text: 'Tableaux de bord et analyses pour décider avec vos propres données.', points: ['Tableaux de bord interactifs', 'Reporting automatique', 'Analyse de données'], service: 'Business Intelligence' },
];

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.service), 'Autre'];

export const STACK = [
  ['React', 'Frontend'], ['Next.js', 'Frontend'], ['Node.js', 'Backend'], ['Express', 'Backend'], ['Python', 'Backend'],
  ['Flutter', 'Mobile'], ['React Native', 'Mobile'], ['MongoDB', 'Database'], ['PostgreSQL', 'Database'],
  ['Docker', 'Cloud'], ['Kubernetes', 'Cloud'], ['AWS', 'Cloud'], ['OpenAI GPT', 'IA'], ['Claude', 'IA'],
  ['n8n', 'Automation'], ['Power BI', 'BI'], ['ESP32 · Arduino', 'IoT'], ['ROS', 'IoT'],
];

export const STACK_COLORS = {
  Frontend: '#1463F3', Backend: '#16A34A', Mobile: '#7C3AED', Database: '#D97706', Cloud: '#0891B2',
  IA: '#FF6B2C', Automation: '#DB2777', BI: '#CA8A04', IoT: '#0F766E',
};

export const FAQ = [
  ['Quels services propose CYT IA ?', 'Applications web et mobiles, sites web, IA (chatbots, agents), IoT (drones, robots), cybersécurité, DevOps et Business Intelligence.'],
  ['Combien coûte un projet ?', 'Chaque projet est chiffré sur mesure selon son périmètre. Envoyez-nous votre besoin et on vous prépare un devis.'],
  ['Combien de temps faut-il pour livrer ?', 'Cela dépend de la taille du projet : [DÉLAI TYPE]. On fixe un planning clair dès le départ.'],
  ['Assurez-vous le suivi après le lancement ?', '[VOTRE OFFRE DE MAINTENANCE] : monitoring, corrections et nouvelles fonctionnalités.'],
];

export const CONTACT = {
  phone: '[TÉLÉPHONE]',
  email: '[EMAIL]',
  city: 'Tunis, Tunisie',
  responseTime: '[DÉLAI]',
};
