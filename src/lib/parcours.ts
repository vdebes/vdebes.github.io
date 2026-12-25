export interface Poste { periode: string; role: string; ou: string; contexte: string; apports: string[]; }

export const POSTES_FR: Poste[] = [
	{
		periode: '2024 — aujourd\'hui', role: 'Tech lead', ou: 'Synapsun',
		contexte: 'Distributeur B2B de solutions photovoltaïques. Plateforme Symfony pour les clients, adossée à un système d\'information métier.',
		apports: [
			'Décisions d\'architecture et standards d\'ingénierie de la plateforme ; encadrement du développeur qui y travaille.',
			'Introduction de l\'architecture hexagonale, et d\'un skill d\'agent qui mesure l\'écart du code à cette architecture cible et produit un plan de remédiation pondéré.',
			'Stratégie de tests du projet.',
			'Ingénierie augmentée par l\'IA au quotidien (Claude Code, serveurs MCP, skills d\'agents) ; ateliers internes pour former l\'équipe à ces outils.',
		],
	},
	{
		periode: '2023 — 2024', role: 'Développeur web senior', ou: 'Karburan',
		contexte: 'Start-up éditant un SaaS en marque blanche pour le portage salarial.',
		apports: [
			'Extraction et isolation d\'un contexte borné dans une base de code qui visait le DDD mais restait couplée entre modules.',
			'Implémentation du module extrait en CQRS, dans un monolithe modulaire DDD (Symfony 6, PHP 8).',
		],
	},
	{
		periode: '2023', role: 'Lead développeur web', ou: 'Signitic (Groupe Positive)',
		contexte: 'Start-up éditant un SaaS de gestion centralisée des signatures email pour les entreprises.',
		apports: [
			'Migration de Symfony 3 vers 6 et de PHP 7 vers 8.',
			'Mise en place d\'un socle qualité : tests unitaires et smoke tests, analyse statique, style de code ; pipeline d\'intégration continue GitHub Actions.',
			'Refactoring du code historique sécurisé par des tests en amont ; propositions d\'architecture (ADR, architecture hexagonale) ; analyse des risques techniques.',
		],
	},
	{
		periode: '2022 — 2023', role: 'Développeur backend senior', ou: 'PlayPlay',
		contexte: 'Scale-up éditant une plateforme SaaS de création vidéo pour les entreprises.',
		apports: [
			'API REST en Laravel 9 / PHP 8.1.',
			'Participation à la migration d\'une architecture MVC vers une architecture hexagonale.',
			'Rédaction de règles de code et d\'ADR ; membre actif de la guilde backend.',
		],
	},
	{
		periode: '2019 — 2022', role: 'Ingénieur backend', ou: 'Bedrock Streaming (consultant Norsys)',
		contexte: 'Infrastructure de streaming servant des millions d\'utilisateurs (M6+, RTL+, Salto).',
		apports: [
			'API « Backend for Frontend » pour le web, la TV et le mobile : PHP asynchrone, architecture hexagonale, Symfony 4.',
			'Migration d\'un microservice vers AWS, et de la couche de cache CloudFront vers Fastly avec Terraform.',
			'TDD et BDD (Behat) sur les fonctionnalités critiques ; animation de coding dojos ; Scrum Master à l\'occasion.',
			'L\'environnement où j\'ai consolidé l\'architecture hexagonale, le PHP asynchrone à grande échelle et une discipline de test exigeante.',
		],
	},
	{
		periode: '2018 — 2019', role: 'Développeur backend', ou: 'Mister Auto (consultant Norsys)',
		contexte: 'E-commerce de pièces automobiles présent sur plusieurs marchés européens.',
		apports: [
			'Analyse et re-spécification de systèmes historiques peu documentés, pour éclairer les décisions de modernisation.',
			'Maintien en condition opérationnelle du code PHP 5 ; back-office en Symfony 3 ; API HTTP avec Zend Expressive.',
		],
	},
	{
		periode: '2015 — 2018', role: 'Développeur web, apprenti puis junior', ou: 'Start-up du marketing relationnel',
		contexte: 'Deux ans d\'alternance puis un CDI dans la même entreprise.',
		apports: [
			'Back-office CodeIgniter, sujet de mon <a href="/memoire/">mémoire sur la dette technique</a>.',
			'API internes et REST en Symfony 2 et 3 ; tests unitaires, fonctionnels et Behat.',
			'Internationalisation de la plateforme ; conception d\'un système générique de gestion de fichiers.',
		],
	},
	{
		periode: '2013 — 2014', role: 'Consultant web indépendant', ou: 'Auto-entreprise',
		contexte: 'Sites Drupal 7, boutiques Prestashop, référencement.',
		apports: [],
	},
	{
		periode: '2004 — 2010', role: 'Agent commercial indépendant', ou: 'Hubexim Industries',
		contexte: 'Agent d\'usine rémunéré à la commission pour des fabricants d\'outillage à main, principalement italiens, et négoce d\'outillage électroportatif avec un importateur belge.',
		apports: [],
	},
];

