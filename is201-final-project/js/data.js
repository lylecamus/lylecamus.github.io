/* Scenario 7 content: Digital Learning for Public Schools. Generated from database/data/simulator/scenario-07-digital-learning-public-schools.json */
window.SIM_DATA = {
  "settings": {
    "base_score": 50,
    "min_score": 0,
    "max_score": 100,
    "team_name": "Ethics Across Borders",
    "scenario_title": "Digital Learning for Public Schools: A Unified DepEd Platform, Including Geographically Isolated Communities",
    "scenario_summary": "The Department of Education (DepEd) plans one digital learning platform for all public schools, including island, mountain and indigenous community schools with poor connectivity. You advise DepEd on 22 decisions in six groups: access and technology, content and pedagogy, capacity and support, student wellbeing, learner data, and platform governance. Each choice shifts trade-offs among equity of access, governance, sustainability, learner privacy, child safety, affordability and learning effectiveness.",
    "scenario_context": "The Philippines has thousands of public schools across 7,000 islands. Some are in cities with fibre internet, while others are in geographically isolated and disadvantaged areas (GIDA) with intermittent mobile signal and shared devices. The pandemic showed how modular and online learning left many learners behind, and the 2022 PISA results showed low learning levels. Teachers are overloaded, and learners speak many languages at home, while instruction is in Filipino, English and mother tongues. Learner data belongs to minors and is protected by RA 10173 and child protection rules.",
    "stakeholders": [
      {
        "name": "Learners, including indigenous and island learners",
        "description": "Depend on usable, fair access to learning materials."
      },
      {
        "name": "Public school teachers and school heads",
        "description": "Need workable tools, training and time."
      },
      {
        "name": "Parents, barangays and local governments",
        "description": "Interested in safety, language and access."
      },
      {
        "name": "DepEd central, regional and division offices",
        "description": "Accountable for outcomes, equity and budget."
      },
      {
        "name": "Platform vendors, telecom providers and developers",
        "description": "Build and host the platform; hold learner data."
      },
      {
        "name": "National Privacy Commission, Commission on Audit and child rights groups",
        "description": "Oversee data protection, spending and child safety."
      }
    ],
    "hypothetical_notice": "All scores, weights and effect sizes in this simulator are hypothetical values chosen by the group to illustrate ethical trade-offs. They are not measurements and do not predict real-world outcomes.",
    "assumptions": [
      "The scenario is set in the Philippines. Laws and programs are cited as the group understands them and must be checked against their current text before submission.",
      "Many isolated schools cannot rely on continuous internet, and instruction uses Filipino, English and mother tongues.",
      "Every indicator starts at the base score and effects are added as integer points, then capped between the minimum and maximum.",
      "Effect sizes are ordinal judgements informed by the cited literature, not empirical estimates.",
      "Decision variables are independent choices that can be combined freely.",
      "Option effects are rescaled so that choosing the best or the worst option in every decision stays close to the 0 to 100 range, rather than being capped early.",
      "Public cost and staff workload are scored as one ordinal indicator (Affordability & Workload), so cheaper options carry a real benefit that must be weighed against equity, privacy and safety.",
      "Only the interactions listed in the model are considered; other interactions may exist."
    ],
    "limitations": [
      "Philippine legal and program details are simplified. The model is not legal advice.",
      "Learning outcomes (test scores) are not modelled, only access and safeguards.",
      "The model illustrates trade-offs and does not predict real outcomes.",
      "Weights are hypothetical and were set by group judgement; different reasonable people could set different values.",
      "Indicators are simplified and do not separate different affected groups.",
      "Cost is an ordinal score, not an amount in pesos. Time and detailed legal requirements are not modelled.",
      "Generative AI helped with research and code, but all sources and the model rules must be checked and justified by the group."
    ],
    "references": [
      {
        "citation": "Department of Education (2020). DepEd Order No. 12, s. 2020: Adoption of the Basic Education Learning Continuity Plan for School Year 2020-2021.",
        "url": "https://www.deped.gov.ph/wp-content/uploads/2020/06/DO_s2020_012.pdf"
      },
      {
        "citation": "OECD (2023). PISA 2022 Results: Country Note, Philippines.",
        "url": "https://www.oecd.org/pisa/"
      },
      {
        "citation": "Republic Act No. 10533 (2013). Enhanced Basic Education Act of 2013, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra2013/ra_10533_2013.html"
      },
      {
        "citation": "Republic Act No. 10929 (2017). Free Internet Access in Public Places Act, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra2017/ra_10929_2017.html"
      },
      {
        "citation": "Republic Act No. 7610 (1992). Special Protection of Children Against Abuse, Exploitation and Discrimination Act, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra1992/ra_7610_1992.html"
      },
      {
        "citation": "Department of Trade and Industry (2021). Launch of the National Artificial Intelligence Strategy Roadmap (NAIS-PH). DTI What's Up No. 13, Philippines.",
        "url": "https://dtiwebfiles.s3-ap-southeast-1.amazonaws.com/e-library/Main+Publications/What's+Up/2021/What's+Up+No.+13.pdf"
      },
      {
        "citation": "Department of Trade and Industry (2024). National AI Strategy Roadmap 2.0 (NAISR 2.0), Philippines.",
        "url": "https://naisr.cair.ph/"
      },
      {
        "citation": "National Privacy Commission (Philippines). Implementing Rules and Regulations of the Data Privacy Act of 2012 and NPC issuances.",
        "url": "https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/"
      },
      {
        "citation": "Department of Energy (Philippines) (2024). 2024 Philippine Energy Situationer and Key Energy Statistics.",
        "url": "https://prod-cms.doe.gov.ph/documents/d/guest/2024-philippine-energy-situationer-and-key-energy-statistics-pdf"
      },
      {
        "citation": "UNESCO (2023). Global Education Monitoring Report 2023: Technology in education: A tool on whose terms?",
        "url": "https://doi.org/10.54676/UZQV8501"
      },
      {
        "citation": "UNICEF & ITU (2020). How many children and young people have internet access at home? Estimating digital connectivity during the COVID-19 pandemic.",
        "url": "https://www.unicef.org/reports/how-many-children-and-young-people-have-internet-access-home-2020"
      },
      {
        "citation": "Reich, J. (2020). Failure to Disrupt: Why Technology Alone Can't Transform Education. Harvard University Press.",
        "url": ""
      },
      {
        "citation": "van Dijk, J. (2020). The Digital Divide. Polity Press.",
        "url": ""
      },
      {
        "citation": "Forti, V., Baldé, C. P., Kuehr, R., & Bel, G. (2020). The Global E-waste Monitor 2020. UNU, ITU and ISWA.",
        "url": "https://ewastemonitor.info/gem-2020/"
      },
      {
        "citation": "UNESCO (2021). Recommendation on the Ethics of Artificial Intelligence.",
        "url": "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
      },
      {
        "citation": "OECD (2019). Recommendation of the Council on Artificial Intelligence (OECD AI Principles).",
        "url": "https://oecd.ai/en/ai-principles"
      },
      {
        "citation": "National Institute of Standards and Technology (2023). Artificial Intelligence Risk Management Framework (AI RMF 1.0).",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "citation": "Republic Act No. 10173 (2012). Data Privacy Act of 2012, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html"
      },
      {
        "citation": "National Privacy Commission (2024). NPC Advisory No. 2024-04: Guidelines on the Application of the Data Privacy Act of 2012, its Implementing Rules and Regulations, and NPC Issuances to Artificial Intelligence Systems Processing Personal Data (19 December 2024), Philippines.",
        "url": "https://privacy.gov.ph/pips-and-pics/advisories-circulars/"
      },
      {
        "citation": "ASEAN (2024). ASEAN Guide on AI Governance and Ethics (non-binding; covers traditional, not generative, AI).",
        "url": "https://asean.org/book/asean-guide-on-ai-governance-and-ethics/"
      },
      {
        "citation": "Association for Computing Machinery (2018). ACM Code of Ethics and Professional Conduct.",
        "url": "https://www.acm.org/code-of-ethics"
      },
      {
        "citation": "Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. Proceedings of ACL 2019.",
        "url": "https://aclanthology.org/P19-1355/"
      },
      {
        "citation": "Patterson, D., et al. (2021). Carbon emissions and large neural network training. arXiv:2104.10350.",
        "url": "https://arxiv.org/abs/2104.10350"
      },
      {
        "citation": "National Institute of Standards and Technology (2024). The NIST Cybersecurity Framework (CSF) 2.0.",
        "url": "https://www.nist.gov/cyberframework"
      }
    ],
    "video_id": "",
    "video_note": "Add the 11-character YouTube video ID to settings.video_id in data.js to embed the group video here."
  },
  "indicators": [
    {
      "key": "fairness",
      "name": "Equity of Access",
      "area": "equity",
      "description": "Whether learners in remote and low-income schools can use the platform as effectively as others.",
      "interpretation": "Higher means similar access across schools. Below 40 suggests the platform mainly serves well-connected schools."
    },
    {
      "key": "accountability",
      "name": "Governance & Learner Rights",
      "area": "governance",
      "description": "Whether rules protect learners and allow oversight and complaint.",
      "interpretation": "Higher means clear, accountable governance. Below 40 suggests unchecked data use."
    },
    {
      "key": "sustainability",
      "name": "Energy & E-waste",
      "area": "sustainability",
      "description": "Energy use of hosting and lifecycle impact of devices.",
      "interpretation": "Higher means a lighter footprint. Below 40 suggests heavy energy use and device waste."
    },
    {
      "key": "privacy",
      "name": "Learner Data Privacy",
      "area": "privacy",
      "description": "How little learner data is collected and shared.",
      "interpretation": "Higher means school-controlled, minimal data. Below 40 suggests pervasive tracking."
    },
    {
      "key": "security",
      "name": "Child Safety & Security",
      "area": "security",
      "description": "Protection of children's data and accounts from misuse.",
      "interpretation": "Higher means stronger safeguards. Below 40 suggests exposure of children's data."
    },
    {
      "key": "cost",
      "name": "Affordability & Workload",
      "area": "feasibility",
      "description": "Public cost and added workload for DepEd, schools and teachers.",
      "interpretation": "Higher means cheaper and lighter to run. Below 40 suggests costs or workload that schools may struggle to sustain."
    },
    {
      "key": "efficiency",
      "name": "Learning Support Effectiveness",
      "area": "efficiency",
      "description": "How well the platform supports teaching and learning in practice.",
      "interpretation": "Higher means more useful in classrooms. A low value is the cost of caution."
    }
  ],
  "groups": [
    {
      "id": "access",
      "title": "Access & Technology",
      "note": "Devices, connectivity, accessibility and tools learners need to take part."
    },
    {
      "id": "content",
      "title": "Content & Pedagogy",
      "note": "What is taught, in which language, and how learners are taught and assessed."
    },
    {
      "id": "capacity",
      "title": "Capacity & Technical Support",
      "note": "How learners and teachers are prepared for the platform and helped when it fails."
    },
    {
      "id": "wellbeing",
      "title": "Student Wellbeing & Support",
      "note": "Support for learners' health, finances, study needs, safety and conduct."
    },
    {
      "id": "data",
      "title": "Learner Data, Progress & Assessment",
      "note": "What data is collected and how progress is shared."
    },
    {
      "id": "governance",
      "title": "Platform Governance & Management",
      "note": "Who runs the platform and protects learners' data and accounts."
    }
  ],
  "variables": [
    {
      "key": "devices",
      "name": "Gadgets and devices",
      "description": "Who supplies the learning device, and who carries the cost, maintenance and risk of loss or damage?",
      "group": "access",
      "options": [
        {
          "key": "byod",
          "label": "Learners use their own devices",
          "description": "Families provide and maintain the device (bring your own device).",
          "tradeoff": "No public device cost, but access depends on household income.",
          "rationale": "Access follows household income. Many poor and GIDA homes have no device or only one shared phone (UNICEF & ITU, 2020). Devices stay unmanaged, so account security is weaker. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "sustainability": 4,
            "security": -4,
            "cost": 3
          },
          "gains": "DepEd and taxpayers (no device purchase); households that already own devices",
          "loses": "Island, GIDA and low-income learners without a device",
          "is_default": true,
          "id": "devices.byod"
        },
        {
          "key": "provided",
          "label": "DepEd issues devices to learners",
          "description": "Each eligible learner receives a device to keep.",
          "tradeoff": "Removes the biggest hardware barrier, but costs the most and adds e-waste.",
          "rationale": "A device in every eligible home removes the main hardware barrier. Procurement adds e-waste, while managed devices are easier to secure. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "sustainability": -7,
            "security": 3,
            "efficiency": 2,
            "cost": -3
          },
          "gains": "Island, GIDA and low-income learners",
          "loses": "DepEd budget; the environment (device e-waste)",
          "is_default": false,
          "id": "devices.provided"
        },
        {
          "key": "lent",
          "label": "DepEd lends devices for use",
          "description": "Devices are loaned and returned after use.",
          "tradeoff": "Reuses devices, but families may be held liable for loss or damage.",
          "rationale": "Lending widens access and reuses hardware, which limits waste. Loss and damage rules can put poor families at risk, so the gain in access is smaller than for issued devices. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "sustainability": -3,
            "security": 2,
            "efficiency": 1,
            "cost": -2
          },
          "gains": "Learners who would otherwise have no device; DepEd (devices are reused)",
          "loses": "Families who may be held liable for loss or damage",
          "is_default": false,
          "id": "devices.lent"
        }
      ],
      "id": "devices"
    },
    {
      "key": "connectivity",
      "name": "Connectivity model",
      "description": "How do learners reach lessons given uneven internet access in island, rural and GIDA areas?",
      "group": "access",
      "options": [
        {
          "key": "online",
          "label": "Online only",
          "description": "Lessons need a continuous internet connection.",
          "tradeoff": "Real-time and up to date, but excludes learners without signal or data budgets.",
          "rationale": "Digital-only models exclude learners with limited connectivity (UNICEF & ITU, 2020). Constant connection also sends more learner activity to remote servers. Hypothetical weight.",
          "effects": {
            "fairness": -5,
            "efficiency": 2,
            "sustainability": -4,
            "privacy": -3,
            "cost": 1
          },
          "gains": "Well-connected urban learners; DepEd (simplest to build)",
          "loses": "Learners in island and mountain schools with weak signal",
          "is_default": true,
          "id": "connectivity.online"
        },
        {
          "key": "hybrid",
          "label": "Hybrid with printed or offline modules",
          "description": "Online lessons are paired with printed or offline modules.",
          "tradeoff": "Reaches most learners, but live interaction is limited and printing adds work.",
          "rationale": "Printed and offline options keep learners without signal in the course, in line with the blended modalities in DepEd Order 12, s. 2020. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 1,
            "sustainability": 2,
            "privacy": 1,
            "cost": -2
          },
          "gains": "Learners without reliable signal; parents who can supervise printed work",
          "loses": "Teachers and schools (printing and distribution work)",
          "is_default": false,
          "id": "connectivity.hybrid"
        },
        {
          "key": "cached",
          "label": "Offline with periodic sync",
          "description": "Content is pre-loaded and syncs when a connection is available.",
          "tradeoff": "Works in remote schools, but content freshness and live interaction suffer.",
          "rationale": "Offline-first design is a standard approach for low-connectivity contexts (UNESCO, 2023). Records stay local between syncs, so less data moves through third parties. Hypothetical weight.",
          "effects": {
            "fairness": 4,
            "efficiency": -2,
            "sustainability": 4,
            "privacy": 3,
            "cost": -2
          },
          "gains": "Remote and GIDA learners; learners' data privacy",
          "loses": "DepEd developers (harder to build); learners who need the newest content",
          "is_default": false,
          "id": "connectivity.cached"
        }
      ],
      "id": "connectivity"
    },
    {
      "key": "accessibility",
      "name": "Platform accessibility",
      "description": "Can learners with visual, hearing, motor or cognitive disabilities use the platform?",
      "group": "access",
      "options": [
        {
          "key": "visual",
          "label": "Basic visual-only interface",
          "description": "No accessibility features beyond the standard screen layout.",
          "tradeoff": "Cheapest and fastest to build, but excludes learners with disabilities.",
          "rationale": "A visual-only interface excludes blind, deaf and motor-impaired learners, contrary to RA 7277 and the non-discrimination duty in education. Hypothetical weight.",
          "effects": {
            "fairness": -5,
            "accountability": -3,
            "efficiency": -2,
            "cost": 2
          },
          "gains": "DepEd and developers (lowest build effort)",
          "loses": "Learners with visual, hearing, motor or cognitive disabilities",
          "is_default": true,
          "id": "accessibility.visual"
        },
        {
          "key": "wcag",
          "label": "WCAG 2.1 AA compliant",
          "description": "Meets the full international web accessibility standard.",
          "tradeoff": "Includes every learner, but adds storage, bandwidth and development effort.",
          "rationale": "WCAG is the technical standard for accessible web content. Captions, transcripts and structured layouts also help other learners. They add storage and bandwidth overhead. Hypothetical weight.",
          "effects": {
            "fairness": 5,
            "accountability": 7,
            "sustainability": -9,
            "efficiency": 2,
            "cost": -2
          },
          "gains": "Learners with disabilities; all learners who benefit from captions and structure",
          "loses": "DepEd and developers (higher cost and effort)",
          "is_default": false,
          "id": "accessibility.wcag"
        },
        {
          "key": "partial",
          "label": "Core accessibility, phased path to AA",
          "description": "Captions, alternative text and keyboard navigation first, then full AA.",
          "tradeoff": "Faster and cheaper, but some learners wait for full access.",
          "rationale": "Core features remove the most severe barriers early. Full inclusion is delayed, and the added overhead is smaller than for full compliance. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "accountability": 3,
            "sustainability": -4,
            "efficiency": 1,
            "cost": -1
          },
          "gains": "Learners who need captions, alt text or keyboard use first",
          "loses": "Learners who need features not yet built",
          "is_default": false,
          "id": "accessibility.partial"
        }
      ],
      "id": "accessibility"
    },
    {
      "key": "tools",
      "name": "Software, tools and licences",
      "description": "Which learning tools are provided, such as office apps, educational technology, e-books and online libraries?",
      "group": "access",
      "options": [
        {
          "key": "required",
          "label": "Required tools provided",
          "description": "Learners get the tools the courses require.",
          "tradeoff": "Covers the basics, but learners lack helpful extras.",
          "rationale": "Free access to required tools stops outcomes from tracking family income. Vendor tools may still collect learner data. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "efficiency": 2,
            "privacy": -2,
            "cost": -1
          },
          "gains": "Learners who cannot buy tools; teachers with a common toolset",
          "loses": "Learners who would benefit from extra tools; DepEd (licence cost)",
          "is_default": true,
          "id": "tools.required"
        },
        {
          "key": "extended",
          "label": "Required and supplemental tools provided",
          "description": "Learners also get helpful supplemental technology.",
          "tradeoff": "Strongest support, but the highest licensing cost and more vendors holding learner data.",
          "rationale": "Broader tools improve learning support and fairness. More vendor tools mean more learner data shared and more software to run. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 3,
            "privacy": -4,
            "sustainability": -3,
            "cost": -2
          },
          "gains": "Learners and teachers using richer tools",
          "loses": "DepEd budget; learner privacy (more vendors hold data)",
          "is_default": false,
          "id": "tools.extended"
        },
        {
          "key": "none",
          "label": "No tools provided",
          "description": "Learners buy or find their own tools.",
          "tradeoff": "No licence cost, but learner outcomes follow family income.",
          "rationale": "When learners must buy tools themselves, outcomes track family income. Fewer vendor tools means less data shared. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "efficiency": -2,
            "privacy": 2,
            "cost": 2
          },
          "gains": "DepEd budget",
          "loses": "Low-income learners who must buy or go without tools",
          "is_default": false,
          "id": "tools.none"
        }
      ],
      "id": "tools"
    },
    {
      "key": "language",
      "name": "Language of instruction and content",
      "description": "In which language or languages are lessons, assessments and the interface delivered?",
      "group": "content",
      "options": [
        {
          "key": "single",
          "label": "Single national language",
          "description": "All content is in Filipino or English only.",
          "tradeoff": "Cheapest to produce and aligned with the default rule, but weaker comprehension for learners who speak other home languages.",
          "rationale": "A single medium is simplest and matches the default under RA 12027, but hurts comprehension and early literacy for learners whose home language differs. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "efficiency": -2,
            "cost": 2
          },
          "gains": "Learners who speak Filipino or English at home; DepEd (one set of content)",
          "loses": "Learners whose home language differs",
          "is_default": true,
          "id": "language.single"
        },
        {
          "key": "regional",
          "label": "Localised content in regional languages",
          "description": "Lessons are produced in regional languages.",
          "tradeoff": "Best comprehension, but costly to produce and may depart from the Filipino/English default.",
          "rationale": "Teaching in the home language helps comprehension and inclusion. It costs more to produce and sits less cleanly with the default medium in RA 12027. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 2,
            "accountability": -1,
            "cost": -2
          },
          "gains": "Learners in regional-language communities; parents who can follow lessons",
          "loses": "DepEd content producers (cost and effort)",
          "is_default": false,
          "id": "language.regional"
        },
        {
          "key": "auxiliary",
          "label": "Filipino/English with regional-language support",
          "description": "Filipino or English is the main medium, with glossaries, audio and bilingual notes in regional languages.",
          "tradeoff": "Balances comprehension and national cohesion, but support quality varies.",
          "rationale": "Follows RA 12027, which keeps Filipino/English as the default medium and allows regional languages as auxiliary support. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "efficiency": 1,
            "accountability": 3,
            "cost": -1
          },
          "gains": "Learners who need glossaries or audio in their home language",
          "loses": "Learners in communities with little auxiliary content",
          "is_default": false,
          "id": "language.auxiliary"
        }
      ],
      "id": "language"
    },
    {
      "key": "materials",
      "name": "Learning materials",
      "description": "What content do learners use, and who produces, curates and licenses it? (Tools are covered under software and tools.)",
      "group": "content",
      "options": [
        {
          "key": "standard",
          "label": "DepEd-issued materials only",
          "description": "Standardised, curriculum-aligned materials.",
          "tradeoff": "Consistent quality, but little local relevance.",
          "rationale": "Central control gives uniform quality and clear accountability, but local relevance suffers. Hypothetical weight.",
          "effects": {
            "accountability": 3,
            "efficiency": -1,
            "fairness": -1,
            "cost": 1
          },
          "gains": "Teachers (ready-made materials); DepEd quality control",
          "loses": "Learners who need locally relevant content",
          "is_default": true,
          "id": "materials.standard"
        },
        {
          "key": "local",
          "label": "DepEd core plus teacher-created local materials",
          "description": "Teachers add localised materials on the LMS.",
          "tradeoff": "More relevant, but adds teacher workload and uneven quality.",
          "rationale": "Teacher-made materials reflect local context and help learners relate to the lesson. Quality and teacher workload vary. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "efficiency": 2,
            "accountability": 1,
            "cost": -1
          },
          "gains": "Learners who relate to local examples",
          "loses": "Teachers (extra preparation work)",
          "is_default": false,
          "id": "materials.local"
        },
        {
          "key": "oer",
          "label": "DepEd core plus third-party or open resources",
          "description": "Core materials are supplemented with open educational resources.",
          "tradeoff": "Wide choice at low cost, but weaker quality control and copyright exposure.",
          "rationale": "Open resources widen content cheaply, but licensing and quality are harder to check. Third-party hosting can share learner data. Hypothetical weight.",
          "effects": {
            "efficiency": 2,
            "fairness": 1,
            "accountability": -2,
            "privacy": -2,
            "cost": 1
          },
          "gains": "Teachers and learners who gain a wider choice; DepEd (low cost)",
          "loses": "DepEd quality control; learners' data (third-party hosts)",
          "is_default": false,
          "id": "materials.oer"
        }
      ],
      "id": "materials"
    },
    {
      "key": "interaction",
      "name": "Student-teacher interaction",
      "description": "How and when can learners and parents reach teachers during posted consultation hours?",
      "group": "content",
      "options": [
        {
          "key": "sync",
          "label": "Live (synchronous) sessions",
          "description": "Teachers hold scheduled live sessions.",
          "tradeoff": "Responsive and motivating, but needs bandwidth and shared devices at fixed times.",
          "rationale": "Live contact supports motivation and quick correction, but fixed schedules and bandwidth needs disadvantage poorly connected households. Live sessions with minors also need supervision. Hypothetical weight.",
          "effects": {
            "efficiency": 3,
            "fairness": -2,
            "sustainability": -3,
            "security": -2,
            "cost": -2
          },
          "gains": "Learners who need quick feedback; learners with good connections",
          "loses": "Learners with weak signal or shared devices; teachers (fixed hours)",
          "is_default": true,
          "id": "interaction.sync"
        },
        {
          "key": "async",
          "label": "Discussion forums (asynchronous)",
          "description": "Learners post questions and teachers reply during posted hours.",
          "tradeoff": "Works with weak connections and shared devices, but replies are slower.",
          "rationale": "Asynchronous contact fits intermittent signal and shared devices. Forums need moderation to protect minors. Hypothetical weight.",
          "effects": {
            "fairness": 1,
            "efficiency": 1,
            "security": -2,
            "cost": -1
          },
          "gains": "Learners with shared devices or weak signal; teachers with flexible hours",
          "loses": "Learners who need immediate answers",
          "is_default": false,
          "id": "interaction.async"
        },
        {
          "key": "none",
          "label": "No scheduled interaction",
          "description": "Learners work from posted materials with no set contact hours.",
          "tradeoff": "Lowest teacher workload, but learners are isolated and misconceptions go unaddressed.",
          "rationale": "Without contact, learners with misconceptions are left alone and motivation drops. This option is not realistic for a full programme and is included as a lower bound. Hypothetical weight.",
          "effects": {
            "efficiency": -4,
            "fairness": -1,
            "cost": 2
          },
          "gains": "Teachers (lowest workload); DepEd",
          "loses": "Learners who need explanations; learners' motivation",
          "is_default": false,
          "id": "interaction.none"
        }
      ],
      "id": "interaction"
    },
    {
      "key": "assessment",
      "name": "Learning activities and exams (fairness and inclusion)",
      "description": "How are activities and exams kept fair, including for learners with special needs?",
      "group": "content",
      "options": [
        {
          "key": "uniform",
          "label": "Same activities and exams for all",
          "description": "No special provisions.",
          "tradeoff": "Equal treatment on paper, but disadvantages learners with disabilities or poor connectivity.",
          "rationale": "Identical tasks can disadvantage learners with disabilities or weak connections. This conflicts with the inclusion duties in RA 11650 and RA 7277. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "accountability": -2,
            "efficiency": -1,
            "cost": 1
          },
          "gains": "Teachers and DepEd (simplest to run)",
          "loses": "Learners with disabilities or poor connectivity",
          "is_default": true,
          "id": "assessment.uniform"
        },
        {
          "key": "accommodations",
          "label": "Standard core with accommodations on request",
          "description": "Extra time, alternative formats and assistive tools are available when asked.",
          "tradeoff": "Fair for those who ask, but relies on learners and parents to request help.",
          "rationale": "Reasonable accommodations meet the inclusion duty at moderate cost. Learners who do not ask are missed. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "accountability": 3,
            "efficiency": 1,
            "cost": -1
          },
          "gains": "Learners with disabilities who ask for help",
          "loses": "Teachers (extra handling); learners who do not ask",
          "is_default": false,
          "id": "assessment.accommodations"
        },
        {
          "key": "differentiated",
          "label": "Differentiated activities and flexible assessment",
          "description": "Tiered tasks and project, oral or portfolio assessment are designed in from the start.",
          "tradeoff": "Most equitable, but adds teacher workload and makes grades harder to compare.",
          "rationale": "Designing for all learners from the start removes barriers before they appear. Teacher workload and comparability are the costs. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "accountability": 3,
            "efficiency": 2,
            "cost": -2
          },
          "gains": "Learners with disabilities or poor connectivity; all learners",
          "loses": "Teachers (more design and marking work)",
          "is_default": false,
          "id": "assessment.differentiated"
        }
      ],
      "id": "assessment"
    },
    {
      "key": "grading",
      "name": "Grading, academic integrity and honors",
      "description": "How are grades set, checked and justified, how is cheating prevented, and how are honors decided?",
      "group": "content",
      "options": [
        {
          "key": "standard",
          "label": "Teacher grading with school-head monitoring and appeals",
          "description": "Standard DepEd grading rules, a learner/parent grade-appeal process, and honors by general average.",
          "tradeoff": "Transparent and low in surveillance, but cheating in distance tasks is harder to detect.",
          "rationale": "Published criteria and appeal rights support fairness and accountability (DepEd Order 8, s. 2015). Cheating is harder to catch without extra checks. Hypothetical weight.",
          "effects": {
            "accountability": 4,
            "efficiency": 1,
            "cost": 1
          },
          "gains": "Learners and parents (appeal rights); school heads",
          "loses": "Teachers who must detect cheating by hand",
          "is_default": true,
          "id": "grading.standard"
        },
        {
          "key": "open",
          "label": "Open-resource formative work with supervised summative tasks",
          "description": "Honors use general average plus an integrity record.",
          "tradeoff": "Reduces cheating incentives without heavy monitoring, but needs supervised sessions.",
          "rationale": "Assessment design that rewards understanding reduces the benefit of copying. Supervised summative tasks need staff time. Hypothetical weight.",
          "effects": {
            "accountability": 3,
            "efficiency": 2,
            "security": 1,
            "privacy": -1,
            "cost": -1
          },
          "gains": "Learners who show understanding; teachers who value honest work",
          "loses": "Teachers and staff (supervised sessions)",
          "is_default": false,
          "id": "grading.open"
        },
        {
          "key": "proctoring",
          "label": "Automated proctoring and plagiarism detection",
          "description": "Third-party tools monitor exams and submissions.",
          "tradeoff": "Strong cheating control and identity checks, but collects sensitive data on minors and can wrongly flag poor connections.",
          "rationale": "Proctoring tools collect sensitive data on minors (RA 10173) and can wrongly flag learners on poor or shared connections. Hypothetical weight.",
          "effects": {
            "privacy": -6,
            "fairness": -1,
            "efficiency": 2,
            "security": 3,
            "cost": -1
          },
          "gains": "Schools that want strong cheating control; learners who follow the rules",
          "loses": "Learners flagged by weak connections; learners' privacy; DepEd (licences)",
          "is_default": false,
          "id": "grading.proctoring"
        }
      ],
      "id": "grading"
    },
    {
      "key": "training",
      "name": "Learner and teacher training",
      "description": "How are learners and teachers prepared to use the LMS and other technologies?",
      "group": "capacity",
      "options": [
        {
          "key": "none",
          "label": "No dedicated training",
          "description": "Learners and teachers figure out the platform on their own.",
          "tradeoff": "No cost, but digital-literacy gaps leave unsupported learners behind.",
          "rationale": "Untrained teachers shift the burden to learners, and unsupported learners fall behind. Untrained staff are also more likely to mishandle accounts and data. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "efficiency": -4,
            "security": -4,
            "accountability": -2,
            "cost": 2
          },
          "gains": "DepEd budget; teachers' time",
          "loses": "Learners and teachers with low digital skills",
          "is_default": true,
          "id": "training.none"
        },
        {
          "key": "video",
          "label": "Video tutorials or links only",
          "description": "Tutorials are posted at the start of the school year.",
          "tradeoff": "Cheap and available any time, but assumes bandwidth and self-study.",
          "rationale": "Posted guides help confident users but assume bandwidth and self-study (see connectivity). Hypothetical weight.",
          "effects": {
            "fairness": -1,
            "efficiency": 1,
            "cost": 1
          },
          "gains": "Confident, well-connected learners and teachers",
          "loses": "Learners with weak signal or low digital skills",
          "is_default": false,
          "id": "training.video"
        },
        {
          "key": "live",
          "label": "Live orientation plus video tutorials with offline copies",
          "description": "In-person or live orientation, supported by videos that can be saved offline.",
          "tradeoff": "Best preparation, but costs time away from teaching.",
          "rationale": "Hands-on orientation builds competence (DepEd Order 42, s. 2017 teacher standards) and offline copies reach weakly connected learners. It takes teaching time and extra content. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 4,
            "security": 3,
            "accountability": 2,
            "sustainability": -3,
            "cost": -2
          },
          "gains": "Learners and teachers with low digital skills; remote schools with offline copies",
          "loses": "Teachers' teaching time; DepEd budget",
          "is_default": false,
          "id": "training.live"
        }
      ],
      "id": "training"
    },
    {
      "key": "support",
      "name": "Technical support and help resources",
      "description": "Who fixes technical problems with the LMS, where do learners reach them, and what are the hours?",
      "group": "capacity",
      "options": [
        {
          "key": "school",
          "label": "School-level support with built-in guides",
          "description": "Clear in-platform instructions, FAQs and a school contact.",
          "tradeoff": "Always on hand to all users, but relies on local capacity and extra platform features.",
          "rationale": "Built-in guides give all users instructions and FAQs, so most issues resolve at once. They need more storage and additional LMS features. Hypothetical weight.",
          "effects": {
            "fairness": 5,
            "efficiency": 6,
            "sustainability": -13,
            "cost": -1
          },
          "gains": "All users, who find instructions in the platform",
          "loses": "ICT coordinators in schools (extra load); energy use of extra features",
          "is_default": true,
          "id": "support.school"
        },
        {
          "key": "regional",
          "label": "Regional support with mandatory training",
          "description": "A regional help desk plus required training for learners and teachers.",
          "tradeoff": "More uniform support, but slower, and learners in isolated areas may miss the training.",
          "rationale": "Training builds familiarity and digital literacy. Not everyone can attend, especially in isolated communities, which leaves knowledge gaps. It adds storage and setup. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 4,
            "sustainability": -9,
            "cost": -2
          },
          "gains": "Schools with weak ICT capacity (uniform regional help)",
          "loses": "Learners in isolated areas who cannot attend training",
          "is_default": false,
          "id": "support.regional"
        },
        {
          "key": "email",
          "label": "Email support on request only",
          "description": "No help desk. Learners email when they have a problem.",
          "tradeoff": "Lightest on the platform, but disadvantages the least confident and least connected users.",
          "rationale": "Not all users have email or know how to use it, so issues stay unresolved. It uses little storage, but sends learner problems to another third-party application. Hypothetical weight.",
          "effects": {
            "fairness": -5,
            "efficiency": -6,
            "sustainability": 9,
            "security": -8,
            "cost": 2
          },
          "gains": "DepEd budget and the platform's storage and energy use",
          "loses": "Learners without email or low digital skills",
          "is_default": false,
          "id": "support.email"
        }
      ],
      "id": "support"
    },
    {
      "key": "wellbeing",
      "name": "Mental health, guidance and counselling",
      "description": "How do learners get mental-health, guidance and counselling support at a distance?",
      "group": "wellbeing",
      "options": [
        {
          "key": "counselor",
          "label": "Dedicated registered guidance counsellor",
          "description": "Scheduled online or phone sessions.",
          "tradeoff": "Highest duty of care, but counsellors are scarce nationally.",
          "rationale": "A registered counsellor meets the duty of care and confidentiality standards (RA 11036; IRR of RA 12080). Sensitive records need protection. Hypothetical weight.",
          "effects": {
            "accountability": 4,
            "fairness": 1,
            "efficiency": 1,
            "privacy": -2,
            "cost": -3
          },
          "gains": "Learners who need mental-health support",
          "loses": "DepEd budget; limited supply of licensed counsellors",
          "is_default": true,
          "id": "wellbeing.counselor"
        },
        {
          "key": "associate",
          "label": "Trained teacher or counsellor associate with referral",
          "description": "Mental health first aid with referral to licensed professionals.",
          "tradeoff": "Scales to more schools, but depends on training and a working referral path.",
          "rationale": "Counsellor associates and trained teachers reach more learners, with referral to licensed professionals for serious cases. Hypothetical weight.",
          "effects": {
            "accountability": 3,
            "fairness": 2,
            "efficiency": 1,
            "privacy": -1,
            "cost": -1
          },
          "gains": "Learners in schools without a licensed counsellor",
          "loses": "Teachers asked to take on extra duties",
          "is_default": false,
          "id": "wellbeing.associate"
        },
        {
          "key": "hotline",
          "label": "No dedicated service, hotline list only",
          "description": "Learners are given external hotlines and resources.",
          "tradeoff": "No staffing cost, but learners in distress may not get help.",
          "rationale": "A list of hotlines puts the whole burden on the learner. Non-licensed support without referral pathways risks harm. Hypothetical weight.",
          "effects": {
            "accountability": -5,
            "fairness": -2,
            "efficiency": -2,
            "privacy": 1,
            "cost": 2
          },
          "gains": "DepEd budget",
          "loses": "Learners in distress who need help",
          "is_default": false,
          "id": "wellbeing.hotline"
        }
      ],
      "id": "wellbeing"
    },
    {
      "key": "aid",
      "name": "Scholarship and financial assistance",
      "description": "What help is available to learners whose families face financial difficulty?",
      "group": "wellbeing",
      "options": [
        {
          "key": "direct",
          "label": "Direct aid",
          "description": "Cash or in-kind support such as allowances, load or data, and device subsidy.",
          "tradeoff": "Most direct help, but needs fair targeting and has budget limits.",
          "rationale": "Direct aid cuts the cost barrier for poor families (cf. RA 11310 on 4Ps). Targeting rules must avoid stigma and exclusion errors. Hypothetical weight.",
          "effects": {
            "fairness": 4,
            "accountability": 1,
            "efficiency": 1,
            "sustainability": -3,
            "cost": -3
          },
          "gains": "Low-income learners and families",
          "loses": "DepEd budget; learners who are not targeted fairly",
          "is_default": true,
          "id": "aid.direct"
        },
        {
          "key": "voucher",
          "label": "Vouchers or scholarships",
          "description": "Education service contracting and scholarship-based assistance.",
          "tradeoff": "Gives families choice, but benefits those who can navigate the application process.",
          "rationale": "Vouchers (cf. RA 6728) widen choice but reach fewer of the poorest households and depend on application skills. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "accountability": 1,
            "efficiency": 1,
            "cost": -2
          },
          "gains": "Families who can apply and use vouchers",
          "loses": "Poorest families who cannot navigate the process",
          "is_default": false,
          "id": "aid.voucher"
        },
        {
          "key": "none",
          "label": "No assistance",
          "description": "Families fund schooling themselves.",
          "tradeoff": "No public cost, but schooling depends on family income.",
          "rationale": "Without assistance, continued schooling depends on family income. Hypothetical weight.",
          "effects": {
            "fairness": -4,
            "efficiency": -2,
            "cost": 2
          },
          "gains": "DepEd budget",
          "loses": "Low-income learners who may leave school",
          "is_default": false,
          "id": "aid.none"
        }
      ],
      "id": "aid"
    },
    {
      "key": "emergency",
      "name": "Emergency access and community support",
      "description": "Where can learners borrow gadgets or get free internet, repairs and study space when their own fail?",
      "group": "wellbeing",
      "options": [
        {
          "key": "none",
          "label": "No formal arrangement",
          "description": "Learners and families solve outages and breakdowns themselves.",
          "tradeoff": "No cost, but a broken device or outage can stop a learner.",
          "rationale": "A sudden outage or broken device is handled alone by families, which hits poorer households hardest. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "efficiency": -2,
            "cost": 2
          },
          "gains": "DepEd and partner sites (no new duties)",
          "loses": "Learners hit by outages or broken devices",
          "is_default": true,
          "id": "emergency.none"
        },
        {
          "key": "hubs",
          "label": "Partner hubs with free loaner devices and internet",
          "description": "Nearby schools, libraries and barangay centres open at set hours with an excused-submission window.",
          "tradeoff": "Fixes most emergencies, but hubs are not close to every learner and shared spaces carry safety duties.",
          "rationale": "Hubs help learners hit by outages (cf. RA 10929 free internet access, RA 8525 Adopt-a-School). Shared spaces raise child-safety and privacy duties (DepEd Order 40, s. 2012). Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 1,
            "security": -2,
            "privacy": -1,
            "cost": -1
          },
          "gains": "Learners near a hub during outages",
          "loses": "Learners far from hubs; hub staff (safety and supervision duties)",
          "is_default": false,
          "id": "emergency.hubs"
        },
        {
          "key": "kit",
          "label": "Hubs plus an on-demand emergency kit",
          "description": "Rapid device replacement or repair, data or offline content packs, and approved deadline extensions.",
          "tradeoff": "Most reliable cover, but the highest cost and logistics, plus more devices.",
          "rationale": "Hubs and quick replacement keep learners in the course. Replacement devices add e-waste and loss liability. Hypothetical weight.",
          "effects": {
            "fairness": 4,
            "efficiency": 2,
            "security": -2,
            "privacy": -1,
            "sustainability": -4,
            "cost": -3
          },
          "gains": "Learners who need fast replacement or extensions",
          "loses": "DepEd budget; the environment (replacement devices)",
          "is_default": false,
          "id": "emergency.kit"
        }
      ],
      "id": "emergency"
    },
    {
      "key": "tutoring",
      "name": "Tutoring and one-on-one academic support",
      "description": "How can learners get one-on-one help when they do not understand a lesson and their parents cannot support them?",
      "group": "wellbeing",
      "options": [
        {
          "key": "none",
          "label": "No structured tutoring",
          "description": "Learners rely on parents, family or paid private tutors.",
          "tradeoff": "No cost, but private tutoring widens gaps.",
          "rationale": "Private tutoring alone widens gaps between learners whose parents can pay or help and those who cannot. Hypothetical weight.",
          "effects": {
            "fairness": -3,
            "efficiency": -2,
            "cost": 2
          },
          "gains": "DepEd budget; families who can pay for private tutors",
          "loses": "Learners whose parents cannot help or pay",
          "is_default": true,
          "id": "tutoring.none"
        },
        {
          "key": "school",
          "label": "Free school-organised tutoring",
          "description": "Scheduled sessions led by teachers, plus trained peer or volunteer tutors.",
          "tradeoff": "Equal chance to catch up, but depends on tutor supply and screening.",
          "rationale": "Free tutoring gives every learner a chance to catch up (cf. RA 12028 ARAL). Volunteers need training, supervision and screening to protect children. Hypothetical weight.",
          "effects": {
            "fairness": 2,
            "efficiency": 3,
            "security": -2,
            "cost": -2
          },
          "gains": "Learners who need help, whatever their family's income",
          "loses": "Teachers and volunteers (time and screening duties)",
          "is_default": false,
          "id": "tutoring.school"
        },
        {
          "key": "tiered",
          "label": "Tiered support with progress tracking",
          "description": "Self-paced tutorials for all, small groups for learners who struggle, and one-on-one help for those with greatest need.",
          "tradeoff": "Targets effort where it is needed, but flagging learners can stigmatise them and needs tracking data.",
          "rationale": "Matching intensity to need gives the best learning gain. Flagging learners requires progress data and can stigmatise them. Hypothetical weight.",
          "effects": {
            "fairness": 3,
            "efficiency": 4,
            "privacy": -2,
            "security": -2,
            "cost": -2
          },
          "gains": "Learners with the greatest need",
          "loses": "DepEd budget; flagged learners at risk of stigma",
          "is_default": false,
          "id": "tutoring.tiered"
        }
      ],
      "id": "tutoring"
    },
    {
      "key": "enrichment",
      "name": "Extra-curricular and enrichment programs",
      "description": "How can learners interact with peers outside academics?",
      "group": "wellbeing",
      "options": [
        {
          "key": "activities",
          "label": "Monthly enrichment activities or field trips",
          "description": "Scheduled events for all learners.",
          "tradeoff": "Reaches everyone, but costs more and carries travel and safety duties.",
          "rationale": "Regular shared activities build connection and wellbeing. Travel and supervision raise cost and child-safety duties (DepEd Order 40, s. 2012). Hypothetical weight.",
          "effects": {
            "efficiency": 2,
            "security": -2,
            "sustainability": -2,
            "fairness": 1,
            "cost": -2
          },
          "gains": "Learners who gain peer connection",
          "loses": "DepEd budget; learners who cannot travel",
          "is_default": true,
          "id": "enrichment.activities"
        },
        {
          "key": "clubs",
          "label": "Clubs and organisations",
          "description": "Interest-based groups that learners can join.",
          "tradeoff": "Low cost and learner-led, but only active learners take part and online clubs raise online-safety duties.",
          "rationale": "Clubs let learners connect over shared interests at low cost. Online contact among minors needs supervision. Hypothetical weight.",
          "effects": {
            "efficiency": 1,
            "security": -2,
            "fairness": 1,
            "cost": -1
          },
          "gains": "Learners who join clubs",
          "loses": "Learners who are not active joiners",
          "is_default": false,
          "id": "enrichment.clubs"
        },
        {
          "key": "none",
          "label": "No other programs",
          "description": "The platform covers academics only.",
          "tradeoff": "No cost, but learners lose peer connection.",
          "rationale": "Without peer contact, isolation and low motivation are more likely, and no safety exposure is added. Hypothetical weight.",
          "effects": {
            "efficiency": -1,
            "fairness": -1,
            "cost": 1
          },
          "gains": "DepEd budget; teachers' time",
          "loses": "Learners who lose peer connection",
          "is_default": false,
          "id": "enrichment.none"
        }
      ],
      "id": "enrichment"
    },
    {
      "key": "conduct",
      "name": "School conduct policies",
      "description": "What protects learners from bullying and cyberbullying, prevents cheating and sets expectations for computer ethics and online etiquette?",
      "group": "wellbeing",
      "options": [
        {
          "key": "reminders",
          "label": "General reminders only",
          "description": "Incidents are handled case by case with no written online code.",
          "tradeoff": "No set-up cost, but victims are unprotected and sanctions are inconsistent.",
          "rationale": "Unclear rules leave victims unprotected and learners unfairly sanctioned. Schools remain bound by RA 10627 and DepEd Order 40, s. 2012. Hypothetical weight.",
          "effects": {
            "accountability": -5,
            "security": -5,
            "efficiency": -1,
            "cost": 1
          },
          "gains": "DepEd and schools (no set-up work)",
          "loses": "Learners who are bullied or unfairly sanctioned",
          "is_default": true,
          "id": "conduct.reminders"
        },
        {
          "key": "code",
          "label": "Written code with confidential reporting and restorative responses",
          "description": "Covers anti-bullying, integrity and netiquette. Learners and parents acknowledge it at enrolment, and trained staff respond.",
          "tradeoff": "Protects learners and gives due process, but needs trained staff and orientation.",
          "rationale": "A written code, a confidential channel and graduated responses meet RA 10627 and DepEd Order 40, s. 2012 and give learners due process. Hypothetical weight.",
          "effects": {
            "accountability": 6,
            "security": 5,
            "efficiency": 1,
            "cost": -1
          },
          "gains": "Learners and parents (clear rules and a safe way to report)",
          "loses": "Staff (training and case handling)",
          "is_default": false,
          "id": "conduct.code"
        },
        {
          "key": "monitoring",
          "label": "Written code plus active monitoring and strict sanctions",
          "description": "Automated moderation of chats, forums and submissions with predefined penalties.",
          "tradeoff": "Quick detection, but monitors minors' messages and risks disproportionate penalties.",
          "rationale": "Monitoring catches more incidents quickly, but reading minors' messages raises privacy concerns (RA 10173) and zero-tolerance penalties can be disproportionate. Hypothetical weight.",
          "effects": {
            "accountability": -1,
            "security": 3,
            "privacy": -5,
            "fairness": -1,
            "efficiency": 2,
            "cost": -2
          },
          "gains": "School staff who want fast detection",
          "loses": "Learners' privacy; learners facing strict penalties",
          "is_default": false,
          "id": "conduct.monitoring"
        }
      ],
      "id": "conduct"
    },
    {
      "key": "data",
      "name": "Learner data and analytics",
      "description": "How much learner data is collected, who holds it, and who may use it?",
      "group": "data",
      "options": [
        {
          "key": "extensive",
          "label": "Detailed tracking with third-party analytics",
          "description": "Rich behaviour data is shared with outside analytics providers.",
          "tradeoff": "Best early-warning insight, but surveils minors and raises consent and breach risks.",
          "rationale": "Third-party sharing of children's data raises consent and breach risks under RA 10173. Detailed data improves early warning. Hypothetical weight.",
          "effects": {
            "privacy": -9,
            "security": -6,
            "accountability": -4,
            "efficiency": 3,
            "cost": 1
          },
          "gains": "DepEd planners and analytics vendors",
          "loses": "Learners' privacy; parents who cannot control data use",
          "is_default": true,
          "id": "data.extensive"
        },
        {
          "key": "minimal",
          "label": "Minimal, school-controlled data",
          "description": "Only data needed for teaching is collected and held by the school.",
          "tradeoff": "Strongest privacy, but weaker early-warning insight.",
          "rationale": "Collecting less and keeping it at school limits the damage of any breach and respects minors' privacy. Hypothetical weight.",
          "effects": {
            "privacy": 8,
            "security": 3,
            "accountability": 3,
            "efficiency": -2,
            "cost": -1
          },
          "gains": "Learners and parents (privacy); schools holding the data",
          "loses": "Planners who lose early-warning insight",
          "is_default": false,
          "id": "data.minimal"
        },
        {
          "key": "moderate",
          "label": "Moderate tracking on DepEd-hosted analytics",
          "description": "No third-party sharing, with consent and retention limits.",
          "tradeoff": "Keeps most analytic value with clear limits, but needs DepEd capacity to host and govern data.",
          "rationale": "Keeping analytics inside DepEd with consent and retention limits balances insight and privacy. Hypothetical weight.",
          "effects": {
            "privacy": 3,
            "security": 2,
            "accountability": 4,
            "efficiency": 1,
            "cost": -1
          },
          "gains": "Learners (privacy with some insight); DepEd planners",
          "loses": "DepEd (hosting and governance work)",
          "is_default": false,
          "id": "data.moderate"
        }
      ],
      "id": "data"
    },
    {
      "key": "progress",
      "name": "Learner progress reporting",
      "description": "How do learners, parents and teachers know a learner's progress, and what safeguards support learning at a distance?",
      "group": "data",
      "options": [
        {
          "key": "dashboard",
          "label": "Real-time dashboard with early-warning alerts",
          "description": "Visible to teachers, learners and parents, with prompts for remediation.",
          "tradeoff": "Timely help, but can pressure learners and exposes more data.",
          "rationale": "Visible progress allows timely help (DepEd Order 31, s. 2020 distance assessment). It exposes more learner data and can pressure learners. Hypothetical weight.",
          "effects": {
            "efficiency": 3,
            "fairness": 1,
            "privacy": -3,
            "accountability": 1,
            "cost": -2
          },
          "gains": "Teachers, parents and learners who can act early",
          "loses": "Learners under pressure; learners' data exposure",
          "is_default": true,
          "id": "progress.dashboard"
        },
        {
          "key": "periodic",
          "label": "Periodic reports with scheduled check-ins",
          "description": "Quarterly reports plus teacher and parent check-ins.",
          "tradeoff": "Moderate transparency at low data exposure, but problems can be found late.",
          "rationale": "Scheduled reports and check-ins give some transparency with little extra data, but delays can let struggling learners slip. Hypothetical weight.",
          "effects": {
            "efficiency": 1,
            "fairness": 1,
            "privacy": -1,
            "cost": -1
          },
          "gains": "Parents and teachers who meet on schedule",
          "loses": "Learners whose problems are noticed late",
          "is_default": false,
          "id": "progress.periodic"
        },
        {
          "key": "teacher",
          "label": "Teacher-only records, shared on request",
          "description": "Progress information stays with the teacher.",
          "tradeoff": "Lowest data exposure, but learners and parents are kept in the dark.",
          "rationale": "Hidden progress information lets struggling learners fall through and weakens parents' oversight. Hypothetical weight.",
          "effects": {
            "efficiency": -2,
            "accountability": -3,
            "fairness": -1,
            "privacy": 2,
            "cost": 1
          },
          "gains": "Teachers (no reporting duty); learners' data privacy",
          "loses": "Parents and learners who cannot see progress",
          "is_default": false,
          "id": "progress.teacher"
        }
      ],
      "id": "progress"
    },
    {
      "key": "management",
      "name": "Platform management",
      "description": "Who owns, funds, operates and is accountable for the platform?",
      "group": "governance",
      "options": [
        {
          "key": "central",
          "label": "Centralised DepEd management",
          "description": "DepEd owns and runs the platform.",
          "tradeoff": "Clear accountability and uniform service, but less responsive to local needs.",
          "rationale": "A single owner gives clear accountability and uniform service (RA 9155). Local needs are served more slowly. Hypothetical weight.",
          "effects": {
            "accountability": 3,
            "fairness": 1,
            "efficiency": -1,
            "cost": -1
          },
          "gains": "DepEd (control) and learners (uniform service)",
          "loses": "Local schools with specific needs",
          "is_default": true,
          "id": "management.central"
        },
        {
          "key": "shared",
          "label": "Shared governance between DepEd and local schools",
          "description": "Schools take part in decisions and operations.",
          "tradeoff": "More responsive, but capacity and security practices vary by school.",
          "rationale": "Shared governance fits local needs, but accountability is spread out and school capacity is uneven. Hypothetical weight.",
          "effects": {
            "accountability": 2,
            "efficiency": 1,
            "fairness": 1,
            "security": -2,
            "cost": -1
          },
          "gains": "Schools and local governments with a voice",
          "loses": "Learners in schools with weak capacity",
          "is_default": false,
          "id": "management.shared"
        },
        {
          "key": "ppp",
          "label": "Public-private partnership",
          "description": "A private partner builds or operates parts of the platform.",
          "tradeoff": "Adds capacity, but risks vendor lock-in and loss of data control.",
          "rationale": "Partnerships add capacity (RA 11966) but dilute accountability and put learner data in a vendor's hands. Hypothetical weight.",
          "effects": {
            "efficiency": 2,
            "accountability": -3,
            "privacy": -3,
            "security": -2,
            "cost": 2
          },
          "gains": "DepEd budget; vendors and telecom providers",
          "loses": "Learners' data control; DepEd accountability",
          "is_default": false,
          "id": "management.ppp"
        }
      ],
      "id": "management"
    },
    {
      "key": "privacy_gov",
      "name": "Data privacy governance",
      "description": "Who is accountable for protecting learner and staff data, and how are consent, access, retention and breaches handled? (How much data is collected is covered under learner data and analytics.)",
      "group": "governance",
      "options": [
        {
          "key": "basic",
          "label": "General consent at enrolment, no privacy officer",
          "description": "Data is collected as needed with no formal retention rules.",
          "tradeoff": "No admin cost, but no one is accountable for protecting children's data.",
          "rationale": "Without a privacy officer, consent specific to minors, or retention rules, the platform falls short of RA 10173. Hypothetical weight.",
          "effects": {
            "accountability": -7,
            "privacy": -6,
            "security": -2,
            "cost": 2
          },
          "gains": "DepEd (no extra admin work)",
          "loses": "Learners and parents whose data is poorly protected",
          "is_default": true,
          "id": "privacy_gov.basic"
        },
        {
          "key": "design",
          "label": "Privacy by design with a Data Protection Officer",
          "description": "Informed parental consent, data minimisation, retention limits, access and correction rights, and mandatory breach notification.",
          "tradeoff": "Strongest protection of children's privacy, but adds administrative cost and limits data use.",
          "rationale": "Meets the Data Privacy Act's accountability and consent requirements and builds trust in the platform. Hypothetical weight.",
          "effects": {
            "accountability": 7,
            "privacy": 8,
            "security": 2,
            "efficiency": -1,
            "cost": -2
          },
          "gains": "Learners and parents (strong rights); the privacy regulator",
          "loses": "DepEd (admin cost); data users who want broad access",
          "is_default": false,
          "id": "privacy_gov.design"
        },
        {
          "key": "vendor",
          "label": "Vendors handle privacy under contract",
          "description": "Data processing agreements give DepEd audit rights and penalties.",
          "tradeoff": "Uses vendor expertise, but accountability weakens if audits are lax.",
          "rationale": "Delegating to vendors can dilute accountability if audits are weak, though contracts give DepEd some control. Hypothetical weight.",
          "effects": {
            "accountability": 1,
            "privacy": 1,
            "cost": 1
          },
          "gains": "DepEd (vendor expertise at low cost)",
          "loses": "Learners if audits are weak",
          "is_default": false,
          "id": "privacy_gov.vendor"
        }
      ],
      "id": "privacy_gov"
    },
    {
      "key": "cybersecurity",
      "name": "Cybersecurity",
      "description": "How is the platform protected from breaches, ransomware, account takeover and outages, and who sets the baseline and responds to incidents?",
      "group": "governance",
      "options": [
        {
          "key": "basic",
          "label": "Basic protections left to each school or user",
          "description": "Passwords and antivirus only.",
          "tradeoff": "Cheapest, but exposes learners' data and accounts.",
          "rationale": "Weak, uneven security exposes minors' data and risks learning continuity (RA 10175, RA 10173). Hypothetical weight.",
          "effects": {
            "security": -10,
            "privacy": -2,
            "accountability": -2,
            "cost": 2
          },
          "gains": "DepEd budget",
          "loses": "Learners whose data and accounts are exposed",
          "is_default": true,
          "id": "cybersecurity.basic"
        },
        {
          "key": "central",
          "label": "Centralised baseline with incident response",
          "description": "Multi-factor authentication for staff, encryption, role-based access, patching, backups, testing and an incident plan.",
          "tradeoff": "Strong, uniform protection, but a central target and a cost for capacity.",
          "rationale": "A common baseline lowers breach risk and sets a clear response plan (National Cybersecurity Plan 2022). Centralisation creates a single point of failure. Hypothetical weight.",
          "effects": {
            "security": 10,
            "privacy": 2,
            "accountability": 2,
            "cost": -3
          },
          "gains": "Learners and schools (uniform protection)",
          "loses": "DepEd budget; the system if the central point is attacked",
          "is_default": false,
          "id": "cybersecurity.central"
        },
        {
          "key": "outsourced",
          "label": "Outsourced managed security with periodic audits",
          "description": "Cloud-provider or managed security with third-party audits.",
          "tradeoff": "Strong expertise on call, but less direct control.",
          "rationale": "Managed security gives expertise that schools lack. DepEd has less direct control over how it is done. Hypothetical weight.",
          "effects": {
            "security": 6,
            "accountability": -1,
            "privacy": 1,
            "cost": -1
          },
          "gains": "Schools without security staff",
          "loses": "DepEd (less direct control)",
          "is_default": false,
          "id": "cybersecurity.outsourced"
        }
      ],
      "id": "cybersecurity"
    }
  ],
  "interactions": [
    {
      "name": "Online only with learner-owned devices",
      "effects": {
        "fairness": -3
      },
      "justification": "Learners without a device and without a connection are excluded twice.",
      "assumption": "Poorer households have fewer devices and weaker signal.",
      "limitation": "Overlap between the two groups varies.",
      "option_a_id": "connectivity.online",
      "option_b_id": "devices.byod",
      "option_a_label": "Connectivity model: Online only",
      "option_b_label": "Gadgets and devices: Learners use their own devices"
    },
    {
      "name": "Lent devices without emergency support",
      "effects": {
        "fairness": -2
      },
      "justification": "When a loaned device breaks or goes missing and no hub or replacement exists, poor families carry the loss and liability.",
      "assumption": "Loan terms hold families responsible for damage.",
      "limitation": "Loan terms and enforcement vary by school.",
      "option_a_id": "devices.lent",
      "option_b_id": "emergency.none",
      "option_a_label": "Gadgets and devices: DepEd lends devices for use",
      "option_b_label": "Emergency access and community support: No formal arrangement"
    },
    {
      "name": "Devices without training",
      "effects": {
        "efficiency": -2,
        "sustainability": -4
      },
      "justification": "Devices that teachers and learners cannot use sit idle, wasting resources and adding e-waste.",
      "assumption": "Idle devices still have a lifecycle cost.",
      "limitation": "Usage rates are not modelled.",
      "option_a_id": "devices.provided",
      "option_b_id": "training.none",
      "option_a_label": "Gadgets and devices: DepEd issues devices to learners",
      "option_b_label": "Learner and teacher training: No dedicated training"
    },
    {
      "name": "Live sessions on online-only access",
      "effects": {
        "fairness": -2
      },
      "justification": "Fixed live sessions on a connection-only platform shut out learners with weak signal or shared devices.",
      "assumption": "Live sessions need steady bandwidth at set times.",
      "limitation": "Bandwidth needs depend on the tools used.",
      "option_a_id": "interaction.sync",
      "option_b_id": "connectivity.online",
      "option_a_label": "Student-teacher interaction: Live (synchronous) sessions",
      "option_b_label": "Connectivity model: Online only"
    },
    {
      "name": "Regional content works best offline",
      "effects": {
        "fairness": 2
      },
      "justification": "Localised, cached content reaches learners who are both language minorities and poorly connected.",
      "assumption": "Both groups overlap in remote areas.",
      "limitation": "Overlap varies.",
      "option_a_id": "language.regional",
      "option_b_id": "connectivity.cached",
      "option_a_label": "Language of instruction and content: Localised content in regional languages",
      "option_b_label": "Connectivity model: Offline with periodic sync"
    },
    {
      "name": "Visual-only interface with identical exams",
      "effects": {
        "fairness": -2,
        "accountability": -2
      },
      "justification": "Learners with disabilities face the same barrier twice, in the interface and in the assessment.",
      "assumption": "Disability barriers add up across the learner's day.",
      "limitation": "The size of each barrier varies by disability.",
      "option_a_id": "accessibility.visual",
      "option_b_id": "assessment.uniform",
      "option_a_label": "Platform accessibility: Basic visual-only interface",
      "option_b_label": "Learning activities and exams (fairness and inclusion): Same activities and exams for all"
    },
    {
      "name": "Heavy data collection with untrained staff",
      "effects": {
        "security": -5,
        "privacy": -4
      },
      "justification": "Teachers who are not trained cannot set privacy options or spot misuse of children's data.",
      "assumption": "Teachers are the first line of data handling.",
      "limitation": "School-level practices vary.",
      "option_a_id": "data.extensive",
      "option_b_id": "training.none",
      "option_a_label": "Learner data and analytics: Detailed tracking with third-party analytics",
      "option_b_label": "Learner and teacher training: No dedicated training"
    },
    {
      "name": "Detailed tracking with weak security",
      "effects": {
        "security": -6,
        "privacy": -2
      },
      "justification": "A large store of learner data protected by basic measures makes a breach more likely and more damaging.",
      "assumption": "Breach harm grows with the amount of data stored.",
      "limitation": "Actual breach likelihood is not modelled.",
      "option_a_id": "data.extensive",
      "option_b_id": "cybersecurity.basic",
      "option_a_label": "Learner data and analytics: Detailed tracking with third-party analytics",
      "option_b_label": "Cybersecurity: Basic protections left to each school or user"
    },
    {
      "name": "Proctoring on top of detailed tracking",
      "effects": {
        "privacy": -5,
        "accountability": -3
      },
      "justification": "Exam monitoring adds biometric-like and behaviour data to an already large store of minors' data.",
      "assumption": "Proctoring data is retained and shared with the same analytics providers.",
      "limitation": "Retention practices vary by vendor.",
      "option_a_id": "grading.proctoring",
      "option_b_id": "data.extensive",
      "option_a_label": "Grading, academic integrity and honors: Automated proctoring and plagiarism detection",
      "option_b_label": "Learner data and analytics: Detailed tracking with third-party analytics"
    },
    {
      "name": "Public-private partnership with vendor-run privacy",
      "effects": {
        "accountability": -3,
        "privacy": -2
      },
      "justification": "When both operations and privacy sit with vendors, no one inside DepEd holds clear accountability.",
      "assumption": "Audit rights are weaker in practice than on paper.",
      "limitation": "Contract terms vary.",
      "option_a_id": "management.ppp",
      "option_b_id": "privacy_gov.vendor",
      "option_a_label": "Platform management: Public-private partnership",
      "option_b_label": "Data privacy governance: Vendors handle privacy under contract"
    },
    {
      "name": "No help desk and no training",
      "effects": {
        "efficiency": -2,
        "fairness": -1
      },
      "justification": "Learners with neither training nor help are stranded as soon as something goes wrong.",
      "assumption": "The least confident users are the least likely to ask.",
      "limitation": "Effects depend on learner digital literacy.",
      "option_a_id": "support.email",
      "option_b_id": "training.none",
      "option_a_label": "Technical support and help resources: Email support on request only",
      "option_b_label": "Learner and teacher training: No dedicated training"
    },
    {
      "name": "Tutoring with a progress dashboard",
      "effects": {
        "efficiency": 2
      },
      "justification": "Early-warning alerts tell tutors who needs help, so tiered support reaches the right learners sooner.",
      "assumption": "Alerts are acted on in a timely way.",
      "limitation": "Alert quality is not modelled.",
      "option_a_id": "tutoring.tiered",
      "option_b_id": "progress.dashboard",
      "option_a_label": "Tutoring and one-on-one academic support: Tiered support with progress tracking",
      "option_b_label": "Learner progress reporting: Real-time dashboard with early-warning alerts"
    }
  ],
  "team": [
    {
      "name": "Raenalyn Gabrielle Biagtan",
      "role_title": "",
      "contribution": ""
    },
    {
      "name": "Michael Ross Buela",
      "role_title": "",
      "contribution": ""
    },
    {
      "name": "Lyle Camus",
      "role_title": "",
      "contribution": ""
    },
    {
      "name": "Sunrise Galan",
      "role_title": "",
      "contribution": ""
    },
    {
      "name": "Cayle Sam Panganiban",
      "role_title": "",
      "contribution": ""
    }
  ],
  "ai": {
    "intro": "Generative AI tools were used to support this project. This page declares what they were used for, in line with the course rules on the use of generative AI.",
    "uses": [
      {
        "tool": "Kiro (AI coding assistant)",
        "purpose": "Writing and debugging the website code, the management modules and automated tests.",
        "scope": "Code and tests"
      },
      {
        "tool": "Kiro (AI coding assistant)",
        "purpose": "Drafting scenario content, indicator and option wording, and candidate references for the model.",
        "scope": "Draft text and starting values"
      }
    ],
    "responsibility": "The group is responsible for the model. The group verifies every source, justifies every rule and weight, and validates the results. AI-generated ethical judgments do not replace the rule-based model: scores come only from the rules published on the How it works page.",
    "limits": [
      "AI output can contain errors, including incorrect or invented citations.",
      "Effect values are hypothetical and are not produced by AI as evidence.",
      "AI was not used to make the ethical judgments that the model represents."
    ]
  }
};
