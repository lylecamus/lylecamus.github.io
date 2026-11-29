/* Scenario 7 content: Digital Learning for Public Schools. Generated from database/data/simulator/scenario-07-digital-learning-public-schools.json */
window.SIM_DATA = {
  "settings": {
    "base_score": 50,
    "min_score": 0,
    "max_score": 100,
    "team_name": "Ethics Across Borders",
    "scenario_title": "Digital Learning for Public Schools: A Unified DepEd Platform, Including Geographically Isolated Communities",
    "scenario_summary": "The Department of Education (DepEd) plans one digital learning platform for all public schools, including island, mountain and indigenous community schools with poor connectivity. You advise DepEd on six decisions. Each choice shifts trade-offs among equity of access, governance, sustainability, learner privacy, child safety and learning effectiveness.",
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
      "Only the interactions listed in the model are considered; other interactions may exist."
    ],
    "limitations": [
      "Philippine legal and program details are simplified. The model is not legal advice.",
      "Learning outcomes (test scores) are not modelled, only access and safeguards.",
      "The model illustrates trade-offs and does not predict real outcomes.",
      "Weights are hypothetical and were set by group judgement; different reasonable people could set different values.",
      "Indicators are simplified and do not separate different affected groups.",
      "Time, cost in currency and detailed legal requirements are not modelled.",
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
      "key": "efficiency",
      "name": "Learning Support Effectiveness",
      "area": "efficiency",
      "description": "How well the platform supports teaching and learning in practice.",
      "interpretation": "Higher means more useful in classrooms. A low value is the cost of caution."
    }
  ],
  "variables": [
    {
      "key": "connectivity",
      "name": "Connectivity model",
      "description": "How the platform works without good internet.",
      "options": [
        {
          "key": "online",
          "label": "Online-only platform",
          "description": "Requires continuous internet.",
          "tradeoff": "Cheapest to build, but excludes poorly connected schools.",
          "rationale": "Digital-only models exclude those with limited connectivity (UNICEF & ITU, 2020), which in the Philippines means many GIDA schools and low-income households. Continuous connection sends learner activity to remote servers, which increases exposure. Hypothetical weight.",
          "effects": {
            "fairness": -20,
            "efficiency": 10,
            "sustainability": -5,
            "privacy": -5
          },
          "is_default": true,
          "id": "connectivity.online"
        },
        {
          "key": "offline",
          "label": "Offline-first with periodic sync",
          "description": "Content is cached locally and syncs when possible.",
          "tradeoff": "Works in remote schools, but costs more to build.",
          "rationale": "Offline-first design is a standard approach for low-connectivity contexts (UNESCO, 2023) and fits GIDA schools with intermittent signal. Learner records stay on local school servers between syncs, so less data moves through third parties. Hypothetical weight.",
          "effects": {
            "fairness": 20,
            "efficiency": -10,
            "sustainability": 5,
            "privacy": 5
          },
          "is_default": false,
          "id": "connectivity.offline"
        }
      ],
      "id": "connectivity"
    },
    {
      "key": "devices",
      "name": "Devices",
      "description": "Where learners get devices.",
      "options": [
        {
          "key": "byod",
          "label": "Learners bring their own devices",
          "description": "No school-provided devices.",
          "tradeoff": "No device cost to the agency, but many learners have none.",
          "rationale": "Device ownership follows income, so this widens gaps (van Dijk, 2020). Personal devices mix learner data with family accounts and apps, and the school cannot enforce updates or safeguards. Hypothetical weight.",
          "effects": {
            "fairness": -15,
            "sustainability": 5,
            "efficiency": 5,
            "privacy": -5,
            "security": -5
          },
          "is_default": true,
          "id": "devices.byod"
        },
        {
          "key": "school",
          "label": "School-lent shared devices",
          "description": "Devices provided to schools.",
          "tradeoff": "More equal, but costly and creates e-waste.",
          "rationale": "Providing devices narrows access gaps but adds lifecycle impact (Forti et al., 2020), including e-waste handling under RA 9003 and RA 6969. School-managed devices can be configured and monitored by the school, which keeps learner data off personal accounts. Hypothetical weight.",
          "effects": {
            "fairness": 15,
            "sustainability": -10,
            "efficiency": -5,
            "privacy": 5,
            "security": 5
          },
          "is_default": false,
          "id": "devices.school"
        }
      ],
      "id": "devices"
    },
    {
      "key": "content",
      "name": "Language and content",
      "description": "Language and local relevance of materials.",
      "options": [
        {
          "key": "single",
          "label": "Single national-language content (Filipino or English)",
          "description": "One set of materials.",
          "tradeoff": "Cheaper, but less accessible for some learners.",
          "rationale": "Learning in a language learners understand improves outcomes (UNESCO, 2023); the Enhanced Basic Education Act (RA 10533) supports mother tongue-based instruction in early grades.",
          "effects": {
            "fairness": -10,
            "efficiency": 5
          },
          "is_default": true,
          "id": "content.single"
        },
        {
          "key": "local",
          "label": "Localised content in regional languages",
          "description": "Materials adapted by region and mother tongue, such as Cebuano, Ilocano, Hiligaynon and others.",
          "tradeoff": "More inclusive, but costs more.",
          "rationale": "Localisation, consistent with the mother tongue approach in RA 10533, improves access and relevance. Privacy notices and complaint channels in learners' and parents' own languages make rights usable in practice (RA 10173 transparency principle). Hypothetical weight.",
          "effects": {
            "fairness": 10,
            "efficiency": -5,
            "accountability": 5
          },
          "is_default": false,
          "id": "content.local"
        }
      ],
      "id": "content"
    },
    {
      "key": "teachers",
      "name": "Teacher training",
      "description": "Support for teachers.",
      "options": [
        {
          "key": "none",
          "label": "No dedicated training",
          "description": "Teachers learn on their own.",
          "tradeoff": "No cost, but uneven use.",
          "rationale": "Technology without teacher support often fails to improve learning (Reich, 2020). Without training, teachers are less able to spot data misuse or unsafe account practices, and complaints have no clear route. Hypothetical weight.",
          "effects": {
            "fairness": -5,
            "efficiency": -10,
            "accountability": -5,
            "security": -5
          },
          "is_default": true,
          "id": "teachers.none"
        },
        {
          "key": "training",
          "label": "Ongoing training and support",
          "description": "Training and a help channel.",
          "tradeoff": "Improves use, but takes teacher time and budget.",
          "rationale": "Teacher support is a major factor in effective use (UNESCO, 2023). Trained teachers can explain learner rights, flag misuse and handle complaints, and they apply basic child-safety and account-security practice (RA 10173; RA 7610). Hypothetical weight.",
          "effects": {
            "fairness": 5,
            "efficiency": 10,
            "sustainability": -3,
            "accountability": 5,
            "security": 5
          },
          "is_default": false,
          "id": "teachers.training"
        }
      ],
      "id": "teachers"
    },
    {
      "key": "data",
      "name": "Learner data and analytics",
      "description": "How learner data is used.",
      "options": [
        {
          "key": "extensive",
          "label": "Detailed tracking with third-party analytics",
          "description": "Rich behavioural data and vendor analytics.",
          "tradeoff": "Enables personalisation, but heavy data collection about children.",
          "rationale": "Extensive collection of children's data raises consent and proportionality concerns (RA 10173; UNESCO, 2021) and child protection duties (RA 7610).",
          "effects": {
            "privacy": -20,
            "security": -10,
            "accountability": -5,
            "efficiency": 10
          },
          "is_default": true,
          "id": "data.extensive"
        },
        {
          "key": "minimal",
          "label": "Minimal, school-controlled data",
          "description": "Only data needed for teaching, held by the agency.",
          "tradeoff": "Protects children, but less insight.",
          "rationale": "Data minimisation is a core principle of RA 10173. Data minimisation and school control follow the proportionality principle of the Data Privacy Act and make oversight simpler (RA 10173; NPC guidance). Hypothetical weight.",
          "effects": {
            "privacy": 15,
            "security": 5,
            "efficiency": -5,
            "accountability": 10
          },
          "is_default": false,
          "id": "data.minimal"
        }
      ],
      "id": "data"
    },
    {
      "key": "hosting",
      "name": "Infrastructure",
      "description": "Where the platform runs.",
      "options": [
        {
          "key": "grid",
          "label": "Standard cloud on grid power",
          "description": "Typical cloud hosting.",
          "tradeoff": "Cheap, but higher footprint.",
          "rationale": "Cloud footprint depends on energy mix (Patterson et al., 2021), and the Philippine grid still relies heavily on coal (Department of Energy).",
          "effects": {
            "sustainability": -10,
            "efficiency": 5
          },
          "is_default": true,
          "id": "hosting.grid"
        },
        {
          "key": "green",
          "label": "Renewable-powered, efficient hosting",
          "description": "Hosting on cleaner energy.",
          "tradeoff": "Lower footprint, but higher cost.",
          "rationale": "Cleaner hosting reduces emissions.",
          "effects": {
            "sustainability": 15,
            "efficiency": -5
          },
          "is_default": false,
          "id": "hosting.green"
        }
      ],
      "id": "hosting"
    }
  ],
  "interactions": [
    {
      "name": "Online-only with learner-owned devices",
      "effects": {
        "fairness": -15
      },
      "justification": "Learners without devices and without connectivity are excluded twice over.",
      "assumption": "Poorer households have fewer devices and weaker signal.",
      "limitation": "Overlap between the two groups varies.",
      "option_a_id": "connectivity.online",
      "option_b_id": "devices.byod",
      "option_a_label": "Connectivity model: Online-only platform",
      "option_b_label": "Devices: Learners bring their own devices"
    },
    {
      "name": "Devices without teacher support",
      "effects": {
        "efficiency": -10,
        "sustainability": -5
      },
      "justification": "Devices that teachers cannot use sit idle, wasting resources and adding e-waste.",
      "assumption": "Idle devices still have a lifecycle cost.",
      "limitation": "Usage rates are not modelled.",
      "option_a_id": "devices.school",
      "option_b_id": "teachers.none",
      "option_a_label": "Devices: School-lent shared devices",
      "option_b_label": "Teacher training: No dedicated training"
    },
    {
      "name": "Heavy data collection with untrained staff",
      "effects": {
        "security": -10,
        "privacy": -10
      },
      "justification": "Teachers who are not trained cannot configure privacy settings or spot misuse of children's data.",
      "assumption": "Teachers are first line of data handling.",
      "limitation": "School-level practices vary.",
      "option_a_id": "data.extensive",
      "option_b_id": "teachers.none",
      "option_a_label": "Learner data and analytics: Detailed tracking with third-party analytics",
      "option_b_label": "Teacher training: No dedicated training"
    },
    {
      "name": "Regional content works best offline",
      "effects": {
        "fairness": 10
      },
      "justification": "Localised, cached content reaches learners who are both language-minority and poorly connected.",
      "assumption": "Both groups overlap in remote areas.",
      "limitation": "Overlap varies.",
      "option_a_id": "content.local",
      "option_b_id": "connectivity.offline",
      "option_a_label": "Language and content: Localised content in regional languages",
      "option_b_label": "Connectivity model: Offline-first with periodic sync"
    },
    {
      "name": "Online platform on fossil-heavy hosting",
      "effects": {
        "sustainability": -10
      },
      "justification": "Always-on, server-heavy designs use more energy than cached designs.",
      "assumption": "Server load is higher when online-only.",
      "limitation": "Actual load varies.",
      "option_a_id": "hosting.grid",
      "option_b_id": "connectivity.online",
      "option_a_label": "Infrastructure: Standard cloud on grid power",
      "option_b_label": "Connectivity model: Online-only platform"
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