export const POSTES_EN: Poste[] = [
	{
		periode: '2024 — present', role: 'Tech lead', ou: 'Synapsun',
		contexte: 'B2B distributor of photovoltaic solutions. A Symfony customer portal backed by a business information system.',
		apports: [
			'Own architectural decisions and engineering standards for the platform; lead and mentor the engineer working on it.',
			'Introduced hexagonal architecture, and an agent skill that scores the codebase against this target architecture and produces a weighted remediation plan.',
			'Drove the testing strategy.',
			'AI-augmented engineering day to day (Claude Code, MCP servers, agent skills); internal workshops to train the team on these tools.',
		],
	},
	{
		periode: '2023 — 2024', role: 'Senior web developer', ou: 'Karburan',
		contexte: 'Start-up building a white-label SaaS for wage portage services.',
		apports: [
			'Extracted and isolated a bounded context from a codebase that aimed for DDD but still carried coupling between modules.',
			'Implemented the extracted module with CQRS, in a DDD modular monolith (Symfony 6, PHP 8).',
		],
	},
	{
		periode: '2023', role: 'Lead web developer', ou: 'Signitic (Groupe Positive)',
		contexte: 'Start-up building a centralized email signature management SaaS for enterprises.',
		apports: [
			'Migrated from Symfony 3 to 6 and from PHP 7 to 8.',
			'Introduced a quality baseline: unit and smoke tests, static analysis, code style; GitHub Actions CI pipeline.',
			'Refactored legacy code behind upstream tests; proposed architectural improvements (ADRs, hexagonal architecture); technical risk analysis.',
		],
	},
	{
		periode: '2022 — 2023', role: 'Senior backend developer', ou: 'PlayPlay',
		contexte: 'Scale-up building a SaaS video creation platform for enterprises.',
		apports: [
			'REST APIs in Laravel 9 / PHP 8.1.',
			'Contributed to the migration from MVC to hexagonal architecture.',
			'Wrote coding guidelines and ADRs; active member of the Backend Guild.',
		],
	},
	{
		periode: '2019 — 2022', role: 'Backend engineer', ou: 'Bedrock Streaming (Norsys consultant)',
		contexte: 'Streaming infrastructure serving millions of users (M6+, RTL+, Salto).',
		apports: [
			'Backend-for-Frontend API for web, TV and mobile: asynchronous PHP, hexagonal architecture, Symfony 4.',
			'Migrated a microservice to AWS, and the CloudFront cache layer to Fastly with Terraform.',
			'TDD and BDD (Behat) on critical features; ran coding dojos; occasional Scrum Master.',
			'Where I solidified hexagonal architecture, async PHP at scale and disciplined testing.',
		],
	},
	{
		periode: '2018 — 2019', role: 'Backend developer', ou: 'Mister Auto (Norsys consultant)',
		contexte: 'Online auto parts retailer operating across several European markets.',
		apports: [
			'Analyzed and re-specified poorly documented legacy systems to inform modernization decisions.',
			'Kept the PHP 5 codebase running; back office in Symfony 3; HTTP APIs with Zend Expressive.',
		],
	},
	{
		periode: '2015 — 2018', role: 'Web developer, apprentice then junior', ou: 'Relationship marketing start-up',
		contexte: 'Two-year apprenticeship, then a permanent contract at the same company.',
		apports: [
			'CodeIgniter back office, the subject of my <a href="/en/thesis/">thesis on technical debt</a>.',
			'Internal and REST APIs in Symfony 2 and 3; unit, functional and Behat tests.',
			'Internationalized the platform; designed a generic file management system.',
		],
	},
	{
		periode: '2013 — 2014', role: 'Independent web consultant', ou: 'Self-employed',
		contexte: 'Drupal 7 websites, Prestashop stores, SEO.',
		apports: [],
	},
	{
		periode: '2004 — 2010', role: 'Independent sales agent', ou: 'Hubexim Industries',
		contexte: 'Commission-based factory agent for hand-tool manufacturers, mostly Italian, and power-tool trading with a Belgian importer.',
		apports: [],
	},
];
