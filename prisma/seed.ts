import { PrismaClient } from "../generated/prisma";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Content below is transcribed from the two Framer prototypes.
//
// Expertise tags on publications follow the earlier prototype where that
// publication appeared there. Tags on the remaining publications are inferred
// from the title and should be reviewed by Kaja in the admin.

const AREAS = [
  {
    slug: "autonomous-warfare",
    title: "Autonomous Warfare",
    order: 1,
    hook: "How law responds when decisions over life and death are increasingly delegated to machines.",
    cardSummary:
      "I examine the limits of automation in warfare, focusing on responsibility, meaningful human control, and the capacity of international law to regulate emerging military technologies.",
    lead: "I examine the legal and ethical regulation of autonomous and AI-enabled weapons systems, with particular attention to responsibility, meaningful human control and the limits of automation in decisions affecting human life.",
    body: [
      "I specialise in the legal and ethical regulation of autonomous and AI-enabled weapons systems. My work examines how international humanitarian law responds to increasing levels of autonomy in the use of force, with particular attention to responsibility, meaningful human control, and the limits of automation in decisions affecting human life.",
      "Drawing on both doctrinal analysis and comparative research, I analyse the legal review of new weapons under Article 36 of Additional Protocol I to the Geneva Conventions, the challenges posed by software-driven systems, and the implications of emerging military technologies for accountability frameworks at national and international levels. This expertise developed through early civil society work on armed drones and was subsequently consolidated through competitive research projects on lethal autonomous weapon systems and international weapons regulation.",
    ].join("\n\n"),
  },
  {
    slug: "digital-justice",
    title: "Digital Justice",
    order: 2,
    hook: "How digital evidence reshapes accountability for international crimes.",
    cardSummary:
      "I study the legal, procedural, and ethical implications of user-generated and open-source evidence, and how digitalisation transforms investigations, prosecutions, and access to justice.",
    lead: "I work on the legal treatment of digital evidence, including user-generated evidence, open-source materials and digitally mediated documentation of international crimes.",
    body: [
      "A core area of my expertise concerns the digitalisation of international criminal justice and its impact on investigations, prosecutions, and evidentiary practices. I work on the legal treatment of digital evidence, including user-generated evidence, open-source materials, and digitally mediated documentation of international crimes.",
      "My research addresses questions of admissibility, authentication, verification, and probative value, as well as the challenges created by the scale and fragmentation of digital evidence. I examine how courts and prosecutorial authorities integrate digital materials into criminal proceedings, how algorithmic tools and data management practices affect evidentiary assessment, and how digitalisation reshapes procedural fairness and participation in justice processes.",
      "This work is informed by research projects on digital evidence in domestic and international proceedings and by engagement with emerging standards and guidelines used by international and national justice actors.",
    ].join("\n\n"),
  },
  {
    slug: "civil-society-and-justice-for-victims",
    title: "Civil Society and Justice for Victims",
    order: 3,
    hook: "How civil society contributes to accountability where institutions fall short.",
    cardSummary:
      "I work on the role of civil society organisations in documenting crimes, supporting victims, and strengthening domestic justice mechanisms through law, evidence, and policy engagement.",
    lead: "I focus on how civil society documents crimes, supports victims and witnesses, and strengthens domestic accountability mechanisms through law, evidence and policy engagement.",
    body: [
      "A central strand of my expertise concerns collaboration with civil society organisations involved in documenting international crimes, supporting victims and witnesses, and contributing to institutional and legislative reform. I focus on how civil society operates within accountability ecosystems and on the conditions under which civil society-generated documentation and analysis can meaningfully inform criminal proceedings and policy decisions, particularly at the domestic level.",
      "My engagement in this field began with a civil society-led project addressing the development and prospective use of armed unmanned systems in Poland, which introduced legal, ethical, and democratic accountability considerations into public debate on military modernisation. I later worked with Frank Bold Foundation, contributing to rights-based advocacy and legal analysis in the field of environmental protection and regulatory compliance.",
      "Most recently, this work is reflected in my role as coordinator of KOOS Coalition, a multi-organisational initiative focused on documenting international crimes and strengthening domestic accountability mechanisms. In this role, I work at the intersection of legal research, strategic coordination, and policy engagement, facilitating cooperation between civil society actors and national and international authorities, and addressing evidentiary, procedural, and protection-related challenges in the pursuit of justice for victims.",
    ].join("\n\n"),
  },
];

const PROJECTS = [
  {
    slug: "from-voices-to-verdicts-fvtv",
    acronym: "FVTV",
    title:
      "From Voices to Verdicts: The Role of User-Generated Evidence in Transforming International Criminal Justice",
    summary:
      "How user-generated evidence from smartphones, social media and digital infrastructures is reshaping international criminal justice.",
    projectType: "academic-research",
    yearStart: 2025,
    yearEnd: 2029,
    status: "ongoing",
    overview: [
      "This project examines how the digitalisation and democratisation of evidence collection are reshaping international criminal justice. It focuses on user-generated evidence produced through smartphones, social media platforms, and other digital infrastructures, including photos, videos, audio recordings, messages, metadata, satellite imagery, and geolocation data. Such materials have become central to documenting international crimes in contemporary conflicts, particularly where state authorities control information flows or where access for investigators is limited.",
      "The project analyses how user-generated evidence is integrated into investigative and prosecutorial practices at both international and domestic levels. It addresses opportunities created by the accessibility and granularity of digital materials, including insights into patterns of violence and perpetrators\u2019 intent, alongside challenges related to scale, authentication, admissibility, privacy, and procedural fairness. Particular attention is paid to the growing role of civil society organisations and open-source investigation methods in accountability processes.",
    ].join("\n\n"),
    researchDesign: [
      "The project employs a mixed-methods approach combining doctrinal legal analysis with empirical and comparative research. It includes systematic analysis of judicial decisions addressing the admissibility and probative value of user-generated evidence in cases concerning genocide, crimes against humanity, and war crimes. Discourse analysis is used to examine how digital evidence is framed within judicial reasoning, while comparative analysis identifies emerging practices across jurisdictions.",
      "Primary sources include court judgments, legal instruments, and policy documents. Secondary sources encompass academic literature, expert commentaries, and media analysis. The project is complemented by expert interviews with prosecutors, investigators, judges, and digital evidence specialists to assess practical challenges and institutional responses.",
    ].join("\n\n"),
    role: "Principal Investigator. I am responsible for the conceptual design of the project, the legal and methodological framework, and the coordination of the research team. My work focuses on the legal treatment of user-generated evidence, standards of authentication and admissibility, evidentiary infrastructures, and the role of civil society and technological actors within international criminal justice ecosystems.",
    team: "Principal Investigator, two Research Investigators, one PhD candidate",
    funder: "National Science Centre",
    programme: "OPUS 53",
    referenceNumber: "2024/53/B/HS5/02794",
    hostInstitution: "University of Wroc\u0142aw, Digital Justice Center",
    totalBudget: "PLN 1,535,506",
    featured: true,
    order: 1,
    areas: ["digital-justice", "civil-society-and-justice-for-victims"],
  },
  {
    slug: "democratization-digitalization-international-criminal-justice-digdem",
    acronym: "DIGDEM",
    title:
      "Democratization and Digitalization of International Criminal Justice. Digital Documentation of ICL Violations and the Participatory Turn (DIGDEM)",
    summary:
      "How digital documentation by civil society organisations intersects with prosecutorial and judicial processes at domestic and international levels.",
    projectType: "academic-research",
    yearStart: 2025,
    yearEnd: 2028,
    status: "ongoing",
    overview: [
      "This project examines how digitalisation and democratisation are reshaping international criminal justice, with a particular focus on the role of civil society organisations in documenting international crimes and engaging with accountability mechanisms at domestic and international levels. It responds to the growing reliance on universal jurisdiction and to the emphasis on dynamic complementarity, which places increased responsibility on domestic legal systems that are often institutionally and procedurally unprepared to handle international crimes.",
      "The project analyses how digital documentation practices developed by civil society actors intersect with prosecutorial and judicial processes, and how these practices affect the position of survivors, witnesses, and affected communities. It addresses challenges related to cooperation between civil society organisations and state authorities, the integration of civil society-generated materials into formal justice processes, and the legal and ethical risks associated with digitalisation, including data management, evidentiary standards, and protection concerns.",
      "A central aim of the project is to identify and assess models of cooperation between civil society organisations and authorities, and to develop guidance for jurisdictions with limited prior experience in investigating and prosecuting international crimes. The project also examines how digitalisation transforms the roles, responsibilities, and vulnerabilities of civil society actors operating within international criminal justice ecosystems.",
    ].join("\n\n"),
    role: "Principal Investigator. I am responsible for the conceptual design of the project, the legal and analytical framework, and the coordination of research activities across institutions. My work focuses on civil society documentation of international crimes, the legal treatment of digitally generated materials, cooperation between civil society and prosecutorial authorities, and the implications of digitalisation for accountability, participation, and protection within international criminal justice.",
    funder: "European Commission",
    programme: "Marie Sk\u0142odowska-Curie Actions",
    referenceNumber: "Grant agreement ID 101207425",
    hostInstitution: "Swansea University and Queen\u2019s University Belfast, United Kingdom",
    secondment: "UC Berkeley School of Law, Human Rights Center, United States",
    totalBudget: "EUR 276,187.92",
    featured: true,
    order: 2,
    areas: ["digital-justice", "civil-society-and-justice-for-victims"],
  },
  {
    slug: "ai-research-missiles-munitions-defence-applications-armada",
    acronym: "ARMADA",
    title: "AI Research for Missiles and Munitions and Defence Applications (ARMADA)",
    summary:
      "Legal and ethical analysis of AI-enabled missiles and munitions, with a regulatory roadmap for the European Defence Agency.",
    projectType: "applied-policy",
    yearStart: 2025,
    yearEnd: 2026,
    status: "completed",
    overview: [
      "This project addressed the use of artificial intelligence-based technologies in the domain of missiles and munitions, with a focus on the implications for international law, accountability, and future regulatory frameworks. The work responded to the rapid pace of technological development in military AI and the resulting challenges for existing legal regimes governing the use of force and weapons systems.",
      "Within the project, a comprehensive legal study was prepared, examining the current state of international law applicable to AI-enabled weapons systems in the missiles and munitions domain. The analysis covered international humanitarian law, international human rights law, arms control norms, and adjacent regulatory fields, with particular attention to responsibility, control, and foreseeability in increasingly automated systems.",
      "Beyond mapping existing legal frameworks, the study identified critical regulatory gaps and challenges posed by current and near-future applications of AI technologies. A forward-looking regulatory roadmap for the European Defence Agency was developed, addressing both present deployments and foreseeable technological trajectories, while explicitly acknowledging the uncertainty and volatility inherent in AI-driven defence innovation.",
      "Legal and ethical considerations were integrated throughout the analysis, including issues of meaningful human control, attribution of responsibility, compliance with targeting obligations, and the implications of algorithmic decision-making for accountability.",
      "The research was conducted in close consultation with AI experts, missiles and munitions specialists, and external stakeholders. This included structured expert workshops and iterative exchanges designed to ensure that the legal analysis remained grounded in realistic technological capabilities while retaining normative clarity.",
    ].join("\n\n"),
    role: "Legal expert and author of the legal and ethical analysis. I was responsible for the preparation of the legal and ethical analysis underpinning the project. This included drafting an English-language report identifying legal risks and regulatory challenges, and proposing a coherent roadmap for international regulation of AI-based technologies in the missiles and munitions domain.",
    funder: "European Defence Agency",
    projectLead: "Bulletproof sp. z o.o.",
    featured: true,
    order: 3,
    areas: ["autonomous-warfare"],
  },
  {
    slug: "in-search-of-justice-core-crimes-digital-age",
    acronym: "OPUS",
    title: "In Search of Justice for Core Crimes in the Digital Age",
    summary:
      "A new investigative model for core international crimes in an era of open-source and user-generated digital evidence.",
    projectType: "academic-research",
    yearStart: 2024,
    yearEnd: 2025,
    status: "completed",
    overview: [
      "This project addresses the transformation of investigations and prosecutions of core international crimes in response to the rapid digitalisation of evidence. It starts from the premise that large-scale international crimes can no longer be effectively investigated using exclusively analogue methods in an environment where documentation is increasingly generated, stored, and disseminated digitally.",
      "The project examines the growing reliance on open-source and user-generated evidence, including materials published by victims and witnesses on social media platforms, digital databases maintained by civil society organisations, and large-scale repositories of photos, videos, and metadata documenting crimes committed in contemporary conflicts, particularly in Ukraine. It analyses both the opportunities and risks associated with this evidentiary environment, including issues of volume, credibility, verification, authentication, and procedural fairness.",
      "A central aim of the project is to develop a new investigative model for proceedings concerning international crimes at both national and international levels, including domestic courts exercising universal jurisdiction and international criminal tribunals. The research addresses the typology of digital evidence, rules governing its collection and admissibility, standards for authentication and verification, and the implications of algorithmic management and big data analysis for evidentiary assessment. Particular attention is paid to standard-setting initiatives such as the Berkeley Protocol and to the role of civil society documentation within formal justice processes.",
    ].join("\n\n"),
    role: "Researcher. I contribute legal and analytical expertise on new forms of digital evidence, with a particular focus on user-generated evidence, open-source investigations, and documentation practices developed by civil society organisations. My work addresses the need for dedicated infrastructures to collect, manage, and archive digital evidence of international crimes, as well as the development of standards aimed at minimising legal and ethical risks associated with the use of such materials in criminal proceedings.",
    outputs: [
      "Kowalczewska, K., Demokratyzacja dokumentowania zbrodni mi\u0119dzynarodowych na potrzeby post\u0119powa\u0144 s\u0105dowych. Zasady minimalizacji ryzyk w kontek\u015bcie Protoko\u0142u z Berkeley oraz Wytycznych Biura Prokuratora Mi\u0119dzynarodowego Trybuna\u0142u Karnego, Eurojustu i Genocide Prosecution Network, in: Prawo na stra\u017cy pokoju, Krakowski Instytut Prawa Karnego, 2025.",
      "Kowalczewska, K., Nasi\u0142owski, M., Polish insights into forensic technology: the role of 3D scanners in crime scene investigations and international criminal justice, Forensic Science, vol. 1 (2025), pp. 32\u201339. DOI: 10.32782/forensic.science.2025.1.5.",
    ].join("\n"),
    referenceNumber: "2023/49/B/HS5/02623",
    hostInstitution: "Institute of Legal Sciences, Polish Academy of Sciences, Warsaw",
    projectLead: "Prof. Hanna Kuczy\u0144ska",
    totalBudget: "PLN 450,893",
    order: 4,
    areas: ["digital-justice", "civil-society-and-justice-for-victims"],
  },
  {
    slug: "dilemma-lethal-autonomous-weapon-systems-ihl",
    acronym: "PRELUDIUM",
    title:
      "Dilemma of Lethal Autonomous Weapon Systems in the Light of the Principles of International Humanitarian Law",
    summary:
      "How lethal autonomous weapon systems challenge the core architecture of international humanitarian law and the Article 36 weapons review.",
    projectType: "academic-research",
    yearStart: 2017,
    yearEnd: 2019,
    status: "completed",
    overview: [
      "This project examined how the emergence of lethal autonomous weapon systems challenges the core architecture of international humanitarian law, with a particular focus on the principles of humanity and military necessity, and on the continuing relevance of the Martens Clause as a normative safeguard. It pursued two research aims.",
      "First, the project assessed how international law has historically regulated new means and methods of warfare, in order to identify regulatory patterns and evaluate their applicability to lethal autonomous weapon systems. This analysis supported the conclusion that LAWS should be treated as regulation-resistant weapons, and that proposing a definitive international regulatory instrument was premature at the time of research. The project instead emphasised the practical need to re-activate states\u2019 law-making roles, in both treaty-making and customary law formation, in a field where norm development is increasingly shaped by non-state initiatives and advocacy.",
      "Second, the project addressed domestic implementation, focusing on the obligation to review new weapons under Article 36 of Additional Protocol I to the Geneva Conventions (1977). It analysed existing national approaches to weapons reviews, identified good practices, and examined the specific challenges posed by LAWS and other software-driven weapons, including the difficulty of treating iterative software updates as events that trigger repeated legality review. This strand of work also developed a functional understanding of meaningful human control and explored accountability gaps produced by the distribution of decision-making across commanders, operators, engineers, and research teams, including the possible role of state compensation responsibility as a complement to existing regimes.",
    ].join("\n\n"),
    role: "Project lead (Principal Investigator). I designed the research objectives, developed the conceptual and legal framework, and conducted the core doctrinal and comparative analysis. I also carried out expert interviews supporting the assessment of national implementation practices concerning Article 36 weapons reviews.",
    outputs: [
      "Kowalczewska, K., Bardziej ni\u017c maszyn potrzebujemy cz\u0142owiecze\u0144stwa. Kilka refleksji nad zasad\u0105 humanitaryzmu w \u015bwietle propagandy wojennej, Kultura Bezpiecze\u0144stwa. Nauka \u2013 Praktyka \u2013 Refleksje, Vol. 18 (2015), pp. 86\u2013101.",
      "Kowalczewska, K., The Role of the Ethical Underpinnings of International Humanitarian Law in the Age of Lethal Autonomous Weapon Systems, The Polish Political Science Yearbook, 48(3) (2019), pp. 464\u2013475. DOI: 10.15804/ppsy2019305.",
      "Kowalczewska, K., Systemowe uj\u0119cie prawa mi\u0119dzynarodowego a nowe technologie wojskowe (published in Russian), in: Prawo mi\u0119dzynarodowe publiczne wobec wyzwa\u0144 XXI wieku, Wydawnictwo Uniwersytetu Jagiello\u0144skiego (2016), pp. 179\u2013189.",
      "Kowalczewska, K., Drony a zab\u00f3jcze roboty. Prawo mi\u0119dzynarodowe wobec nowych technologii wojskowych, in: Czego pragn\u0105 drony?, Wydawnictwo Naukowe Katedra (2017), pp. 91\u2013126.",
    ].join("\n"),
    funder: "National Science Centre, Poland (NCN)",
    programme: "PRELUDIUM",
    referenceNumber: "2014/13/N/HS5/01208",
    totalBudget: "PLN 84,110",
    order: 5,
    areas: ["autonomous-warfare"],
  },
  {
    slug: "principles-humanity-military-necessity-legal-review-new-weapons",
    acronym: "ETIUDA",
    title:
      "Principles of Humanity and Military Necessity as Fundamental Considerations of International Humanitarian Law and Legal Review of New Weapons",
    summary:
      "The principles of humanity and military necessity as constraints in the legal review of new and increasingly autonomous weapons.",
    projectType: "academic-research",
    yearStart: 2016,
    yearEnd: 2017,
    status: "completed",
    overview: [
      "This project focused on the principles of humanity and military necessity as cardinal normative constraints within international humanitarian law, examining their role in the legal review of new means and methods of warfare. The research addressed how these principles operate in the context of acquiring and developing combat systems with increasing levels of autonomy, and how they inform assessments of legality under international humanitarian law.",
      "The project pursued two interrelated objectives. At the international level, it conducted a systematic analysis of existing regulatory approaches to new weapons, identifying normative patterns and gaps relevant to autonomous and software-driven systems. At the domestic level, it analysed publicly available national procedures for the legal review of new weapons under Article 36 of Additional Protocol I to the Geneva Conventions, and developed model solutions aimed at strengthening compliance and institutional coherence.",
      "A further strand of the research addressed the definition and legal assessment of lethal autonomous weapon systems, including the development of Polish legal terminology in this field and the formulation of de lege ferenda proposals intended to enhance the compatibility of emerging weapons technologies with international humanitarian law.",
    ].join("\n\n"),
    role: "Project lead (Principal Investigator). I was responsible for the conceptual design of the project, the doctrinal and comparative legal analysis, and the formulation of normative and regulatory proposals. The project also supported the completion and substantive refinement of my doctoral dissertation, including the integration of technical and military knowledge and engagement with contemporary international debates.",
    outputs: [
      "Completion and defence of the doctoral dissertation on lethal autonomous weapon systems, published as: K. Kowalczewska, Sztuczna inteligencja na wojnie. Perspektywa mi\u0119dzynarodowego prawa humanitarnego konflikt\u00f3w zbrojnych. Przypadek autonomicznych system\u00f3w \u015bmierciono\u015bnej broni, Wydawnictwo Naukowe Scholar, Warszawa, 2021.",
      "Development of a legal framework for assessing autonomy and responsibility under international humanitarian law.",
      "Comparative analysis of national weapons review mechanisms under Article 36 of Additional Protocol I.",
      "Contributions to expert discussions on the legal and ethical challenges of artificial intelligence in military contexts.",
    ].join("\n"),
    funder: "National Science Centre, Poland (NCN)",
    programme: "ETIUDA",
    referenceNumber: "2016/20/T/HS5/00231",
    hostInstitution: "University of Melbourne, Australia",
    totalBudget: "PLN 74,350",
    order: 6,
    areas: ["autonomous-warfare"],
  },
  {
    slug: "civil-society-responses-polish-armed-unmanned-aerial-systems",
    acronym: "5 Ton",
    title: "Civil Society Responses to the Development of Polish Armed Unmanned Aerial Systems",
    summary:
      "A civil society coalition bringing legal, ethical and democratic accountability arguments into Poland\u2019s debate on armed drones.",
    projectType: "civil-society",
    yearStart: 2013,
    yearEnd: 2016,
    status: "completed",
    overview: [
      "This civil society-led project addressed the development and prospective use of armed unmanned aerial systems by Poland, responding to the absence of public debate and organised civil society input in a priority area of military modernisation. The project focused on articulating a collective civil society position on the acquisition and use of armed drones from the perspectives of international humanitarian law, human rights, ethics, democratic accountability, and international solidarity.",
      "Over an eighteen-month period, the project brought together a coalition of civil society organisations to develop a shared public position addressed to political decision-makers and the wider public. Its core objective was to introduce legal, ethical, and humanitarian considerations into national debates that had been dominated by technical, military, and economic arguments.",
      "The project combined policy analysis with public engagement activities, including a nationwide awareness campaign, academic debate competitions, educational materials for university-level teaching, and public conferences organised in multiple Polish cities. It also drew on international civil society experience and transnational advocacy networks engaged in debates on drones and emerging military technologies.",
    ].join("\n\n"),
    role: "Initiator and project coordinator. I was responsible for the conceptual design of the project, the coordination of the civil society coalition, and the substantive legal and ethical framing of its outputs. My work focused on analysing the compatibility of armed unmanned systems with international humanitarian law and human rights standards, and on translating these considerations into civil society advocacy addressed to national authorities and the public.",
    outputs: [
      "Systemy Dron\u00f3w Bojowych. Analiza problem\u00f3w i odpowied\u017a spo\u0142ecze\u0144stwa obywatelskiego, eds. K. Kowalczewska and J. Kowalewski, Wydawnictwo Naukowe Scholar, Warszawa, 2015.",
      "Public position paper developed by a coalition of civil society organisations on the acquisition and use of armed drones by Poland.",
      "Educational materials and academic debate formats on unmanned weapons and international law.",
      "Public conferences, workshops, and nationwide awareness activities contributing to interdisciplinary public debate.",
    ].join("\n"),
    funder: "EEA Grants",
    programme: "Active Citizens Fund (Aktywni Obywatele)",
    referenceNumber: "E2/146",
    externalUrl: "https://www.legal-tools.org/doc/90ffec/",
    order: 7,
    areas: ["autonomous-warfare", "civil-society-and-justice-for-victims"],
  },
];

const AW = "autonomous-warfare";
const DJ = "digital-justice";
const CS = "civil-society-and-justice-for-victims";

// Grouped exactly as in the Publications document.
const PUBLICATIONS = [
  // Autonomous Warfare
  {
    title:
      "Sztuczna inteligencja na wojnie. Perspektywa mi\u0119dzynarodowego prawa humanitarnego konflikt\u00f3w zbrojnych. Przypadek autonomicznych system\u00f3w \u015bmierciono\u015bnej broni",
    authors: "Kowalczewska, K.",
    venue: "Wydawnictwo Naukowe Scholar, Warszawa",
    year: 2021,
    type: "book",
    language: "PL",
    doi: "10.7366/9788366470422",
    areas: [AW],
  },
  {
    title:
      "Human oversight and risk-based approach to artificial intelligence: What does the Artificial Intelligence Act have in common with discussions about lethal autonomous weapon systems?",
    authors: "Kowalczewska, K.",
    venue: "European Integration Studies, 20(2), 189\u2013211",
    year: 2024,
    type: "journal-article",
    language: "EN",
    doi: "10.46941/2024.2.8",
    featured: true,
    areas: [AW],
  },
  {
    title: "Military robots should not look like humans",
    authors: "Mamak, K., Kowalczewska, K.",
    venue: "Ethics and Information Technology, 25(43)",
    year: 2023,
    type: "journal-article",
    language: "EN",
    doi: "10.1007/s10676-023-09718-6",
    areas: [AW],
  },
  {
    title:
      "Unia Europejska wobec autonomicznych system\u00f3w \u015bmierciono\u015bnych broni (LAWS) \u2013 znacz\u0105ca ludzka kontrola jako fundament wiarygodnej sztucznej inteligencji",
    authors: "Kowalczewska, K.",
    venue:
      "In: B. Fischer, A. P\u0105zik, M. \u015awierczy\u0144ski (eds.), Prawo sztucznej inteligencji i nowych technologii, Wolters Kluwer, 465\u2013486",
    year: 2021,
    type: "book-chapter",
    language: "PL",
    areas: [AW],
  },
  {
    title:
      "The Role of the Ethical Underpinnings of International Humanitarian Law in the Age of Lethal Autonomous Weapon Systems",
    authors: "Kowalczewska, K.",
    venue: "The Polish Political Science Yearbook, 48(3), 464\u2013475",
    year: 2019,
    type: "journal-article",
    language: "EN",
    doi: "10.15804/ppsy2019305",
    areas: [AW],
  },
  {
    title:
      "Systemy Dron\u00f3w Bojowych. Analiza problem\u00f3w i odpowied\u017a spo\u0142ecze\u0144stwa obywatelskiego",
    authors: "Kowalczewska, K., Kowalewski, J. (eds.)",
    venue: "Wydawnictwo Naukowe Scholar, Warszawa",
    year: 2015,
    type: "book",
    language: "PL",
    url: "https://www.legal-tools.org/doc/90ffec/",
    areas: [AW],
  },

  // Digital Justice and International Law
  {
    title:
      "Comments on the ICJ Judgment of 31 January 2024 on Application of the International Convention for the Suppression of the Financing of Terrorism and the International Convention on the Elimination of All Forms of Racial Discrimination (Ukraine v. Russian Federation)",
    authors: "Kowalczewska, K., Pauli, B.",
    venue: "Polish Review of International and European Law, 13(2), 251\u2013275",
    year: 2025,
    type: "journal-article",
    language: "EN",
    doi: "10.21697/2024.13.2.08",
    featured: true,
    areas: [DJ],
  },
  {
    title:
      "Digitalisation and Democratisation as a Leverage Point in Transformation of International Criminal Justice",
    authors: "Kowalczewska, K., Ranczakowska, A.M.",
    venue:
      "In: A. Galushko, M. Ochi (eds.), Collecting Cyber Evidence During Ongoing Hybrid Warfare, Maklu, 15\u201348",
    year: 2025,
    type: "book-chapter",
    language: "EN",
    featured: true,
    areas: [DJ],
  },
  {
    title:
      "War-Torn Justice: Empirical Analysis of the Impact of Armed Conflict on Fair Trial Guarantees in Ukraine",
    authors: "Kowalczewska, K.",
    venue: "Revista Brasileira de Direito Processual Penal, 9(3), 1061\u20131107",
    year: 2023,
    type: "journal-article",
    language: "EN",
    doi: "10.22197/rbdpp.v9i3.896",
    areas: [DJ],
  },
  {
    title: "Legality of the Turkish military operations in Syria",
    authors: "Kowalczewska, K., \u0141ubi\u0144ski, P.",
    venue: "Review of International, European and Comparative Law, 20, 55\u201383",
    year: 2022,
    type: "journal-article",
    language: "EN",
    doi: "10.26106/9r8g-jt22",
    areas: [DJ],
  },

  // Civil Society and Democratic Governance
  {
    title:
      "Demokratyzacja dokumentowania zbrodni mi\u0119dzynarodowych na potrzeby post\u0119powa\u0144 s\u0105dowych. Zasady minimalizacji ryzyk w kontek\u015bcie Protoko\u0142u z Berkeley oraz Wytycznych Biura Prokuratora Mi\u0119dzynarodowego Trybuna\u0142u Karnego, Eurojustu i Genocide Prosecution Network",
    authors: "Kowalczewska, K.",
    venue:
      "In: Prawo na stra\u017cy pokoju. W poszukiwaniu efektywnych mechanizm\u00f3w ochrony praw ofiar wsp\u00f3\u0142czesnych konflikt\u00f3w zbrojnych, Krakowski Instytut Prawa Karnego",
    year: 2025,
    type: "book-chapter",
    language: "PL",
    featured: true,
    areas: [CS],
  },
  {
    title:
      "Heightened Risk of Revictimization as a Challenge Stemming from Digitalization and Democratization of International Criminal Justice Efforts",
    authors: "Kowalczewska, K.",
    venue: "In: Victim-Centered Criminal Justice, Maklu, 99\u2013128",
    year: 2024,
    type: "book-chapter",
    language: "EN",
    featured: true,
    areas: [CS],
  },
  {
    title:
      "War Algorithms in Modern Deliberative Democracies: Parliamentary Technology Assessment as a Public Conscience Discovery Tool?",
    authors: "Kowalczewska, K., Kijewska, B.",
    venue: "Teoria Jur\u00eddica Contempor\u00e2nea, 7",
    year: 2022,
    type: "journal-article",
    language: "EN",
    doi: "10.21875/tjc.v7i0.50767",
    areas: [CS],
  },
  {
    title:
      "Spo\u0142eczno\u015b\u0107 mi\u0119dzynarodowa wobec system\u00f3w bojowych bezza\u0142ogowych pojazd\u00f3w lataj\u0105cych",
    authors: "Kowalczewska, K., Kowalewski, J.",
    venue:
      "In: M. Szuniewicz (ed.), Automatyzacja i robotyzacja wsp\u00f3\u0142czesnego pola walki wyzwaniem dla prawa mi\u0119dzynarodowego, Akademia Marynarki Wojennej, Gdynia, 173\u2013200",
    year: 2015,
    type: "book-chapter",
    language: "PL",
    areas: [CS],
  },
];

/// Project to publication links, taken from the "Selected outputs" section of
/// each project document. Matched on a distinctive prefix of the title.
const PROJECT_PUBLICATIONS: Record<string, string[]> = {
  "dilemma-lethal-autonomous-weapon-systems-ihl": [
    "The Role of the Ethical Underpinnings",
  ],
  "principles-humanity-military-necessity-legal-review-new-weapons": [
    "Sztuczna inteligencja na wojnie",
  ],
  "in-search-of-justice-core-crimes-digital-age": [
    "Demokratyzacja dokumentowania",
  ],
  "civil-society-responses-polish-armed-unmanned-aerial-systems": [
    "Systemy Dron",
  ],
};

const POSITIONS = [
  {
    title: "Marie Skłodowska-Curie Postdoctoral Fellow",
    institution: "Queen's University Belfast",
    order: 1,
  },
  {
    title: "Assistant Professor",
    institution: "University of Wrocław",
    order: 2,
  },
];

type Field = {
  page: string;
  key: string;
  label: string;
  kind?: string;
  value: string;
  help?: string;
};

const PAGE_CONTENT: Field[] = [
  // Home
  { page: "home", key: "meta.title", label: "Browser title", value: "dr Kaja Kowalczewska | Law, Conflict and Technology" },
  { page: "home", key: "meta.description", label: "Search description", kind: "textarea", value: "Legal scholar working at the intersection of international law, armed conflict and emerging technologies." },
  { page: "home", key: "hero.eyebrow", label: "Hero eyebrow", value: "Researcher · Author · Speaker" },
  { page: "home", key: "hero.title", label: "Hero heading", value: "International law, armed conflict, and emerging technologies" },
  { page: "home", key: "hero.intro", label: "Hero introduction", kind: "textarea", value: "I work at the intersection of international law, armed conflict, and emerging technologies, examining autonomous warfare, digital justice, and civil society pathways to victim-centred accountability." },
  { page: "home", key: "currentWork.title", label: "Current work heading", value: "Current work" },
  { page: "home", key: "expertise.title", label: "Expertise heading", value: "Areas of expertise" },
  { page: "home", key: "expertise.note", label: "Expertise note", kind: "textarea", value: "For a fuller overview of research themes, publications, and related projects, continue to the expertise page." },
  { page: "home", key: "publications.title", label: "Publications heading", value: "Recent publications" },
  { page: "home", key: "media.title", label: "Press strip heading", value: "Featured in" },
  { page: "home", key: "contact.title", label: "Contact heading", value: "Get in touch" },
  { page: "home", key: "contact.body", label: "Contact blurb", kind: "textarea", value: "Available for research collaborations, expert consultations, and speaking engagements on international law, autonomous weapons, and digital evidence." },

  // Expertise
  { page: "expertise", key: "meta.title", label: "Browser title", value: "Areas of Expertise | dr Kaja Kowalczewska" },
  { page: "expertise", key: "meta.description", label: "Search description", kind: "textarea", value: "Law, technology and accountability in contexts of violence." },
  { page: "expertise", key: "eyebrow", label: "Eyebrow", value: "Areas of expertise" },
  { page: "expertise", key: "title", label: "Page heading", value: "Law, technology and accountability in contexts of violence." },
  { page: "expertise", key: "intro", label: "Introduction", kind: "textarea", value: "My expertise lies in the analysis of law as a framework for responsibility and control over violence, with a particular focus on how legal accountability is reshaped by technological change, digital evidence and the growing role of non-state actors in justice processes." },

  // Projects
  { page: "projects", key: "meta.title", label: "Browser title", value: "Research Projects | dr Kaja Kowalczewska" },
  { page: "projects", key: "meta.description", label: "Search description", kind: "textarea", value: "Academic, applied policy and civil society research projects on autonomous warfare and digital justice." },
  { page: "projects", key: "eyebrow", label: "Eyebrow", value: "Projects" },
  { page: "projects", key: "title", label: "Page heading", value: "Projects" },
  { page: "projects", key: "intro", label: "Introduction", kind: "textarea", value: "Academic, applied and civil society research projects on the regulation of violence, digital evidence, and accountability." },

  // Publications
  { page: "publications", key: "meta.title", label: "Browser title", value: "Publications | dr Kaja Kowalczewska" },
  { page: "publications", key: "meta.description", label: "Search description", kind: "textarea", value: "Peer-reviewed articles, books, chapters and reports on international law, technology and accountability." },
  { page: "publications", key: "eyebrow", label: "Eyebrow", value: "Publications" },
  { page: "publications", key: "title", label: "Page heading", value: "Publications" },
  { page: "publications", key: "intro", label: "Introduction", kind: "textarea", value: "My publications examine the regulation of violence, accountability, and the protection of fundamental rights at the intersection of international law, technology, and institutional practice." },
  { page: "publications", key: "outro", label: "Closing note", kind: "textarea", help: "Shown under the list.", value: "Other publications include book reviews published in the Polish Yearbook of International Law and teaching materials developed for secondary education, including materials prepared for the O\u015brodek Rozwoju Edukacji and the Polish Red Cross.\n\nA full list of publications, including early articles and teaching materials, is available upon request." },

  // Media
  { page: "media", key: "meta.title", label: "Browser title", value: "Media | dr Kaja Kowalczewska" },
  { page: "media", key: "meta.description", label: "Search description", kind: "textarea", value: "News, press coverage, interviews and public appearances." },
  { page: "media", key: "eyebrow", label: "Eyebrow", value: "Media" },
  { page: "media", key: "title", label: "Page heading", value: "Media" },
  { page: "media", key: "intro", label: "Introduction", kind: "textarea", value: "Selected news coverage, interviews and public appearances." },

  // About
  { page: "about", key: "meta.title", label: "Browser title", value: "About | dr Kaja Kowalczewska" },
  { page: "about", key: "meta.description", label: "Search description", kind: "textarea", value: "Biography, education, awards, teaching and collaborations." },
  { page: "about", key: "eyebrow", label: "Eyebrow", value: "About" },
  { page: "about", key: "title", label: "Page heading", value: "About" },
  { page: "about", key: "intro", label: "Introduction", kind: "textarea", value: "I am a legal researcher specialising in international law, with a focus on the regulation of violence, accountability, and the protection of fundamental rights in contexts shaped by armed conflict and technological change.\n\nMy work approaches law not as a neutral system of rules, but as a regime of responsibility, one through which societies seek to limit harm, exercise control over the use of force, and uphold human dignity under extreme pressure." },
  { page: "about", key: "applied.title", label: "Applied work heading", value: "Applied research and policy work" },
  { page: "about", key: "applied.body", label: "Applied work body", kind: "textarea", value: "Alongside academic research, I have extensive experience in applied research, policy analysis, and strategic work conducted with civil society organisations and international partners. This includes the preparation of analytical reports, legal and policy assessments, and contributions to legislative and institutional reform processes.\n\nA significant part of this work concerns the documentation and prosecution of international crimes, including the role of digital technologies and user-generated evidence in accountability processes. I am engaged in research and coordination activities aimed at strengthening domestic capacities to investigate and prosecute international crimes, and at developing standards that integrate effectiveness with respect for the rights and dignity of survivors, witnesses, and affected communities." },
  { page: "about", key: "education.title", label: "Education heading", value: "Education and training" },
  { page: "about", key: "education.body", label: "Education body", kind: "textarea", value: "I hold a PhD in Law from the Jagiellonian University in Kraków, a Master of Arts in European Interdisciplinary Studies from the College of Europe in Natolin, and have completed postgraduate legal studies in international law at Université Paris II Panthéon-Assas and Université d'Orléans.\n\nI have also completed attorney-at-law training in Poland, which informs my approach to legal responsibility, procedure, and institutional constraints." },
  { page: "about", key: "awards.title", label: "Awards heading", value: "Awards" },
  { page: "about", key: "awards.body", label: "Awards body", kind: "textarea", value: "My work has been recognised through selected academic awards, including the First Prize in the Prof. Remigiusz Bierzanek Competition of the Polish Red Cross for my doctoral dissertation on lethal autonomous weapon systems, and a distinction for academic debut awarded by the Polish Branch of the International Law Association." },
  { page: "about", key: "teaching.title", label: "Teaching heading", value: "Teaching" },
  { page: "about", key: "teaching.body", label: "Teaching body", kind: "textarea", value: "I have teaching and training experience in international humanitarian law, international criminal law, and EU law. This includes lecturing within a Jean Monnet Module on fundamental rights at the University of the National Education Commission in Kraków, as well as long-standing involvement as a lecturer at the Polish School of International Humanitarian Law organised by the Polish Red Cross. I also contribute to specialised trainings and international summer schools addressed to students, practitioners, and civil society actors." },
  { page: "about", key: "collaborations.title", label: "Collaborations heading", value: "Collaborations" },
  { page: "about", key: "collaborations.body", label: "Collaborations body", kind: "textarea", value: "I collaborate with academic institutions, public bodies, civil society organisations, and international actors on research projects and analytical work aligned with fundamental rights, democratic governance, and the protection of human beings and the environment." },
  { page: "about", key: "personal.title", label: "Personal heading", value: "Beyond footnotes and deadlines" },
  { page: "about", key: "personal.body", label: "Personal body", kind: "textarea", value: "" },

  // Contact
  { page: "contact", key: "meta.title", label: "Browser title", value: "Contact | dr Kaja Kowalczewska" },
  { page: "contact", key: "meta.description", label: "Search description", kind: "textarea", value: "Contact details, research profiles and working languages." },
  { page: "contact", key: "eyebrow", label: "Eyebrow", value: "Contact" },
  { page: "contact", key: "title", label: "Page heading", value: "Let's discuss collaboration" },
  { page: "contact", key: "intro", label: "Introduction", kind: "textarea", value: "I am open to academic collaboration, expert and policy-oriented work, and selected media enquiries related to my areas of expertise." },
  { page: "contact", key: "email.note", label: "Email note", value: "For collaboration requests, media enquiries, and expert input." },
  { page: "contact", key: "profiles.note", label: "Research profiles note", value: "Explore selected research records and academic profiles." },
  { page: "contact", key: "outro", label: "Closing note", kind: "textarea", value: "I engage in collaborations and expert work that align with fundamental rights, democratic governance, and the protection of human beings and the environment." },
];

async function main() {
  console.log("Seeding...");

  await prisma.publication.deleteMany();
  await prisma.project.deleteMany();
  await prisma.expertiseArea.deleteMany();
  await prisma.mediaItem.deleteMany();
  await prisma.position.deleteMany();
  await prisma.pageContent.deleteMany();
  await prisma.siteSettings.deleteMany();

  for (const area of AREAS) {
    await prisma.expertiseArea.create({ data: area });
  }
  console.log(`  ${AREAS.length} expertise areas`);

  for (const { areas, ...project } of PROJECTS) {
    await prisma.project.create({
      data: {
        ...project,
        expertiseAreas: { connect: areas.map((slug) => ({ slug })) },
      },
    });
  }
  console.log(`  ${PROJECTS.length} projects`);

  let order = 0;
  for (const { areas, ...publication } of PUBLICATIONS) {
    await prisma.publication.create({
      data: {
        ...publication,
        order: order++,
        expertiseAreas: { connect: areas.map((slug) => ({ slug })) },
      },
    });
  }
  console.log(`  ${PUBLICATIONS.length} publications`);

  // Wire the project to publication links now that both sides exist.
  let links = 0;
  for (const [slug, prefixes] of Object.entries(PROJECT_PUBLICATIONS)) {
    for (const prefix of prefixes) {
      const publication = await prisma.publication.findFirst({
        where: { title: { startsWith: prefix } },
      });
      if (!publication) {
        console.warn(`  ! no publication starting with "${prefix}"`);
        continue;
      }
      await prisma.project.update({
        where: { slug },
        data: { publications: { connect: { id: publication.id } } },
      });
      links++;
    }
  }
  console.log(`  ${links} project-publication links`);

  for (const position of POSITIONS) {
    await prisma.position.create({ data: position });
  }
  console.log(`  ${POSITIONS.length} positions`);

  let fieldOrder = 0;
  let lastPage = "";
  for (const field of PAGE_CONTENT) {
    if (field.page !== lastPage) {
      fieldOrder = 0;
      lastPage = field.page;
    }
    await prisma.pageContent.create({
      data: { ...field, kind: field.kind ?? "text", order: fieldOrder++ },
    });
  }
  console.log(`  ${PAGE_CONTENT.length} page content fields`);

  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: {},
    create: {
      id: "settings",
      displayName: "dr Kaja Kowalczewska",
      tagline: "Law, Conflict and Technology",
      email: "name@example.org",
      orcidUrl: "https://orcid.org/0000-0002-9799-9150",
      researchGateUrl: "https://www.researchgate.net/profile/Kaja-Kowalczewska",
      workingLanguages: "Polish, English, French",
      footerText:
        "My research informs both academic debate and public discussion on accountability, technology, and international justice.",
    },
  });
  console.log("  site settings");

  const username = process.env.ADMIN_USERNAME ?? "kaja";
  const password = process.env.ADMIN_PASSWORD ?? "change-me-on-first-login";
  await prisma.adminUser.upsert({
    where: { username },
    update: {},
    create: { username, passwordHash: await bcrypt.hash(password, 12) },
  });
  console.log(`  admin user "${username}"`);

  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
