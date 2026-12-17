/* Scenario 7 content: Digital Learning for Public Schools. Generated from database/data/simulator/scenario-07-digital-learning-public-schools.json */
window.SIM_DATA = {
  "settings": {
    "base_score": 50,
    "min_score": 0,
    "max_score": 100,
    "team_name": "Ethics Across Borders",
    "scenario_title": "Digital Learning for Public Schools: A Unified DepEd Platform, Including Geographically Isolated Communities",
    "scenario_summary": "The Department of Education (DepEd) plans one digital learning platform for all public schools, including island, mountain and indigenous community schools with poor connectivity. You advise DepEd on 21 decisions in six groups: access and technology, content and pedagogy, capacity and support, student wellbeing, learner progress, and platform governance. Each choice shifts trade-offs among equity of access, governance, sustainability, learner privacy, child safety and learning effectiveness.",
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
      "Effects are added as integer points per indicator, then normalized so that a net of 0 gives the base score, the best possible total gives the maximum and the worst possible total gives the minimum.",
      "Each option carries score adjustments (in points, from -20 to +20) on six indicators. Scores and rationale come from the group's consequences scoring sheet. A blank cell means no adjustment. Only options listed in the sheet are offered.",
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
      "Generative AI helped with research and code, but all sources and the model rules must be checked and justified by the group."
    ],
    "references": [
      {
        "n": 1,
        "citation": "Department of Education (2020). DepEd Order No. 12, s. 2020: Adoption of the Basic Education Learning Continuity Plan for School Year 2020-2021.",
        "url": "https://www.deped.gov.ph/wp-content/uploads/2020/06/DO_s2020_012.pdf"
      },
      {
        "n": 2,
        "citation": "OECD (2023). PISA 2022 Results: Country Note, Philippines.",
        "url": "https://www.oecd.org/pisa/"
      },
      {
        "n": 3,
        "citation": "Republic Act No. 10533 (2013). Enhanced Basic Education Act of 2013, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra2013/ra_10533_2013.html"
      },
      {
        "n": 4,
        "citation": "Republic Act No. 10929 (2017). Free Internet Access in Public Places Act, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra2017/ra_10929_2017.html"
      },
      {
        "n": 5,
        "citation": "Republic Act No. 7610 (1992). Special Protection of Children Against Abuse, Exploitation and Discrimination Act, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra1992/ra_7610_1992.html"
      },
      {
        "n": 6,
        "citation": "Department of Trade and Industry (2021). Launch of the National Artificial Intelligence Strategy Roadmap (NAIS-PH). DTI What's Up No. 13, Philippines.",
        "url": "https://dtiwebfiles.s3-ap-southeast-1.amazonaws.com/e-library/Main+Publications/What's+Up/2021/What's+Up+No.+13.pdf"
      },
      {
        "n": 7,
        "citation": "Department of Trade and Industry (2024). National AI Strategy Roadmap 2.0 (NAISR 2.0), Philippines.",
        "url": "https://naisr.cair.ph/"
      },
      {
        "n": 8,
        "citation": "National Privacy Commission (Philippines). Implementing Rules and Regulations of the Data Privacy Act of 2012 and NPC issuances.",
        "url": "https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/"
      },
      {
        "n": 9,
        "citation": "Department of Energy (Philippines) (2024). 2024 Philippine Energy Situationer and Key Energy Statistics.",
        "url": "https://prod-cms.doe.gov.ph/documents/d/guest/2024-philippine-energy-situationer-and-key-energy-statistics-pdf"
      },
      {
        "n": 10,
        "citation": "UNESCO (2023). Global Education Monitoring Report 2023: Technology in education: A tool on whose terms?",
        "url": "https://doi.org/10.54676/UZQV8501"
      },
      {
        "n": 11,
        "citation": "UNICEF & ITU (2020). How many children and young people have internet access at home? Estimating digital connectivity during the COVID-19 pandemic.",
        "url": "https://www.unicef.org/reports/how-many-children-and-young-people-have-internet-access-home-2020"
      },
      {
        "n": 12,
        "citation": "Reich, J. (2020). Failure to Disrupt: Why Technology Alone Can't Transform Education. Harvard University Press.",
        "url": ""
      },
      {
        "n": 13,
        "citation": "van Dijk, J. (2020). The Digital Divide. Polity Press.",
        "url": ""
      },
      {
        "n": 14,
        "citation": "Forti, V., Baldé, C. P., Kuehr, R., & Bel, G. (2020). The Global E-waste Monitor 2020. UNU, ITU and ISWA.",
        "url": "https://ewastemonitor.info/gem-2020/"
      },
      {
        "n": 15,
        "citation": "UNESCO (2021). Recommendation on the Ethics of Artificial Intelligence.",
        "url": "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
      },
      {
        "n": 16,
        "citation": "OECD (2019). Recommendation of the Council on Artificial Intelligence (OECD AI Principles).",
        "url": "https://oecd.ai/en/ai-principles"
      },
      {
        "n": 17,
        "citation": "National Institute of Standards and Technology (2023). Artificial Intelligence Risk Management Framework (AI RMF 1.0).",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "n": 18,
        "citation": "Republic Act No. 10173 (2012). Data Privacy Act of 2012, Philippines.",
        "url": "https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html"
      },
      {
        "n": 19,
        "citation": "National Privacy Commission (2024). NPC Advisory No. 2024-04: Guidelines on the Application of the Data Privacy Act of 2012, its Implementing Rules and Regulations, and NPC Issuances to Artificial Intelligence Systems Processing Personal Data (19 December 2024), Philippines.",
        "url": "https://privacy.gov.ph/pips-and-pics/advisories-circulars/"
      },
      {
        "n": 20,
        "citation": "ASEAN (2024). ASEAN Guide on AI Governance and Ethics (non-binding; covers traditional, not generative, AI).",
        "url": "https://asean.org/book/asean-guide-on-ai-governance-and-ethics/"
      },
      {
        "n": 21,
        "citation": "Association for Computing Machinery (2018). ACM Code of Ethics and Professional Conduct.",
        "url": "https://www.acm.org/code-of-ethics"
      },
      {
        "n": 22,
        "citation": "Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. Proceedings of ACL 2019.",
        "url": "https://aclanthology.org/P19-1355/"
      },
      {
        "n": 23,
        "citation": "Patterson, D., et al. (2021). Carbon emissions and large neural network training. arXiv:2104.10350.",
        "url": "https://arxiv.org/abs/2104.10350"
      },
      {
        "n": 24,
        "citation": "National Institute of Standards and Technology (2024). The NIST Cybersecurity Framework (CSF) 2.0.",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "n": 25,
        "citation": "Pugoy, R. A. (2026). IS 201 Topic 1 (T1): Foundations of Computer Ethics. UP Open University",
        "url": "https://reinald-dp.github.io/is201/topic1.html"
      },
      {
        "n": 26,
        "citation": "Pugoy, R. A. (2026). IS 201 Topic 2 (T2): Ethical Frameworks and Professional Responsibility",
        "url": "https://reinald-dp.github.io/is201/topic2.html"
      },
      {
        "n": 27,
        "citation": "Pugoy, R. A. (2026). IS 201 Topic 3 (T3): Privacy, Data, and Digital Rights",
        "url": "https://reinald-dp.github.io/is201/topic3.html"
      },
      {
        "n": 28,
        "citation": "Pugoy, R. A. (2026). IS 201 Topic 4 (T4): Cybersecurity and Cyberethics",
        "url": "https://reinald-dp.github.io/is201/topic4.html"
      },
      {
        "n": 29,
        "citation": "Pugoy, R. A. (2026). IS 201 Topic 5 (T5): AI Ethics",
        "url": "https://reinald-dp.github.io/is201/topic5.html"
      },
      {
        "n": 30,
        "citation": "Pugoy, R. A. (2026). IS 201 Topic 6 (T6): Software Development Ethics",
        "url": "https://reinald-dp.github.io/is201/topic6.html"
      },
      {
        "n": 31,
        "citation": "Magna Carta for Disabled Persons (RA 7277)",
        "url": "https://lawphil.net/statutes/repacts/ra1992/ra_7277_1992.html"
      },
      {
        "n": 32,
        "citation": "WCAG is the DICT prescribed technical standard for accessible web content (captions, text alternatives, keyboard use).",
        "url": "https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/"
      },
      {
        "n": 33,
        "citation": "ACM (2018). Code of Ethics and Professional Conduct",
        "url": "https://www.acm.org/code-of-ethics"
      },
      {
        "n": 34,
        "citation": "Adhikari, J., Mathrani, A., & Parsons, D. (2015). Bring your own device classroom : issues of digital divides in teaching and learning contexts. In Unitec Research Bank (Unitec Institute of Technology). https://www.researchgate.net/publication/290436404_Bring_your_own_device_classroom_Issues_of_digital_divides_in_teaching_and_learning_contexts",
        "url": "https://www.researchgate.net/publication/290436404_Bring_your_own_device_classroom_Issues_of_digital_divides_in_teaching_and_learning_contexts"
      },
      {
        "n": 35,
        "citation": "Moloja, D., Ngqondi, T., & Mpekoa, N. (2024). BYODelving: Unmasking Security Risks in Higher Education Learning Management Systems - A South African Perspective. In IST-Africa Conference (IST-Africa) (pp. 1–8). https://doi.org/10.23919/ist-africa63983.2024.10569717",
        "url": "https://www.researchgate.net/profile/Noluntu-Mpekoa/publication/381903661_BYODelving_Unmasking_Security_Risks_in_Higher_Education_Learning_Management_Systems_-_A_South_African_Perspective/links/67378deb4a70511f072018c7/BYODelving-Unmasking-Security-Risks-in-Higher-Education-Learning-Management-Systems-A-South-African-Perspective.pdf"
      },
      {
        "n": 36,
        "citation": "Fioravanti, R., Ozimek, D., Rodriguez, J., Zulkosky, K., Costea, D., Good, L., Davis, D. M. D., Crothers, J., & Dr, K. M. D. (2024). Bring your own device (BYOD) student experiences and policy considerations for nontraditional colleges. The International Journal of Adult Community and Professional Learning, 31(2), 21–41. https://doi.org/10.18848/2328-6318/cgp/v31i02/21-41",
        "url": "https://www.proquest.com/openview/01b3385e19c282c63ab80b85c63e3ec9/1?pq-origsite=gscholar&cbl=5527632"
      },
      {
        "n": 37,
        "citation": "Arthur-Nyarko, E., & Kariuki, M. G. (n.d.). Learner access to resources for eLearning and preference for eLearning delivery mode in distance education programs in Ghana. https://eric.ed.gov/?id=EJ1228278",
        "url": "https://eric.ed.gov/?id=EJ1228278"
      },
      {
        "n": 38,
        "citation": "Adlawan (2021). Hybrid Learning Strategy: An Educational Panacea in the Time of New Normal. e-SALIKSIK, DepEd.",
        "url": "https://e-saliksik.deped.gov.ph/wp-content/uploads/2023/05/IX_2021_Adlawan_Hybrid-Learning-Strategy-An-Educational-Panacea-in-The-Time-of-New-Normal.pdf"
      },
      {
        "n": 39,
        "citation": "View of exploring the impact of digital divide on the academic performance of STEM students in hybrid modality. (n.d.). https://library.apsce.net/index.php/ICCE/article/view/4981/4909",
        "url": "https://library.apsce.net/index.php/ICCE/article/view/4981/4909"
      },
      {
        "n": 40,
        "citation": "Republic Act No. 9155, Governance of Basic Education Act of 2001",
        "url": "https://www.lawphil.net/statutes/repacts/ra2001/ra_9155_2001.html"
      },
      {
        "n": 41,
        "citation": "Offline Collaborative Learning Approach for Remote Northern Territory Students. Charles Darwin University (ITSE).",
        "url": "https://ris.cdu.edu.au/ws/portalfiles/portal/60236355/ITSE_Offline_Collaborative_Learning_Approach_for_Remote_Northern_Territory_Students_Submitted.pdf"
      },
      {
        "n": 42,
        "citation": "View of Online Learning Management System (OLMS) in Indonesian Higher Education: Investigating benefits and obstacles. (n.d.). https://journal.inass.ac.id/index.php/pjeis/article/view/42/15",
        "url": "https://journal.inass.ac.id/index.php/pjeis/article/view/42/15"
      },
      {
        "n": 43,
        "citation": "DO 8 s. 2015  DepEd Order No. 8, s. 2015, Policy Guidelines on Classroom Assessment for the K to 12 Basic Education Program",
        "url": "https://www.deped.gov.ph/2015/04/01/do-8-s-2015-policy-guidelines-on-classroom-assessment-for-the-k-to-12-basic-education-program/"
      },
      {
        "n": 44,
        "citation": "View of DEVELOPMENT AND EVALUATION OF REMOTE OFFLINE LEARNING MANAGEMENT SYSTEM WITH NETWORK FILE SYSTEM USING INTRANET NETWORKS. (n.d.). https://journals.ubmg.ac.id/index.php/JGGS/en/article/view/2287/950",
        "url": "https://journals.ubmg.ac.id/index.php/JGGS/en/article/view/2287/950"
      },
      {
        "n": 45,
        "citation": "What is the environmental impact of online teaching and learning?",
        "url": "https://teaching.westernsydney.edu.au/engage/theory/what-is-the-environmental-impact-of-online-teaching-and-learning/index.html"
      },
      {
        "n": 46,
        "citation": "DO 32, s. 2015 – Adopting the Indigenous Peoples Education Curriculum Framework",
        "url": "https://deped.gov.ph/2015/07/29/do-32-s-2015-adopting-the-indigenous-peoples-education-curriculum-framework/"
      },
      {
        "n": 47,
        "citation": "Republic Act No. 10533 (Enhanced Basic Education Act of 2013)",
        "url": "https://www.lawphil.net/statutes/repacts/ra2013/ra_10533_2013.html"
      },
      {
        "n": 48,
        "citation": "DO 76, s. 2011 – National Adoption and Implementation of the Learning Resources Management and Development System (LRMDS)",
        "url": "https://www.deped.gov.ph/2011/10/04/do-76-s-2011-national-adoption-and-implementation-of-the-learning-resources-management-and-development-system-lrmds/"
      },
      {
        "n": 49,
        "citation": "Guidelines on Lesson Planning and Learning Design",
        "url": "https://www.deped.gov.ph/wp-content/uploads/DO_s2026_016r.pdf"
      },
      {
        "n": 50,
        "citation": "Makie, G. C., Datario, M. R. V., & Vidal, J. N. C. (2025). The influence of online learning on the academic and social behaviors of college students. Journal of Interdisciplinary Perspectives, 3(5), 274–281. https://doi.org/10.69569/jip.2025.163",
        "url": "https://jippublication.com/index.php/jip/article/view/272/212"
      },
      {
        "n": 51,
        "citation": "Republic Act No. 10533 (2013). Enhanced Basic Education Act of 2013, Philippines.",
        "url": "https://www.lawphil.net/statutes/repacts/ra2013/ra_10533_2013.html"
      },
      {
        "n": 52,
        "citation": "Assessment of open educational resources (OER) developed in interactive learning environments",
        "url": "https://link.springer.com/article/10.1007/S10639-019-10081-7"
      },
      {
        "n": 53,
        "citation": "Inclusive Education Act of 2022",
        "url": "https://lawphil.net/statutes/repacts/ra2022/ra_11650_2022.html"
      },
      {
        "n": 54,
        "citation": "Washington Tech. The Science of Learning: Exploring the 4 Most Common Learning Styles.",
        "url": "https://www.washingtontech.edu/the-science-of-learning-exploring-the-4-most-common-learning-styles/"
      },
      {
        "n": 55,
        "citation": "Language Policy Shift in Action: Pedagogical Adaptations of Kindergarten Teachers",
        "url": "https://www.researchgate.net/publication/418155581_Language_Policy_Shift_in_Action_Pedagogical_Adaptations_of_Kindergarten_Teachers#:~:text=language%20used%20in%20instruction.%203.70.%20Always.%20*,learners'%20first%20language%20when.%20necessary.%203.64.%20Always."
      },
      {
        "n": 56,
        "citation": "REPUBLIC ACT NO. 12027",
        "url": "https://lawphil.net/statutes/repacts/ra2024/ra_12027_2024.html"
      },
      {
        "n": 57,
        "citation": "Mother tongue-based education in a diverse society and the acquisition of foundational skills: Evidence from the Philippines",
        "url": "https://www.sciencedirect.com/science/article/pii/S0927537124001374?__cf_chl_tk=Cj5p20VbGtzQnJLgpgMPIZ7w-W8Rh--okn9HNiSxYtdEnR0NPb2WWzcVwDOABBtarcqw-OJEBxsHqcLhuVc8EDnUbTU-16-vULu-HsiScFTKieFYFf0hyxmEFFAbyoN1l57WjdloCxpw2AfXOh8rmHyz"
      },
      {
        "n": 58,
        "citation": "Tabbu, M. T. (2025). Assessment of an online guidance delivery system at the University of Makati: Basis for its enhancements. Universitas: The Official Research Journal of the University of Makati, 13(1).",
        "url": "https://journals.umak.edu.ph/universitas/article/view/280/213"
      },
      {
        "n": 59,
        "citation": "Impact of Digital Learning Tools on Student’s Engagement and Achievement in Middle School Science Classes",
        "url": "https://ijtes.net/index.php/ijtes/article/view/1773"
      },
      {
        "n": 60,
        "citation": "Graff, M. (2006). The importance of online community in student academic performance. The Electronic Journal of e-Learning, 4(2), 127–132. https://files.eric.ed.gov/fulltext/EJ1099320.pdf",
        "url": "https://files.eric.ed.gov/fulltext/EJ1099320.pdf"
      },
      {
        "n": 61,
        "citation": "Sora Schools. (n.d.). How digital learning changes student engagement. https://soraschools.com/blog/revolutionizing-how-students-engage-with-the-curriculum-through-digital-learning",
        "url": "https://soraschools.com/blog/revolutionizing-how-students-engage-with-the-curriculum-through-digital-learning"
      },
      {
        "n": 62,
        "citation": "Towner, E., Tomova, L., Ladensack, D., Chu, K., & Callaghan, B. (2022). Virtual social interaction and loneliness among emerging adults amid the COVID-19 pandemic. Current Research in Ecological and Social Psychology, 3, Article 100058. https://doi.org/10.1016/j.cresp.2022.100058",
        "url": "https://www.sciencedirect.com/science/article/pii/S2666622722000259"
      },
      {
        "n": 63,
        "citation": "Koç, S., & Koç, A. (2021). The effect failing to perform extracurricular activities has had on school culture and values education during the COVID-19 pandemic. Frontiers in Psychology, 12, Article 778678. https://doi.org/10.3389/fpsyg.2021.778678",
        "url": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.778678/full"
      },
      {
        "n": 64,
        "citation": "Rosal, A. S., Casagan, C. S. G., Bernasor, D. B., Tuloy, S. D., Dalisay, K. S., Bustamante, M. C., Villamil, M. V. D., & Pondang, K. A. (2025). The impact of financial support on student expenses among senior high school students. International Journal of Research and Innovation in Applied Science, 10(2), 131–153. https://doi.org/10.51584/IJRIAS.2025.10020011",
        "url": "http://rsisinternational.org/journals/ijrias/articles/the-impact-of-financial-support-on-student-expenses-among-senior-high-school-students/"
      },
      {
        "n": 65,
        "citation": "Dinglasan, J., Canosa, F., & Orpilla, N. (2024). Implementation of Joint Delivery Voucher Program through blended reinforcement activity for competency enhancement (Project BRACE). Journal of Economics and Management Scienties, 6(2), 39–44. https://doi.org/10.37034/jems.v6i2.43",
        "url": "https://pdfs.semanticscholar.org/a3a7/02fec060695e36404cf02d5eb58bd6c0c9dd.pdf"
      }
    ],
    "video_id": "",
    "video_note": "Add the 11-character YouTube video ID to settings.video_id in data.js to embed the group video here.",
    "additional_references": [
      "https://www.qualitymatters.org/sites/default/files/PDFs/StandardsfromtheQMHigherEducationRubric.pdf",
      "https://www.qualitymatters.org/sites/default/files/PDFs/StandardsfromtheK-12RubricFifthEdition.pdf",
      "https://ncda.gov.ph/disability-laws/republic-acts/republic-act-7277/",
      "https://lrmds.deped.gov.ph/guidelines",
      "https://lrmds.deped.gov.ph/docs/LRMDSGuidelines.pdf",
      "https://lrmds.deped.gov.ph/docs/LRMDSFramework.pdf"
    ]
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
      "title": "Learner Progress",
      "note": "How learners' progress is reported to teachers, learners and parents."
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
          "effects": {
            "fairness": -15,
            "sustainability": 5,
            "security": -10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Families that are experiencing financial hardships tend to buy devices below the recommended and minimum technical specifications [34]. In ethical lens framework, this affects the justice and fairness of learners because the burden and benefit was not distributed equally. [26]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "The learners may use their readily available devices without buying another."
            },
            {
              "indicator": "security",
              "points": -10,
              "text": "Security can be affected. Because personal devices do not have the same security level as the one provided by the institution or in this case the Department of Education. [35]"
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Most of the learners gained positive experience with using BYOD on their school. [36] However the user support system and guidelines must be robust to address the issues of using different devices. [35]"
            }
          ],
          "tradeoff": "No public device cost, but access depends on household income.",
          "gains": "DepEd and taxpayers (no device purchase); households that already own devices",
          "loses": "Island, GIDA and low-income learners without a device",
          "is_default": true,
          "id": "devices.byod"
        },
        {
          "key": "provided",
          "label": "DepEd issues devices to learners",
          "description": "Each eligible learner receives a device to keep.",
          "effects": {
            "fairness": 15,
            "sustainability": -10,
            "security": 10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "If the devices were provided by the government, all students will receive learning devices with the same specifications tailored to run LMS. A study also recommended that the government must supply ICT devices [37]."
            },
            {
              "indicator": "sustainability",
              "points": -10,
              "text": "Requires procurement large amount of gadgets/device to accommodate all learners."
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "The device are provided, the provider can install or pre-configure the device to be more secure in attacks."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Based on the study conducted it says that the accessibility to ICT tools and electricity significantly influence the preference of students to eLearning. It is their recommendation that the government will supply affordable ICT devices [37]. Technical support are much easier since the specification and model of the device are the same."
            }
          ],
          "tradeoff": "Removes the biggest hardware barrier, but costs the most and adds e-waste.",
          "gains": "Island, GIDA and low-income learners",
          "loses": "DepEd budget; the environment (device e-waste)",
          "is_default": false,
          "id": "devices.provided"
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
          "effects": {
            "fairness": -15,
            "sustainability": 10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Online only learning makes it hard for students in isolated area to access the LMS and submit materials due to the availability of internet connection. [41] Based on the Eight Dimensions of Responsible Development, the design must be inclusive and the relevant users or the learners who do not have access to stable internet connection may have a hard time connecting. [30]"
            },
            {
              "indicator": "sustainability",
              "points": 10,
              "text": "Online learning may reduce the carbon footprint than traditional setting. However, electricity consumption on household is a tradeoff of this. [45]"
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Online Learning Management system provide learners supports as it supports easy communication and collaboration of the learners and teachers [42]"
            }
          ],
          "tradeoff": "Real-time and up to date, but excludes learners without signal or data budgets.",
          "gains": "Well-connected urban learners; DepEd (simplest to build)",
          "loses": "Learners in island and mountain schools with weak signal",
          "is_default": true,
          "id": "connectivity.online"
        },
        {
          "key": "cached",
          "label": "Offline with periodic sync",
          "description": "Content is pre-loaded and syncs when a connection is available.",
          "effects": {
            "fairness": 15,
            "sustainability": 15,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "Learners who do not have internet connection or stable internet connection can access the LMS learning materials and they can submit their own materials too. [41]."
            },
            {
              "indicator": "sustainability",
              "points": 15,
              "text": "Requires less bandwidth because the contents are pre-loaded and the learner may sync whenerver the learner has the capability to do it. Supports the sustainability as it requires less energy and computation. [29]"
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Learners may access the learning materials without relying too much on internet connection specially on the remote areas. It can support the effectivity of the LMS. [44]."
            }
          ],
          "tradeoff": "Works in remote schools, but content freshness and live interaction suffer.",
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
          "effects": {
            "fairness": -15,
            "accountability": -10,
            "sustainability": 5,
            "efficiency": -5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Excludes blind, deaf, and motor-impaired learners from public education, contrary to the Magna Carta for Disabled Persons (RA 7277) [R31], which give learners with disabilities a right to inclusive education without discrimination, Topics 5: Fairness and Non-Discrimination [R29], a visual-only interface is an unnecessary barrier, Topics 6: User-Centered, Inclusive, and Ethical Design [R30], Topic 6: Accessibility as a requirement, not an add-on, and DICT prescribed technical standard for accessible web content [R32]. This has the largest direct exclusion or harm to a protected group, or the biggest lever on the indicator."
            },
            {
              "indicator": "accountability",
              "points": -10,
              "text": "Non-compliance and fails the duty of non-discrimination (ACM Code of Ethics, 2018, section 1.4, which requires avoiding harm, being fair, respecting privacy and building secure systems [R33]). Topic 1, Ethics, morals and law [R25]: RA 7277 set a legal standard, but ethics asks for more; Topic 2, ACM Code: the platform must not exclude learners with disabilities [R26]."
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "Basic features requires lower media storage and bandwidth"
            },
            {
              "indicator": "efficiency",
              "points": -5,
              "text": "Learners with undiagnosed sensory or learning difficulties meet comprehension barriers. Topic 6, Inclusive design: captions and clear structure help all learners [R30]"
            }
          ],
          "tradeoff": "Cheapest and fastest to build, but excludes learners with disabilities.",
          "gains": "DepEd and developers (lowest build effort)",
          "loses": "Learners with visual, hearing, motor or cognitive disabilities",
          "is_default": true,
          "id": "accessibility.visual"
        },
        {
          "key": "partial",
          "label": "Core accessibility, phased path to full compliance",
          "description": "Core features only (captions, alt text, keyboard navigation) with a phased path to full compliance.",
          "effects": {
            "fairness": 5,
            "accountability": 5,
            "sustainability": -5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 5,
              "text": "Core barriers are removed, however, gaps remain until fully compliant. Topics 5: Fairness and Non-Discrimination [R29], a visual-only interface is an unnecessary barrier, Topics 6: User-Centered, Inclusive, and Ethical Design [R30], Topic 6: Accessibility as a requirement, not an add-on, and DICT prescribed technical standard for accessible web content [R32]."
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Shows good-faith progress but is not fully compliant. Topic 1, Ethics, morals and law [R25], RA 7277 set legal standard, but ethics asks for more; Topic 2, ACM Code: the platform must not exclude learners with disabilities [R26], and DICT prescribed technical standard for accessible web content [R32]."
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Slightly heavier media storage and bandwidthrequirement. Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Captions and structure help many learners. Topic 6, Inclusive design: captions and clear structure help all learners [R30]"
            }
          ],
          "tradeoff": "Faster and cheaper, but some learners wait for full access.",
          "gains": "Learners who need captions, alt text or keyboard use first",
          "loses": "Learners who need features not yet built",
          "is_default": false,
          "id": "accessibility.partial"
        },
        {
          "key": "wcag",
          "label": "WCAG compliant",
          "description": "The platform meets the Web Content Accessibility Guidelines (WCAG).",
          "effects": {
            "fairness": 15,
            "accountability": 10,
            "sustainability": -5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "Ensures universal educational access across diverse physical and cognitive needs Topics 5: Fairness and Non-Discrimination [R29], a visual-only interface is an unnecessary barrier, Topics 6: User-Centered, Inclusive, and Ethical Design [R30],"
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "Supports compliance and audit with clear standard Topic 1, Ethics, morals and law [R25], RA 7277 set legal standard, but ethics asks for more; Topic 2, ACM Code: the platform must not exclude learners with disabilities [R26], and DICT prescribed technical standard for accessible web content [R32]."
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Slightly heavier media storage and bandwidth requirement. Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Captions, transcripts, and clear layout help all learners"
            }
          ],
          "tradeoff": "Includes every learner, but adds storage, bandwidth and development effort.",
          "gains": "Learners with disabilities; all learners who benefit from captions and structure",
          "loses": "DepEd and developers (higher cost and effort)",
          "is_default": false,
          "id": "accessibility.wcag"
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
          "effects": {
            "fairness": 5,
            "accountability": 5,
            "sustainability": 5,
            "privacy": 10,
            "security": 10,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 5,
              "text": "Learners that needs specialized assistive software may not benefit from the required standard tools.This does not answer one of the question of Justice and Fairness, \"Does everyone have a fair opportunity to benefit?\" [26]"
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Tools are provided and surely the license was bought in bulk making the learners use it without raising ethical concerns."
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "Standard platforms are onboard, and may reduce the risk of overuse and redundancy."
            },
            {
              "indicator": "privacy",
              "points": 10,
              "text": "Management will handle the tools that can can be used, proportionality is required because it ensures that the data collected and processed are not excessive for the legitimate purpose. [27] Incapable of doing so may lead to failure to comply with Data Privacy Act of 2012. [18]"
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Data are stored inside the management of the LMS. Reduces the risk of secondary use or storage of data. Data of the students will be protected by Data Privacy Act of 2012. [18]"
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Learners will have access to the required tools to access the LMS."
            }
          ],
          "tradeoff": "Covers the basics, but learners lack helpful extras.",
          "gains": "Learners who cannot buy tools; teachers with a common toolset",
          "loses": "Learners who would benefit from extra tools; DepEd (licence cost)",
          "is_default": true,
          "id": "tools.required"
        },
        {
          "key": "extended",
          "label": "Required and supplemental tools provided",
          "description": "Learners also get helpful supplemental technology.",
          "effects": {
            "fairness": 15,
            "accountability": -5,
            "sustainability": -10,
            "privacy": -15,
            "security": -10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "Providing supplemental technology is helpful. Introducing to other options they may provides opportunity for all the learners regardless of their condition. [26]"
            },
            {
              "indicator": "accountability",
              "points": -5,
              "text": "Requires strict review of the licensing of the software, as it may raise ethical issue regarding Intellectual Property. Even if for educational purposes, it does not automatically a fair use. [27] It is a duty to be honest on what are the limitations and risk of using tools like this, especially for the computing professionals as they have professional responsibility to the users. [26]"
            },
            {
              "indicator": "sustainability",
              "points": -10,
              "text": "Increases consumption as learners will use tools aside from the required tools to use the LMS."
            },
            {
              "indicator": "privacy",
              "points": -15,
              "text": "Data of the students can be exposed to third-party apps that may use or store the data without informing the learners, this can raise ethical issues such as profiling. [27]"
            },
            {
              "indicator": "security",
              "points": -10,
              "text": "Exposes the learners to third-party tools that may lead to security issues because its content and output are not handled or monitored by the LMS management. This can also lead to higher risks of attacks that the user may or may not be aware of. Consequentialism can be used to assess to weigh the benefits and harms of using the supplemental technology. [26]"
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Supplemental technology have variety that will be helpful for the learners to learn and finished their task easily. Findings indicates that access to digital technology enhanced engagement and increases motivation and interest of the students. [59]"
            }
          ],
          "tradeoff": "Strongest support, but the highest licensing cost and more vendors holding learner data.",
          "gains": "Learners and teachers using richer tools",
          "loses": "DepEd budget; learner privacy (more vendors hold data)",
          "is_default": false,
          "id": "tools.extended"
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
          "effects": {
            "fairness": -15,
            "accountability": 15,
            "sustainability": 15,
            "privacy": 15,
            "security": 10,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Introduces unnecessary barriers for the relevant learners, specially for learners that does not speak or understand Filipino or English properly. [30] Learners that does are not fluent inFilipino or English are disproportionately disadvantaged than the learners who does, as they may need additional help and tools for them to understand it properly. [26]"
            },
            {
              "indicator": "accountability",
              "points": 15,
              "text": "Fully aligns with RA 12027 as it maintains the use of Filipino or English as the language of instructions and requires DepEd's approval if the class can be exempted depending if it is monolingual."
            },
            {
              "indicator": "sustainability",
              "points": 15,
              "text": "Requires lesser storage because the instructions/content are either Filipino or English only."
            },
            {
              "indicator": "privacy",
              "points": 15,
              "text": "Does not require location data because the instruction and content are uniform."
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Does not requires learners to disclose their address to access the instructional and contents."
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Trains learners to speak and understand Filipino/English but learners who are not fluent with these languages may have a hard time to foillow instructions and understand the content properly."
            }
          ],
          "tradeoff": "Cheapest to produce and aligned with the default rule, but weaker comprehension for learners who speak other home languages.",
          "gains": "Learners who speak Filipino or English at home; DepEd (one set of content)",
          "loses": "Learners whose home language differs",
          "is_default": true,
          "id": "language.single"
        },
        {
          "key": "regional",
          "label": "Localised content in regional languages",
          "description": "Lessons are produced in regional languages.",
          "effects": {
            "fairness": 10,
            "accountability": -5,
            "sustainability": -10,
            "privacy": -5,
            "security": -10,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 10,
              "text": "Learners that are more familiar with their region's language will have a better understanding of the instruction/content. However, small percentage of learners that may not be fluent enough to understand the instruction and content properly. A classroom may have learners that are not fluent in one specific regional language."
            },
            {
              "indicator": "accountability",
              "points": -5,
              "text": "May violate Republic Act 12027 [56] that restricts using of Mother Tongue in stating instruction only to verified monolingual classes that passes the requirements of DepEd such as complete materials and trained teachers."
            },
            {
              "indicator": "sustainability",
              "points": -10,
              "text": "Requires development of various modules for different regional languages, increases storage overhead."
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "Their location data will be stored and used to apply their region's language on the instructional and content."
            },
            {
              "indicator": "security",
              "points": -10,
              "text": "Requires learners to disclose their address to place them properly in their region and apply the language on their LMS."
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "A study found that there is statistically significant and negative effect of using mother tongue as a language of instruction on the foundational reading skills and foundational mathematics skills. [57]"
            }
          ],
          "tradeoff": "Best comprehension, but costly to produce and may depart from the Filipino/English default.",
          "gains": "Learners in regional-language communities; parents who can follow lessons",
          "loses": "DepEd content producers (cost and effort)",
          "is_default": false,
          "id": "language.regional"
        },
        {
          "key": "auxiliary",
          "label": "Filipino/English with regional-language support",
          "description": "Filipino or English is the main medium, with glossaries, audio and bilingual notes in regional languages.",
          "effects": {
            "fairness": 15,
            "accountability": 15,
            "sustainability": 5,
            "privacy": 15,
            "security": 10,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "Learners will be familiarized with Filipino or English, yet translanguaging is also optional. This supports the study whereas the teachers in traditional setting translates the Filipino or English words to their dialect for the students to better understand the instruction or lesson. [55] Benefits and burdens are distributed properly. [26]"
            },
            {
              "indicator": "accountability",
              "points": 15,
              "text": "Fully aligns with RA 12027 as it maintains the use of Filipino or English for instructions yet the regional language are still available depending on learner's needs. [56]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "The instructions/contents are still using Filipino or English which reduces the storage overhead. Lightweight storage can be dedicated for the regional-language auxiliary as it is mostly static files."
            },
            {
              "indicator": "privacy",
              "points": 15,
              "text": "Identification and profiling [27] of the learners would not be possible because the Filipino or English is still the main language for instruction and content but the regional-language auxiliary support is also available for other learners."
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Does not requires learners to disclose their address to access the instructional and contents."
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Trains learners to speak and undestand Filipino/English and add additional regional-language auxiliary support for the students that will need translanguaging to better understand the instruction and content."
            }
          ],
          "tradeoff": "Balances comprehension and national cohesion, but support quality varies.",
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
          "effects": {
            "fairness": -5,
            "accountability": 15,
            "sustainability": 10,
            "privacy": 15,
            "security": 15,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "The DepEd will provide the standard learning materials based on the curriculum whereas the curriculum is mandated to be contextualized and global; local information and indigenous knowledge may not be part of its standardised scope but still culture-sensitive. The department encourages teachers to develop and add local community information and indigenous knowledge to the learning materials but the core reference is the standardised DepEd materials. [46, 47]."
            },
            {
              "indicator": "accountability",
              "points": 15,
              "text": "Ownership of the materials are under DepEd, teachers and students can access as it is legally-owned by the department. Quality control and uniformity will be observed thoroughly. [48]"
            },
            {
              "indicator": "sustainability",
              "points": 10,
              "text": "Digital files are stored in the department's server which are distributed on local schools. Digitized files of K to 12 teaching and learning materials were distributed using Learning Resources Management and Development System (LRMDS) repository making it sustainable and easily accessible."
            },
            {
              "indicator": "privacy",
              "points": 15,
              "text": "Learning materials are inside the DepEd, its contents are globalized and contextualized. Files and materials used are strictly protected under licensing exluding the too much exposure of the learners' data."
            },
            {
              "indicator": "security",
              "points": 15,
              "text": "DepEd pre-screened the contents of the learning materials making sure that the approariate age and grade will received the proper context of the learning materials."
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "The curriculum of learning materials are aligned base on the nationwide curriculum designed by the DepEd. Local community and indigenous people information are added on the basic curriculum. [46, 47] May fail to address local information gaps or remedial needs."
            }
          ],
          "tradeoff": "Consistent quality, but little local relevance.",
          "gains": "Teachers (ready-made materials); DepEd quality control",
          "loses": "Learners who need locally relevant content",
          "is_default": true,
          "id": "materials.standard"
        },
        {
          "key": "local",
          "label": "DepEd core plus teacher-created local materials",
          "description": "Teachers add localised materials on the LMS.",
          "effects": {
            "fairness": 10,
            "accountability": 10,
            "sustainability": -5,
            "privacy": -5,
            "security": -5,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 10,
              "text": "Localized contents would be available for learners to learn. [47] But teachers may experience overwork and stress in adding time for creating localised learning materials. Could affect the teaching quality to the students if it will take too much of their time."
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "Protects the learners rights by letting the teachers use the standardized version of the learning materials to add information about their local community and indigenous knowledge. [47] However, the teachers may add copyrighted online materials and files that could raise ethical concern on intellectual property and fair use. [27]"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Teachers will use different resources such as electricity and printing materials for their lesson plans. The storage of their devices will increase since the files they will create will be stored locally. This increase the energy consumption of the teachers."
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "Possible use of local photos and information that can lead to the identification of the learner without giving them formal and meaningful consent. [27] Too much reliance on Artificial Intelligence can lead to overreliance which is dangerous as it may hallucinate and state things that looks factual even though it is fabricated. [29]"
            },
            {
              "indicator": "security",
              "points": -5,
              "text": "Unvetted links and inappropriate media that could be inserted by the teachers that could lead to endagerment of the learners."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Teacher-created localised context paves way for the students to learn more on their local and indigenous information. [50]"
            }
          ],
          "tradeoff": "More relevant, but adds teacher workload and uneven quality.",
          "gains": "Learners who relate to local examples",
          "loses": "Teachers (extra preparation work)",
          "is_default": false,
          "id": "materials.local"
        },
        {
          "key": "oer",
          "label": "DepEd core plus third-party or open resources",
          "description": "Core materials are supplemented with open educational resources.",
          "effects": {
            "fairness": -5,
            "accountability": -10,
            "sustainability": -15,
            "privacy": -15,
            "security": -10,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Most OERs are English-heavy content and may introduce language barriers. Additionally, it can also affect learners that has no access with no stable internet connection. Distribution of opportunities and burden is unequal. [26]"
            },
            {
              "indicator": "accountability",
              "points": -10,
              "text": "Reliance on third-party OERs may introduce privacy and security issues. A third-party have their terms and conditions that could have internal monitoring which can raise ethical concerns. Regardless if it is legally permissible does not mean it is ethically correct. [24] This could affect the Confidentiality through monitoring, Integrity on the malicious links that can be shared to learners and Availability whereas the learning materials accessibility relies on the third-party servers which could be unavailable. [28]"
            },
            {
              "indicator": "sustainability",
              "points": -15,
              "text": "Usage of third-party OERs introduces large energy consumptions such as connecting to cloud, high-network bandwidth and external AI tools that could be built-in with the OER."
            },
            {
              "indicator": "privacy",
              "points": -15,
              "text": "Creation of accounts in the OER requires the learner's personal information and their data are being stored and processed by the third-party OER and the department has no management on that. Excessive monitoring and combination of collected nformation about the learners can lead to profiling which is an ethical issue. [8, 27]"
            },
            {
              "indicator": "security",
              "points": -10,
              "text": "Using of third-party OER may risk the learner as it is not being monitored and controlled by the DepEd."
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Interactive simulations, and wide variety of knowledge and teaching styles that could be effective to the learners."
            }
          ],
          "tradeoff": "Wide choice at low cost, but weaker quality control and copyright exposure.",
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
          "effects": {
            "fairness": -10,
            "sustainability": -15,
            "privacy": -10,
            "security": 10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -10,
              "text": "In terms of Justice and Fairness, not all learners have an access to stable internet connection and a gadget/device that can accomodate the synchronous session. Isolated areas and community will greatly affected and may missed important lessons. [26]"
            },
            {
              "indicator": "sustainability",
              "points": -15,
              "text": "Synchronous sessions requires high bandwidth due to almost real-time session. High battery and energy consumption and may cause batteries of devices to faster degrading."
            },
            {
              "indicator": "privacy",
              "points": -10,
              "text": "Other participants can take screenshots and screen record the session without informing the other participants."
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "The teacher actively monitors the session and the interaction of students."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Teachers and learners interact with each other easily. Concerns and questions can be catered instantly. Almost the same with traditional teaching but distance learning."
            }
          ],
          "tradeoff": "Responsive and motivating, but needs bandwidth and shared devices at fixed times.",
          "gains": "Learners who need quick feedback; learners with good connections",
          "loses": "Learners with weak signal or shared devices; teachers (fixed hours)",
          "is_default": true,
          "id": "interaction.sync"
        },
        {
          "key": "async",
          "label": "Discussion forums (asynchronous)",
          "description": "Learners post questions and teachers reply during posted hours.",
          "effects": {
            "fairness": 10,
            "sustainability": 10,
            "privacy": 5,
            "security": 10,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 10,
              "text": "Learners can interact with the LMS on their free time. They do not have to be online with the other students at the same time to attend the lesson. Students that has no access to stable internet connection can catch up with their own pace when the connection is available. Flexible time for students. However, young learners may have a hard time to follow independently."
            },
            {
              "indicator": "sustainability",
              "points": 10,
              "text": "Lesser energy consumption because the learners and teachers do not have to be online at the same time. Cloud do not need to cater simultaneous active accounts which gives it lesser constraints to the bandwidth and server power. The user interface of texts and selected media files is more sustainable than real-time video call."
            },
            {
              "indicator": "privacy",
              "points": 5,
              "text": "Learners can participate with the lesson without showing their faces and home interior. However, learners' posts on the discussion forum can still be viewed by the other participants of the class."
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Discussions are within the participants that are registered in the class."
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Asynchronous lessons is hard for some students because it is self-paced and there are no immediate answer for their questions regarding the lessons. Some lessons is easier to understand when it is taught verbally."
            }
          ],
          "tradeoff": "Works with weak connections and shared devices, but replies are slower.",
          "gains": "Learners with shared devices or weak signal; teachers with flexible hours",
          "loses": "Learners who need immediate answers",
          "is_default": false,
          "id": "interaction.async"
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
          "effects": {
            "fairness": -15,
            "accountability": -15,
            "sustainability": 10,
            "privacy": 10,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "A software must be inclusive and must avoid unnecessary barriers. [30] They may experience a hard time taking the exam and it will be unfair for them to not get a higher score just because the platform does not support their learning needs."
            },
            {
              "indicator": "accountability",
              "points": -15,
              "text": "Violates Magna Carta for Disabled Persons [31] whereas it mandates that the accomodations must be inclusive for learners with disabilities."
            },
            {
              "indicator": "sustainability",
              "points": 10,
              "text": "Storage and bandwidth requirements are minimal because the activities and exams because is standardized and uniform for every students."
            },
            {
              "indicator": "privacy",
              "points": 10,
              "text": "The learners with disabilities cannot be identified easily because they are taking the same exams and paticipates with the same activities just like thier others classmate."
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "Learners may have a hard time to take exams and apply their knowledge regarding the subject. They will have a hard time participating on their class activities because it is not designed to include them properly. This can lead to lower scores and bad learning experience."
            }
          ],
          "tradeoff": "Equal treatment on paper, but disadvantages learners with disabilities or poor connectivity.",
          "gains": "Teachers and DepEd (simplest to run)",
          "loses": "Learners with disabilities or poor connectivity",
          "is_default": true,
          "id": "assessment.uniform"
        },
        {
          "key": "accommodations",
          "label": "Standard core with accommodations on request",
          "description": "Extra time, alternative formats and assistive tools are available when asked.",
          "effects": {
            "fairness": 5,
            "accountability": 10,
            "sustainability": 5,
            "privacy": -10,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 5,
              "text": "Provides extra support for learners with disabilities but the learners must request first before receiving the support. Declaration of disability is needed. Some learners may choose to use the standardised format of the exam because they may not be confident enough to raise their concern or declare their disability. This introduces unnecessary barriers to the relevant users. [30]"
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "Complies with the mandatory accomodation of learners with disabilities as it provides services and inclusion for them. [53] Though the burden to declare and request for the proper accomodation introduces hassle and may not be raised accordingly. Even if it is legally appropriate, ethical concerns must also be considered. [28]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "The deployment of accomodations are targeted which means not every account has the capability to access the accomodation. It is only applicable for learners that declared their disabilities and needed support. However, this requires additional storage for storing different formats of the submitted materials and bandwidth for feature-adding."
            },
            {
              "indicator": "privacy",
              "points": -10,
              "text": "Learners that will receive accomodations requires declaring their disability, sensitive records such as medical records will be required to be stored in the LMS or the management's database. Security by design must be implemented throughout the development of the LMS to ensure that it is safe for the data of the learners. [28]"
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Removes unnecessary barriers from the learners with disabilities. This effectively supports their needs and aligned accomodation for their disabiltiies."
            }
          ],
          "tradeoff": "Fair for those who ask, but relies on learners and parents to request help.",
          "gains": "Learners with disabilities who ask for help",
          "loses": "Teachers (extra handling); learners who do not ask",
          "is_default": false,
          "id": "assessment.accommodations"
        },
        {
          "key": "differentiated",
          "label": "Differentiated activities and flexible assessment",
          "description": "Tiered tasks and project, oral or portfolio assessment are designed in from the start.",
          "effects": {
            "fairness": 15,
            "accountability": 15,
            "sustainability": -15,
            "privacy": 15,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "All learners will receive accomodations regardless if they have disabilities or special needs making it user-centered and inclusive. [30] It supports the learners with disabilities inclusion to receive general education and at the same time, the LMS is catering their accomodation. This also gives opportunities for learners that has different learning styles (Visual, Auditory, Reading/Writing and Kinesthetic) [53] as the LMS caters different submission modes depending on the learner's choice."
            },
            {
              "indicator": "accountability",
              "points": 15,
              "text": "Complies with Inclusive Education Act of 2022 [53] that provides inclusion and support for the learners with disabilities to receive general education."
            },
            {
              "indicator": "sustainability",
              "points": -15,
              "text": "Availability of the activities for all the learners requires additional bandwidth and consumes larger storage."
            },
            {
              "indicator": "privacy",
              "points": 15,
              "text": "Sensitive records such as medical records is not needed to receive the appropriate support and accomodation of the learners with disabilities."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Accomodates all learners with their needs and the assessment modes they are most comfortable with. The activities are flexible for them and it maximizes the capability of the learners in doing activities."
            }
          ],
          "tradeoff": "Most equitable, but adds teacher workload and makes grades harder to compare.",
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
          "effects": {
            "fairness": 20,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 20,
              "text": "Teachers retain authority and accountability for assessing learners, verifying academic integrity, reviewing grades, and calculating honors based on established standards."
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Students are supported with the necessary feedback and grades can be monitored by teachers. Honors are given with appropriate controls and measurement."
            }
          ],
          "tradeoff": "Transparent and low in surveillance, but cheating in distance tasks is harder to detect.",
          "gains": "Learners and parents (appeal rights); school heads",
          "loses": "Teachers who must detect cheating by hand",
          "is_default": true,
          "id": "grading.standard"
        },
        {
          "key": "automated",
          "label": "Fully automated grading",
          "description": "Fully automated grading",
          "effects": {
            "accountability": -10,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": -10,
              "text": "Automated grading reduces direct teacher involvement and oversight in assessment, grade verification, and the determination of academic honors."
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "Not all assessments can be graded automatically, making it difficult to accurately evaluate learner performance and determine who is deserving of honors."
            }
          ],
          "is_default": false,
          "id": "grading.automated"
        },
        {
          "key": "ai",
          "label": "AI-assisted grading with teacher validation",
          "description": "AI-assisted grading with teacher validation",
          "effects": {
            "sustainability": -5,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "AI-assisted grading requires additional computing resources and devices"
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "AI can provide timely feedback, identify learning gaps, and assist teachers in evaluating student performance. Teacher validation ensures that grades and feedback remain accurate and appropriate."
            }
          ],
          "is_default": false,
          "id": "grading.ai"
        }
      ],
      "id": "grading"
    },
    {
      "key": "training",
      "name": "Learners and teachers training",
      "description": "How are learners and teachers taught to use the platform and related technologies?",
      "group": "capacity",
      "options": [
        {
          "key": "none",
          "label": "No dedicated training or tutorials",
          "description": "No dedicated training or tutorials",
          "effects": {
            "fairness": -10,
            "accountability": 5,
            "sustainability": 5,
            "privacy": -5,
            "security": -5,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -10,
              "text": "Requires more bandwidth and storage of the m"
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "No additional resources needed, which leads to lower public cost"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "No additional resources needed. Topic 5, Sustainability principle: bandwidth, printing and travel [R29]"
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "Untrained staff mishandle learner data. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [R18]. Topics 3 and 5, Privacy: staff must know what data may be shared with tools [R27, R29]."
            },
            {
              "indicator": "security",
              "points": -5,
              "text": "Users do not know how to spot or report unsafe contact, phishing or data misuse. Topic 4, The human element: trained users reduce error and report problems [R28]"
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "Learners with low digital literacy may struggle first, and the burden shifts to the learners. Topic 2, Virtue and character: this rule changes how much learners gain from the platform and who is left out [R26]. Topic 5, Awareness and literacy: convenience without competence creates ethical risk [R29]"
            }
          ],
          "is_default": true,
          "id": "training.none"
        },
        {
          "key": "videos",
          "label": "Video tutorials or links only",
          "description": "Video tutorials or links only",
          "effects": {
            "fairness": -5,
            "sustainability": -5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Video-only help assumes bandwidth that many Geographically Isolated and Disadvantaged Areas (GIDA) learners lack. UNICEF & ITU, 2020, which found about two thirds of school-age children had no home internet, worst for poor and rural households [R11]. Topic 2, Justice lens: this rule changes who can actually use the platform, so fairness of access across learners [R26]. Topic 6, Inclusive design: digital literacy, bandwidth [R30]"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Video files use storage and bandwidth. Topic 5, Sustainability principle: bandwidth, printing and travel [R29]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Self-paced help is available to those who can use it. Topic 2, Virtue and character: this rule changes how much learners gain from the platform and who is left out [R26]. Topic 5, Awareness and literacy: convenience without competence creates ethical risk [R29]"
            }
          ],
          "is_default": false,
          "id": "training.videos"
        },
        {
          "key": "live",
          "label": "Live or in-person orientation plus video tutorials with offline copies",
          "description": "Live or in-person orientation plus video tutorials with offline copies",
          "effects": {
            "fairness": 10,
            "accountability": -5,
            "sustainability": -5,
            "privacy": 5,
            "security": 5,
            "efficiency": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 10,
              "text": "Offline copies and in-person help reach learners without signal. Topic 2, Justice lens: this rule changes who can actually use the platform, so fairness of access across learners [R26]. Topic 6, Inclusive design: digital literacy, bandwidth [R30]"
            },
            {
              "indicator": "accountability",
              "points": -5,
              "text": "Requires additional resources, such as printing, travel, and logistics for orientation, which leads to higher public cost"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Requires additional resources such as printing, travel and logistics for orientation. Topic 5, Sustainability principle: bandwidth, printing and travel [R29]"
            },
            {
              "indicator": "privacy",
              "points": 5,
              "text": "Orientation could cover what data may be shared. RA 10173. Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [R18]. Topics 3 and 5, Privacy: staff must know what data may be shared with tools [R27, R29]."
            },
            {
              "indicator": "security",
              "points": 5,
              "text": "Orientation could cover safe use and how to report problems. Topic 4, The human element: trained users reduce error and report problems [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 10,
              "text": "Face-to-face orientation builds competence and confidence. DO 35 s. 2016, which makes Learning Action Cells the school-based way to develop teachers [R1]. Topic 2, Virtue and character: this rule changes how much learners gain from the platform and who is left out [R26]. Topic 5, Awareness and literacy: convenience without competence creates ethical risk [R29]"
            }
          ],
          "is_default": false,
          "id": "training.live"
        }
      ],
      "id": "training"
    },
    {
      "key": "techsupport",
      "name": "Technical support and help resources",
      "description": "Who fixes technical problems learners and teachers meet, where can they reach help, and on what schedule?",
      "group": "capacity",
      "options": [
        {
          "key": "school",
          "label": "Per-school support with built-in guides",
          "description": "Per-school support with built-in guides",
          "effects": {
            "fairness": 5,
            "accountability": 5,
            "security": 5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 5,
              "text": "Technical support from school and built-in guides reach many users in person. Topic 2, Justice lens: the least confident users should not have to ask first [R26]. Topic 6, Inclusive design [R30]"
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Local accountability for issues. Topic 4, Incident response and accountability: ticket logs make responsibility traceable [R28]."
            },
            {
              "indicator": "security",
              "points": 5,
              "text": "A known local contact for incidents. Topic 4 Duty of Care, Responding to incidents and the human element, users need a channel to report problems [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Problems are fixed quickly. Topic 2, Consequences lens: problems fixed quickly keep learners studying [R26]"
            }
          ],
          "is_default": false,
          "id": "techsupport.school"
        },
        {
          "key": "region",
          "label": "Per-region support with mandatory training",
          "description": "Per-region support with mandatory training",
          "effects": {
            "fairness": -5,
            "accountability": 10,
            "sustainability": -5,
            "security": 10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Mandatory sessions exclude learners in isolated communities who cannot attend. UNICEF & ITU, 2020, which found about two thirds of school-age children had no home internet, worst for poor and rural households [R11]. Topic 2, Justice lens: the least confident users should not have to ask first [R26]. Topic 6, Inclusive design [R30]"
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "Ticket logs give accountability and performance data. RA 9155, which sets accountability at central, regional and school levels [R40]. Topic 4, Incident response and accountability: ticket logs make responsibility traceable [R28]"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "More infrastructure and staff. Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Central incident handling and reporting. Topic 4, Responding to incidents and the human element: this rule changes how exposed children are to breach, misuse or harm [R28]"
            }
          ],
          "is_default": false,
          "id": "techsupport.region"
        },
        {
          "key": "email",
          "label": "Email support on request only",
          "description": "Email support on request only",
          "effects": {
            "fairness": -10,
            "sustainability": 5,
            "security": -5,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -10,
              "text": "The least confident users do not ask, and many lack an email address. UNICEF & ITU, 2020, which found about two thirds of school-age children had no home internet, worst for poor and rural households [R11]. Topic 2, Justice lens: the least confident users should not have to ask first [R26]. Topic 6, Inclusive design [R30]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "No infrastructure and staff needed. Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "security",
              "points": -5,
              "text": "No channel to report unsafe contact, phishing or data misuse. Topic 4, Responding to incidents and the human element: this rule changes how exposed children are to breach, misuse or harm [R28]"
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "Problems go unresolved and learners fall behind. Topic 2, Consequences lens: problems fixed quickly keep learners studying [R26]"
            }
          ],
          "is_default": true,
          "id": "techsupport.email"
        }
      ],
      "id": "techsupport"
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
          "effects": {
            "fairness": 20,
            "sustainability": 15,
            "privacy": 10,
            "security": 15,
            "efficiency": 20
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 20,
              "text": "All students have access to dedicated guidance counseling services, providing opportunities for emotional, personal, psychosocial, and academic development"
            },
            {
              "indicator": "sustainability",
              "points": 15,
              "text": "Cybertherapy equires electronic devices and electricity, contributing to energy consumption but is still recommended because the efficacy is the same as personal counseling. [58]"
            },
            {
              "indicator": "privacy",
              "points": 10,
              "text": "Online and phone counseling must protect students' confidentiality and ensure that sensitive personal and mental health information remains private. [27]"
            },
            {
              "indicator": "security",
              "points": 15,
              "text": "Students can receive professional guidance and support in addressing personal difficulties, interpersonal challenges, and mental health concerns [58]"
            },
            {
              "indicator": "efficiency",
              "points": 20,
              "text": "Mental health support helps students manage academic and personal pressures, develop decision-making skills, and achieve their full potential [58]"
            }
          ],
          "tradeoff": "Highest duty of care, but counsellors are scarce nationally.",
          "gains": "Learners who need mental-health support",
          "loses": "DepEd budget; limited supply of licensed counsellors",
          "is_default": true,
          "id": "wellbeing.counselor"
        },
        {
          "key": "associate",
          "label": "Trained teacher or counsellor associate with referral",
          "description": "Mental health first aid with referral to licensed professionals.",
          "effects": {
            "fairness": -15,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Students cannot receive urgent mental health support and they may not have the means to afford the fees of licensed professionals"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Referral systems provide opportunities for students to receive specialized professional support, although assistance may depend on the availability and accessibility of external providers."
            }
          ],
          "tradeoff": "Scales to more schools, but depends on training and a working referral path.",
          "gains": "Learners in schools without a licensed counsellor",
          "loses": "Teachers asked to take on extra duties",
          "is_default": false,
          "id": "wellbeing.associate"
        },
        {
          "key": "hotline",
          "label": "No dedicated service, hotline list only",
          "description": "Learners are given external hotlines and resources.",
          "effects": {
            "fairness": -15,
            "security": -15,
            "efficiency": -15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Providing only external hotlines and resources may disadvantage students who lack access to communication technologies or the means to seek external assistance."
            },
            {
              "indicator": "security",
              "points": -15,
              "text": "Without dedicated counseling personnel, students experiencing mental health difficulties may lack immediate guidance, intervention, and appropriate referral."
            },
            {
              "indicator": "efficiency",
              "points": -15,
              "text": "The absence of dedicated guidance services may leave students struggling to manage emotional, personal, and academic challenges, affecting their overall development."
            }
          ],
          "tradeoff": "No staffing cost, but learners in distress may not get help.",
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
          "description": "Cash or in-kind support such as allowances and mobile load or data.",
          "effects": {
            "fairness": 20,
            "accountability": 10,
            "sustainability": -5,
            "efficiency": 20
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 20,
              "text": "Provides immediate financial support, helping disadvantaged learners access devices, internet connectivity, and other learning necessities. [64]"
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "Requires transparent distribution criteria and proper monitoring of financial assistance."
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Device subsidies may increase electronic device consumption and potential e-waste."
            },
            {
              "indicator": "efficiency",
              "points": 20,
              "text": "Allowances, data support, and device subsidies help learners participate consistently in educational activities. [64]"
            }
          ],
          "tradeoff": "Most direct help, but needs fair targeting and has budget limits.",
          "gains": "Low-income learners and families",
          "loses": "DepEd budget; learners who are not targeted fairly",
          "is_default": true,
          "id": "aid.direct"
        },
        {
          "key": "voucher",
          "label": "Vouchers or scholarships",
          "description": "Education service contracting and scholarship-based assistance.",
          "effects": {
            "fairness": 10,
            "accountability": 20,
            "privacy": 5,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 10,
              "text": "Provides financial opportunities to qualified learners, although eligibility requirements may exclude some students in need. [64]"
            },
            {
              "indicator": "accountability",
              "points": 20,
              "text": "Established eligibility criteria and selection processes promote accountability and transparency."
            },
            {
              "indicator": "privacy",
              "points": 5,
              "text": "Application and eligibility verification may require collecting sensitive financial and personal information. [27]"
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Helps learners sustain their education by reducing financial barriers to learning resources and services. [64]"
            }
          ],
          "tradeoff": "Gives families choice, but benefits those who can navigate the application process.",
          "gains": "Families who can apply and use vouchers",
          "loses": "Poorest families who cannot navigate the process",
          "is_default": false,
          "id": "aid.voucher"
        },
        {
          "key": "none",
          "label": "No assistance",
          "description": "Families fund schooling themselves.",
          "effects": {
            "fairness": -15,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Places the financial burden on families, potentially widening the digital divide between learners from different socioeconomic backgrounds."
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "– Financial limitations may prevent learners from accessing essential educational technologies and learning materials."
            }
          ],
          "tradeoff": "No public cost, but schooling depends on family income.",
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
          "effects": {
            "fairness": -10,
            "accountability": -5,
            "security": -15,
            "efficiency": -15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -10,
              "text": "Learners without personal devices, internet connectivity, or suitable study spaces may be unable to continue learning during emergencies."
            },
            {
              "indicator": "accountability",
              "points": -5,
              "text": "The absence of formal arrangements limits institutional accountability and clear procedures for emergency learning support."
            },
            {
              "indicator": "security",
              "points": -15,
              "text": "Learners may resort to unsafe public locations or unreliable internet connections when seeking alternative learning arrangements."
            },
            {
              "indicator": "efficiency",
              "points": -15,
              "text": "Learning interruptions may increase because students lack reliable access to devices, connectivity, and study spaces."
            }
          ],
          "tradeoff": "No cost, but a broken device or outage can stop a learner.",
          "gains": "DepEd and partner sites (no new duties)",
          "loses": "Learners hit by outages or broken devices",
          "is_default": true,
          "id": "emergency.none"
        },
        {
          "key": "hubs",
          "label": "Partner hubs with free loaner devices and internet",
          "description": "Nearby schools, libraries and barangay centres open at set hours with an excused-submission window.",
          "effects": {
            "fairness": 20,
            "accountability": 20,
            "security": 15,
            "efficiency": 20
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 20,
              "text": "Provides disadvantaged learners with free access to devices, internet connectivity, and study spaces through accessible community facilities."
            },
            {
              "indicator": "accountability",
              "points": 20,
              "text": "Formal partnerships, operating schedules, and excused-submission policies establish clear responsibilities and protect learners from unfair academic penalties."
            },
            {
              "indicator": "security",
              "points": 15,
              "text": "Designated facilities provide supervised learning environments, although appropriate child protection and visitor policies are necessary."
            },
            {
              "indicator": "efficiency",
              "points": 20,
              "text": "Reliable access to learning facilities and reasonable submission extensions help learners maintain academic participation during emergencies."
            }
          ],
          "tradeoff": "Fixes most emergencies, but hubs are not close to every learner and shared spaces carry safety duties.",
          "gains": "Learners near a hub during outages",
          "loses": "Learners far from hubs; hub staff (safety and supervision duties)",
          "is_default": false,
          "id": "emergency.hubs"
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
          "effects": {
            "fairness": -15,
            "security": 5,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Learners with limited family support or financial resources may not receive the additional academic assistance they need."
            },
            {
              "indicator": "security",
              "points": 5,
              "text": "Avoids additional institutional interactions with tutors, although privately arranged tutoring may have inconsistent safeguards."
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "Learners experiencing academic difficulties may fall behind without structured and accessible academic intervention."
            }
          ],
          "tradeoff": "No cost, but private tutoring widens gaps.",
          "gains": "DepEd budget; families who can pay for private tutors",
          "loses": "Learners whose parents cannot help or pay",
          "is_default": true,
          "id": "tutoring.none"
        },
        {
          "key": "school",
          "label": "Free school-organised tutoring",
          "description": "Scheduled sessions led by teachers, plus trained peer or volunteer tutors.",
          "effects": {
            "fairness": 15,
            "sustainability": -5,
            "security": 10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "Provides free tutoring opportunities to learners regardless of their financial circumstances or access to private academic support."
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Additional online sessions may increase electricity consumption and device usage, although onsite tutoring can use existing school facilities."
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Teacher-led sessions provide greater institutional oversight and reduce exposure to unverified external tutors."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Provides accessible, structured academic assistance that can address learning gaps and improve learner performance."
            }
          ],
          "tradeoff": "Equal chance to catch up, but depends on tutor supply and screening.",
          "gains": "Learners who need help, whatever their family's income",
          "loses": "Teachers and volunteers (time and screening duties)",
          "is_default": false,
          "id": "tutoring.school"
        },
        {
          "key": "tiered",
          "label": "One-on-one tutoring for learners with the greatest need, with progress tracked",
          "description": "One-on-one tutoring for those with the greatest need, with progress tracked.",
          "effects": {
            "fairness": 20,
            "privacy": -10,
            "efficiency": 20
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 20,
              "text": "Prioritizes learners with the greatest academic needs, although other struggling learners may not qualify for individualized assistance."
            },
            {
              "indicator": "privacy",
              "points": -10,
              "text": "Tracking individual learner progress requires collecting and storing sensitive academic information, increasing privacy risks. [27]"
            },
            {
              "indicator": "efficiency",
              "points": 20,
              "text": "Personalized instruction and progress monitoring allow teachers to identify learning gaps and adjust interventions to individual needs."
            }
          ],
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
          "effects": {
            "fairness": 10,
            "accountability": 10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 10,
              "text": "Provides learners with regular opportunities to develop interests and skills. [61]"
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "Scheduled school-organized activities provide clear institutional oversight and established participation guidelines."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Regular enrichment activities support creativity, collaboration and the development of skills beyond academic subjects. Helps boost confidence, community, and fight online isolation. [60]"
            }
          ],
          "tradeoff": "Reaches everyone, but costs more and carries travel and safety duties.",
          "gains": "Learners who gain peer connection",
          "loses": "DepEd budget; learners who cannot travel",
          "is_default": true,
          "id": "enrichment.activities"
        },
        {
          "key": "clubs",
          "label": "Clubs and organisations",
          "description": "Interest-based groups that learners can join.",
          "effects": {
            "fairness": 15,
            "privacy": 5,
            "security": 10,
            "efficiency": 15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 15,
              "text": "Provides opportunities for learner participation and leadership, improves student engagement, and inclusive learning. [61]"
            },
            {
              "indicator": "privacy",
              "points": 5,
              "text": "Membership records and participation information can be managed by designated school personnel with appropriate access restrictions. [27]"
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Faculty advisers and school-supervised activities provide guidance and help protect learners during organizational activities."
            },
            {
              "indicator": "efficiency",
              "points": 15,
              "text": "Encourages collaboration, leadership, communication, creativity and practical application of classroom knowledge. [60]"
            }
          ],
          "tradeoff": "Low cost and learner-led, but only active learners take part and online clubs raise online-safety duties.",
          "gains": "Learners who join clubs",
          "loses": "Learners who are not active joiners",
          "is_default": false,
          "id": "enrichment.clubs"
        },
        {
          "key": "none",
          "label": "No other programs",
          "description": "The platform covers academics only.",
          "effects": {
            "fairness": -15,
            "sustainability": 15,
            "privacy": 10,
            "efficiency": -15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Learners lose opportunities to access enrichment and extracurricular experiences, may make students feel socially isolated. [62]"
            },
            {
              "indicator": "sustainability",
              "points": 15,
              "text": "Eliminates additional resource consumption, equipment purchases and energy requirements associated with extracurricular programs."
            },
            {
              "indicator": "privacy",
              "points": 10,
              "text": "Minimizes the collection of additional learner information."
            },
            {
              "indicator": "efficiency",
              "points": -15,
              "text": "Reduces opportunities to develop practical skills, leadership, creativity and social competencies outside regular classroom instruction. [62]"
            }
          ],
          "tradeoff": "No cost, but learners lose peer connection.",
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
      "description": "What protects learners from bullying and cyberbullying and sets expectations for computer ethics and online etiquette?",
      "group": "wellbeing",
      "options": [
        {
          "key": "reminders",
          "label": "General reminders only",
          "description": "Incidents are handled case by case with no written online code.",
          "effects": {
            "fairness": -5,
            "accountability": -10,
            "security": -15,
            "efficiency": -10
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Learners may experience inconsistent online behavior because expectations and responses to misconduct are not formally documented."
            },
            {
              "indicator": "accountability",
              "points": -10,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "security",
              "points": -15,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "efficiency",
              "points": -10,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            }
          ],
          "tradeoff": "No set-up cost, but victims are unprotected and sanctions are inconsistent.",
          "gains": "DepEd and schools (no set-up work)",
          "loses": "Learners who are bullied or unfairly sanctioned",
          "is_default": true,
          "id": "conduct.reminders"
        },
        {
          "key": "monitoring",
          "label": "Written code plus active monitoring and strict sanctions",
          "description": "Automated moderation of chats, forums and submissions with predefined penalties.",
          "effects": {
            "sustainability": -10,
            "privacy": -15,
            "security": 20
          },
          "evidence": [
            {
              "indicator": "sustainability",
              "points": -10,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "privacy",
              "points": -15,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "security",
              "points": 20,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            }
          ],
          "tradeoff": "Quick detection, but monitors minors' messages and risks disproportionate penalties.",
          "gains": "School staff who want fast detection",
          "loses": "Learners' privacy; learners facing strict penalties",
          "is_default": false,
          "id": "conduct.monitoring"
        },
        {
          "key": "none",
          "label": "None",
          "description": "No conduct policy of any kind, written or informal.",
          "effects": {
            "fairness": -15,
            "accountability": -15,
            "privacy": 10,
            "security": -20,
            "efficiency": -15
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -15,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "accountability",
              "points": -15,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "privacy",
              "points": 10,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "security",
              "points": -20,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            },
            {
              "indicator": "efficiency",
              "points": -15,
              "text": "Score taken from the group's consequences scoring sheet. The written rationale and source are still to be added."
            }
          ],
          "tradeoff": "No cost or effort, but learners have no protection or recourse and behavior is unmanaged.",
          "gains": "Schools and DepEd (no set-up work)",
          "loses": "Learners who are bullied or treated unfairly, with nowhere to report",
          "is_default": false,
          "id": "conduct.none"
        }
      ],
      "id": "conduct"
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
          "effects": {
            "fairness": 5,
            "accountability": 5,
            "sustainability": -5,
            "privacy": -5,
            "security": -5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 5,
              "text": "Parents can see and act on gaps. Topic 2, Justice and fairness lens: how benefits and burdens are distributed [R26]; Topic 5, Fairness and non-discrimination: this rule changes who can actually use the platform, so fairness of access across learners is the test [R29]"
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Transparent to learners and parents. DO 8 s. 2015, which sets DepEd classroom assessment and grading rules, including feedback to parents [R43]. Topic 5, Transparency and explainability: learners and parents should understand and question their classification [R29]"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Continuous processing and syncing. Topic 5, Sustainability principle: long-term social, economic and environmental costs [R29]. Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "More people can see learner records; pressure and stigma for minors. Topic 3, Surveillance and profiling: more viewers of a minors record raises privacy and pressure concerns [R27]"
            },
            {
              "indicator": "security",
              "points": -5,
              "text": "More access points to protect. Topic 4, CIA triad, duty of care and security by design [R28] and Topic 5, Safety and security principle: this rule changes how exposed children are to breach, misuse or harm [R29]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Fast alerts allow early remediation. Topic 2, Consequences lens [R26] and Topic 5, Human oversight: alerts help only if people act on them with judgement [R29]"
            }
          ],
          "tradeoff": "Timely help, but can pressure learners and exposes more data.",
          "gains": "Teachers, parents and learners who can act early",
          "loses": "Learners under pressure; learners' data exposure",
          "is_default": true,
          "id": "progress.dashboard"
        },
        {
          "key": "periodic",
          "label": "Periodic reports with scheduled check-ins",
          "description": "Quarterly reports plus teacher and parent check-ins.",
          "effects": {
            "accountability": 5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Predictable, documented reporting. DO 8 s. 2015, which sets DepEd classroom assessment and grading rules, including feedback to parents [R43]. Topic 5, Transparency and explainability: learners and parents should understand and question their classification [R29]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Regular feedback but slower. Topic 2, Consequences lens [R26] and Topic 5, Human oversight: alerts help only if people act on them with judgement [R29]"
            }
          ],
          "tradeoff": "Moderate transparency at low data exposure, but problems can be found late.",
          "gains": "Parents and teachers who meet on schedule",
          "loses": "Learners whose problems are noticed late",
          "is_default": false,
          "id": "progress.periodic"
        },
        {
          "key": "teacher",
          "label": "Teacher-only records, shared on request",
          "description": "Progress information stays with the teacher.",
          "effects": {
            "fairness": -5,
            "accountability": -5,
            "sustainability": 5,
            "privacy": 5,
            "security": 5,
            "efficiency": -5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Parents must request for learners progress data. Topic 2, Justice and fairness lens: how benefits and burdens are distributed [R26]; Topic 5, Fairness and non-discrimination: this rule changes who can actually use the platform, so fairness of access across learners is the test [R29]"
            },
            {
              "indicator": "accountability",
              "points": -5,
              "text": "Weak transparency and access rights for data subjects. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [R18]. Topic 5, Transparency and explainability: learners and parents should understand and question their classification [R29]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "No syncing. Topic 5, Sustainability principle: long-term social, economic and environmental costs [R29]. Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "privacy",
              "points": 5,
              "text": "Fewer viewers of learner records. Topic 3, Surveillance and profiling: more viewers of a minors record raises privacy and pressure concerns [R27]"
            },
            {
              "indicator": "security",
              "points": 5,
              "text": "Less access points to protect. Topic 4, CIA triad, duty of care and security by design [R28] and Topic 5, Safety and security principle: this rule changes how exposed children are to breach, misuse or harm [R29]"
            },
            {
              "indicator": "efficiency",
              "points": -5,
              "text": "Delayed or hidden information lets struggling learners fall through. Topic 2, Consequences lens [R26] and Topic 5, Human oversight: alerts help only if people act on them with judgement [R29]"
            }
          ],
          "tradeoff": "Lowest data exposure, but learners and parents are kept in the dark.",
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
          "effects": {
            "fairness": -5,
            "accountability": 5,
            "sustainability": 5,
            "privacy": 5,
            "security": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Less responsive to local GIDA needs. Topic 2, Justice and fairness lens: who decides, and whose needs come first. [R26]"
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Single line of accountability and uniform standards. RA 9155, which sets accountability at central, regional and school levels [R40]. Topic 2, Software Engineering Code: clear lines of accountability [R26]. Topic 5, Responsibility and accountability: this rule changes how lawful, accountable and transparent the platform is [R29];"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "Shared infrastructure avoids duplication. Topic 5, Sustainability principle: long-term social, economic and environmental costs [R29]; Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "privacy",
              "points": 5,
              "text": "One accountable data controller. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [R18]. Topic 3, DPA [R27] and Topic 4, Shared responsibility: who is the data controller and who is the processor [R28]"
            },
            {
              "indicator": "security",
              "points": 5,
              "text": "Consistent security standards. Topic 4, Security by design and privileged access as positions of trust: more parties with access means more risk [R28]"
            }
          ],
          "tradeoff": "Clear accountability and uniform service, but less responsive to local needs.",
          "gains": "DepEd (control) and learners (uniform service)",
          "loses": "Local schools with specific needs",
          "is_default": true,
          "id": "management.central"
        },
        {
          "key": "shared",
          "label": "Shared governance between DepEd and local schools",
          "description": "Schools take part in decisions and operations.",
          "effects": {
            "fairness": 5,
            "accountability": 5,
            "sustainability": -5,
            "privacy": -5,
            "security": -5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": 5,
              "text": "Local decisions fit local conditions. Topic 2, Justice and fairness lens: who decides, and whose needs come first. [R26]"
            },
            {
              "indicator": "accountability",
              "points": 5,
              "text": "Local ownership but blurred accountability. Topic 2, Software Engineering Code: clear lines of accountability [R26]. Topic 5, Responsibility and accountability: this rule changes how lawful, accountable and transparent the platform is [R29]"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "Duplicated infrastructure. Topic 5, Sustainability principle: long-term social, economic and environmental costs [R29]; Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "Several data controllers with uneven practices. Topic 3, DPA [R27] and Topic 4, Shared responsibility: who is the data controller and who is the processor [R28]"
            },
            {
              "indicator": "security",
              "points": -5,
              "text": "Uneven security across schools. Topic 4, Security by design and privileged access as positions of trust: more parties with access means more risk [R28]"
            }
          ],
          "tradeoff": "More responsive, but capacity and security practices vary by school.",
          "gains": "Schools and local governments with a voice",
          "loses": "Learners in schools with weak capacity",
          "is_default": false,
          "id": "management.shared"
        },
        {
          "key": "ppp",
          "label": "Public-private partnership",
          "description": "A private partner builds or operates parts of the platform.",
          "effects": {
            "fairness": -5,
            "accountability": -5,
            "sustainability": 5,
            "privacy": -10,
            "security": -5,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Commercial priorities may favour easy-to-serve areas. Topic 2, Justice and fairness lens: who decides, and whose needs come first. [R26]"
            },
            {
              "indicator": "accountability",
              "points": -5,
              "text": "Vendor lock-in and weaker public control. Topic 2, Software Engineering Code: clear lines of accountability [R26]. Topic 5, Responsibility and accountability: this rule changes how lawful, accountable and transparent the platform is [R29]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "Shared commercial data centres can run more efficiently than many small school servers. Topic 5, Sustainability principle: long-term social, economic and environmental costs [R29]; Topic 6, Maintenance and software sustainability: this rule changes the energy, e-waste and upkeep burden the platform leaves behind [R30]"
            },
            {
              "indicator": "privacy",
              "points": -10,
              "text": "Learner data sits with private processors. Topic 3, DPA [R27] and Topic 4, Shared responsibility: who is the data controller and who is the processor [R28]"
            },
            {
              "indicator": "security",
              "points": -5,
              "text": "More parties with system access. Topic 4, Security by design and privileged access as positions of trust: more parties with access means more risk [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Private capacity and feature speed. Topic 2, Consequences lens: vendor capacity versus loss of public control [R26]"
            }
          ],
          "tradeoff": "Adds capacity, but risks vendor lock-in and loss of data control.",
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
          "effects": {
            "accountability": -10,
            "privacy": -15,
            "security": -10,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": -10,
              "text": "No accountable officer, retention rules or breach duty falls short of the DPA. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [RA18]. Topic 3, DPA controller and processor duties: this rule changes how lawful, accountable and transparent the platform is [R27]. Topic 5, Responsibility and accountability [R29]"
            },
            {
              "indicator": "privacy",
              "points": -15,
              "text": "General consent is not meaningful for minors and nothing limits collection or retention. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [RA18]. Topic 3, DPA principles: transparency, legitimate purpose, proportionality"
            },
            {
              "indicator": "security",
              "points": -10,
              "text": "More data kept for longer enlarges the breach surface. Topic 4, CIA triad: less data kept for less time means less to breach [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "More data is available for improving teaching. Topic 2, Consequences lens: data used to improve learning versus privacy cost [R26]"
            }
          ],
          "tradeoff": "No admin cost, but no one is accountable for protecting children's data.",
          "gains": "DepEd (no extra admin work)",
          "loses": "Learners and parents whose data is poorly protected",
          "is_default": true,
          "id": "privacy_gov.basic"
        },
        {
          "key": "design",
          "label": "Privacy by design with a Data Protection Officer",
          "description": "Informed parental consent, data minimisation, retention limits, access and correction rights, and mandatory breach notification.",
          "effects": {
            "accountability": 15,
            "privacy": 15,
            "security": 10,
            "efficiency": -5
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": 15,
              "text": "A named officer and breach notification make DepEd answerable. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [RA18]. Topic 3, DPA controller and processor duties: this rule changes how lawful, accountable and transparent the platform is"
            },
            {
              "indicator": "privacy",
              "points": 15,
              "text": "Minimization, informed parental consent and retention limits meet the DPA principles. RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [RA18]. Topic 3, DPA principles: transparency, legitimate purpose, proportionality"
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Less data kept for less time means less to breach. Topic 4, CIA triad: less data kept for less time means less to breach [R28]"
            },
            {
              "indicator": "efficiency",
              "points": -5,
              "text": "Less data is available for analytics and early warning. Topic 2, Consequences lens: data used to improve learning versus privacy cost [R26]"
            }
          ],
          "tradeoff": "Strongest protection of children's privacy, but adds administrative cost and limits data use.",
          "gains": "Learners and parents (strong rights); the privacy regulator",
          "loses": "DepEd (admin cost); data users who want broad access",
          "is_default": false,
          "id": "privacy_gov.design"
        },
        {
          "key": "vendor",
          "label": "Vendors handle privacy under contract",
          "description": "Data processing agreements give DepEd audit rights and penalties.",
          "effects": {
            "accountability": -10,
            "privacy": -5,
            "security": -10,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": -10,
              "text": "Accountability is diluted if audits are weak, though DepEd stays the controller RA 10173, Data Privacy Act, which sets transparency, legitimate purpose, proportionality and data-subject rights [RA18]. Topic 3, DPA controller and processor duties: this rule changes how lawful, accountable and transparent the platform is [R27]. Topic 5, Responsibility and accountability [R29]"
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "Learner data sits with private processors. Topic 3, DPA principles: transparency, legitimate purpose, proportionality"
            },
            {
              "indicator": "security",
              "points": -10,
              "text": "More parties hold or can access the data. Topic 4, CIA triad: less data kept for less time means less to breach [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Vendor capacity supports data-driven tools. Topic 2, Consequences lens: data used to improve learning versus privacy cost [R26]"
            }
          ],
          "tradeoff": "Uses vendor expertise, but accountability weakens if audits are lax.",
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
          "effects": {
            "accountability": -10,
            "security": -15,
            "efficiency": -5
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": -10,
              "text": "No baseline, audit or incident plan fails the duty of care. Topic 4, Duty of care and accountability: who sets and audits the baseline [R28]"
            },
            {
              "indicator": "security",
              "points": -15,
              "text": "Weak, uneven protection exposes minors data to breach and account takeover. ACM Code of Ethics, 2018, which requires avoiding harm, being fair, respecting privacy and building secure systems [R33]. Topic 4, CIA triad, duty of care, security by design and incident response: this rule changes how exposed children are to breach, misuse or harm [R28]"
            },
            {
              "indicator": "efficiency",
              "points": -5,
              "text": "Outages and ransomware interrupt learning. Topic 4, Availability: outages interrupt learning [R28]"
            }
          ],
          "tradeoff": "Cheapest, but exposes learners' data and accounts.",
          "gains": "DepEd budget",
          "loses": "Learners whose data and accounts are exposed",
          "is_default": true,
          "id": "cybersecurity.basic"
        },
        {
          "key": "central",
          "label": "Centralised baseline with incident response",
          "description": "Multi-factor authentication for staff, encryption, role-based access, patching, backups, testing and an incident plan.",
          "effects": {
            "fairness": -5,
            "accountability": 10,
            "sustainability": -5,
            "security": 15,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "fairness",
              "points": -5,
              "text": "Strict access rules and MFA can exclude users on shared or basic phones. Topic 2, Justice lens: strict access rules can exclude users on shared devices [R26]. Topic 4, Security is not the only value [R28]"
            },
            {
              "indicator": "accountability",
              "points": 10,
              "text": "A single accountable baseline can be audited. Topic 4, Duty of care and accountability: who sets and audits the baseline [R28]"
            },
            {
              "indicator": "sustainability",
              "points": -5,
              "text": "More infrastructure and monitoring. Topic 2, Justice lens: strict access rules can exclude users on shared devices [R26]. Topic 5, Sustainability principle: security infrastructure uses energy [R29]"
            },
            {
              "indicator": "security",
              "points": 15,
              "text": "A tested baseline and incident plan protect confidentiality, integrity and availability. ACM Code of Ethics, 2018, which requires avoiding harm, being fair, respecting privacy and building secure systems; RA 10175, which makes illegal access, data interference and system interference cybercrimes [R33]. Topic 4, CIA triad, duty of care, security by design and incident response: this rule changes how exposed children are to breach, misuse or harm [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Backups and recovery keep learning running. Topic 4, Availability: outages interrupt learning [R28]"
            }
          ],
          "tradeoff": "Strong, uniform protection, but a central target and a cost for capacity.",
          "gains": "Learners and schools (uniform protection)",
          "loses": "DepEd budget; the system if the central point is attacked",
          "is_default": false,
          "id": "cybersecurity.central"
        },
        {
          "key": "outsourced",
          "label": "Outsourced managed security with periodic audits",
          "description": "Cloud-provider or managed security with third-party audits.",
          "effects": {
            "accountability": -5,
            "sustainability": 5,
            "privacy": -5,
            "security": 10,
            "efficiency": 5
          },
          "evidence": [
            {
              "indicator": "accountability",
              "points": -5,
              "text": "DepEd has less direct control over the baseline. Topic 4, Duty of care and accountability: who sets and audits the baseline [R28]"
            },
            {
              "indicator": "sustainability",
              "points": 5,
              "text": "Shared cloud infrastructure can be more efficient."
            },
            {
              "indicator": "privacy",
              "points": -5,
              "text": "Data is stored with a third party. Topics 3 and 4, Confidentiality: data held by third parties [27, 28]"
            },
            {
              "indicator": "security",
              "points": 10,
              "text": "Professional providers bring tested tools and staff. Topic 4, CIA triad, duty of care, security by design and incident response: this rule changes how exposed children are to breach, misuse or harm [R28]"
            },
            {
              "indicator": "efficiency",
              "points": 5,
              "text": "Cloud resilience keeps services available. Topic 4, Availability: outages interrupt learning [R28]"
            }
          ],
          "tradeoff": "Strong expertise on call, but less direct control.",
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
          "code": "Interaction 1",
          "name":  "Issued devices still need a support plan (per-region support)",
          "effects":  {
                          "efficiency":  -10
                      },
          "justification":  "Learning support suffers when learners do not get efficient technical support, whether devices are family-owned or issued by DepEd [35]. Per-region support with mandatory training is too far from the learner, so the penalty is written under both device options (this entry covers learner-owned devices).",
          "assumption":  "Assumes the per-region support model is too remote to fix everyday device issues.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T4 Cybersecurity",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "techsupport.region",
          "option_b_id":  "devices.byod",
          "option_a_label":  "Technical support and help resources: Per-region support with mandatory training",
          "option_b_label":  "Gadgets and devices: Learners use their own devices"
      },
      {
          "code": "Interaction 2",
          "name":  "Issued devices still need a support plan (per-region support)",
          "effects":  {
                          "efficiency":  -10
                      },
          "justification":  "Learning support suffers when learners do not get efficient technical support, whether devices are family-owned or issued by DepEd [35]. This entry covers DepEd-issued devices with per-region support and mandatory training.",
          "assumption":  "Assumes the per-region support model is too remote to fix everyday device issues.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T4 Cybersecurity",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "techsupport.region",
          "option_b_id":  "devices.provided",
          "option_a_label":  "Technical support and help resources: Per-region support with mandatory training",
          "option_b_label":  "Gadgets and devices: DepEd issues devices to learners"
      },
      {
          "code": "Interaction 3",
          "name":  "Issued devices still need a support plan (email-only support)",
          "effects":  {
                          "sustainability":  -10,
                          "efficiency":  -5
                      },
          "justification":  "A large fleet of issued devices needs a clear plan for repairs and replacements. With no one responsible for repairs, failed devices are discarded and replaced, which creates e-waste. Support must also be easy to understand for learners who are not fluent in Filipino or English [35].",
          "assumption":  "Assumes many device failures are repairable and that, without a support channel, they are discarded.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T4 Cybersecurity",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "devices.provided",
          "option_b_id":  "techsupport.email",
          "option_a_label":  "Gadgets and devices: DepEd issues devices to learners",
          "option_b_label":  "Technical support and help resources: Email support on request only"
      },
      {
          "code": "Interaction 4",
          "name":  "Support in a language learners understand",
          "effects":  {
                          "efficiency":  10
                      },
          "justification":  "Built-in, easy-to-follow guides at school level work best when learners can read them. Regional-language content makes the technical help understandable even for learners who are not fluent in Filipino or English, so the platform reaches more learners.",
          "assumption":  "Assumes built-in guides and the school ICT contact are delivered in the regional language when regional-language content is chosen.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "techsupport.school",
          "option_b_id":  "language.regional",
          "option_a_label":  "Technical support and help resources: Per-school support with built-in guides",
          "option_b_label":  "Language of instruction and content: Localised content in regional languages"
      },
      {
          "code": "Interaction 5",
          "name":  "Issued devices widen who can use the LMS (online-only)",
          "effects":  {
                          "fairness":  5
                      },
          "justification":  "When DepEd provides the device, every learner at least has hardware to study with, and equal specifications mean the LMS runs on all of them [37].",
          "assumption":  "The workbook text says +10 for online-only but the cell value is +5. The model uses +5 (the value in the scores sheet).",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "devices.provided",
          "option_b_id":  "connectivity.online",
          "option_a_label":  "Gadgets and devices: DepEd issues devices to learners",
          "option_b_label":  "Connectivity model: Online only"
      },
      {
          "code": "Interaction 6",
          "name":  "Issued devices widen who can use the LMS (offline-cached)",
          "effects":  {
                          "fairness":  5
                      },
          "justification":  "When DepEd provides the device, every learner at least has hardware to study with, and equal specifications mean the LMS runs on all of them [37]. Under offline-cached mode the benefit is larger in practice because learners are not required to be online at the same time as classmates.",
          "assumption":  "The workbook lists this rule under both connectivity options. The model applies +5 to each.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "devices.provided",
          "option_b_id":  "connectivity.cached",
          "option_a_label":  "Gadgets and devices: DepEd issues devices to learners",
          "option_b_label":  "Connectivity model: Offline with periodic sync"
      },
      {
          "code": "Interaction 7",
          "name":  "Offline, asynchronous and issued devices reinforce each other",
          "effects":  {
                          "fairness":  10
                      },
          "justification":  "A learner with an issued device, pre-loaded content and no need to be online at a fixed time can take part from an isolated community. The three choices remove the device, connectivity and scheduling barriers together, so the combined equity gain is larger than any one alone [41].",
          "assumption":  "Treated as an additional bonus on top of Interaction 6 (the workbook lists both). Assumes asynchronous forums sync when the learner reaches a connection.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "devices.provided",
          "option_b_id":  "connectivity.cached",
          "option_c_id":  "interaction.async",
          "option_a_label":  "Gadgets and devices: DepEd issues devices to learners",
          "option_b_label":  "Connectivity model: Offline with periodic sync",
          "option_c_label":  "Student-teacher interaction: Discussion forums (asynchronous)"
      },
      {
          "code": "Interaction 8",
          "name":  "Accommodations depend on an accessible platform",
          "effects":  {
                          "fairness":  -10,
                          "accountability":  -5
                      },
          "justification":  "Extra time, alternative formats and assistive tools depend on an accessible platform [R31, R32]. Offering accommodations on top of a visual-only interface gives a false sense of inclusion, so the equity gain from accommodations is cancelled and the legal duty under RA 7277 is only paper compliance.",
          "assumption":  "Assumes accommodations depend on assistive features of the platform, not only on paper alternatives from the teacher.",
          "concepts":  [
                           "T1 Foundations",
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "accessibility.visual",
          "option_b_id":  "assessment.accommodations",
          "option_a_label":  "Platform accessibility: Basic visual-only interface",
          "option_b_label":  "Learning activities and exams (fairness and inclusion): Standard core with accommodations on request"
      },
      {
          "code": "Interaction 9",
          "name":  "Required tools alone do not meet every learner\u0027s needs",
          "effects":  {
                          "fairness":  -10
                      },
          "justification":  "Learners have different styles (visual, auditory, reading/writing, kinesthetic) [54], and some need specialised assistive technology. Access to the LMS is not enough. They must also be able to use tools that fit their condition, so the justice question \"does everyone have a fair opportunity to benefit?\" is answered no [26].",
          "assumption":  "Assumes learners needing assistive tools cannot get them from the required tool set alone.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "tools.required",
          "option_b_id":  "accessibility.visual",
          "option_a_label":  "Software, tools and licences: Required tools provided",
          "option_b_label":  "Platform accessibility: Basic visual-only interface"
      },
      {
          "code": "Interaction 10",
          "name":  "Language and accessibility together create inclusion",
          "effects":  {
                          "fairness":  10,
                          "efficiency":  10
                      },
          "justification":  "A platform accessible to learners with disabilities introduces inclusion [53]. The language used must also be understandable to every learner, whether or not they are fluent in Filipino or English. Together the two remove both the sensory and the language barrier.",
          "assumption":  "The workbook writes this rule under the Software option A row. The model applies it whenever both conditions hold, because its stated condition does not mention software.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T5 AI ethics",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "language.auxiliary",
          "option_b_id":  "accessibility.wcag",
          "option_a_label":  "Language of instruction and content: Filipino/English with regional-language support",
          "option_b_label":  "Platform accessibility: WCAG compliant"
      },
      {
          "code": "Interaction 11",
          "name":  "Teacher-localised materials work best with language support",
          "effects":  {
                          "fairness":  5,
                          "efficiency":  10
                      },
          "justification":  "Teachers bring community and indigenous knowledge, and learners can use regional-language glossaries and audio to follow the lesson. This removes the language barrier and improves the quality of education [30].",
          "assumption":  "Assumes teachers have the time and training to localise materials (teacher overload is not a separate indicator in this model).",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T6 Software ethics"
                       ],
          "option_a_id":  "materials.local",
          "option_b_id":  "language.auxiliary",
          "option_a_label":  "Learning materials: DepEd core plus teacher-created local materials",
          "option_b_label":  "Language of instruction and content: Filipino/English with regional-language support"
      },
      {
          "code": "Interaction 12",
          "name":  "Third-party OER depend on a connection",
          "effects":  {
                          "fairness":  -10,
                          "efficiency":  -10
                      },
          "justification":  "Learners without stable internet have limited access to OER that need a connection, so the distribution of opportunities and burdens is unequal [26]. The interactive benefit of OER is lost for the learners who most need alternatives.",
          "assumption":  "Assumes OER are streamed rather than downloadable when connectivity is online-only.",
          "concepts":  [
                           "T2 Ethical frameworks"
                       ],
          "option_a_id":  "materials.oer",
          "option_b_id":  "connectivity.online",
          "option_a_label":  "Learning materials: DepEd core plus third-party or open resources",
          "option_b_label":  "Connectivity model: Online only"
      },
      {
          "code": "Interaction 13",
          "name":  "Disability records need privacy governance",
          "effects":  {
                          "privacy":  15
                      },
          "justification":  "Accommodations on request require learners to declare a disability, so sensitive records such as medical records must be stored and handled properly. Under privacy-by-design (a named officer, informed parental consent, minimisation and retention limits) those records are protected against secondary use, which matters because users may accept terms without understanding them [27].",
          "assumption":  "Assumes accommodation records are covered by the privacy-by-design retention and access rules.",
          "concepts":  [
                           "T3 Privacy and data"
                       ],
          "option_a_id":  "assessment.accommodations",
          "option_b_id":  "privacy_gov.design",
          "option_a_label":  "Learning activities and exams (fairness and inclusion): Standard core with accommodations on request",
          "option_b_label":  "Data privacy governance: Privacy by design with a Data Protection Officer"
      },
      {
          "code": "Interaction 14",
          "name":  "Real-time dashboards mislead when learners are offline",
          "effects":  {
                          "accountability":  -5,
                          "efficiency":  -5
                      },
          "justification":  "Offline learners only upload progress when connected, so a \"real-time\" dashboard shows outdated data. Teachers may trust it and miss struggling learners, which is a false-confidence problem and weakens the transparency the dashboard promises [R29].",
          "assumption":  "Assumes offline learners sync only occasionally, for example once a week at school.",
          "concepts":  [
                           "T2 Ethical frameworks",
                           "T5 AI ethics"
                       ],
          "option_a_id":  "connectivity.cached",
          "option_b_id":  "progress.dashboard",
          "option_a_label":  "Connectivity model: Offline with periodic sync",
          "option_b_label":  "Learner progress reporting: Real-time dashboard with early-warning alerts"
      },
      {
          "code": "Interaction 15",
          "name":  "Every extra tool is another processor of minors\u0027 data",
          "effects":  {
                          "privacy":  -10,
                          "accountability":  -5
                      },
          "justification":  "Every tool is another processor of minors\u0027 data. Without a Data Protection Officer, retention rules or informed consent, the number of tools multiplies the exposure, and DepEd as controller cannot show lawful, accountable processing under RA 10173 [18, 27].",
          "assumption":  "Assumes supplemental tools are provided by outside vendors who collect usage data unless contracts prevent it.",
          "concepts":  [
                           "T3 Privacy and data",
                           "T5 AI ethics"
                       ],
          "option_a_id":  "tools.extended",
          "option_b_id":  "privacy_gov.basic",
          "option_a_label":  "Software, tools and licences: Required and supplemental tools provided",
          "option_b_label":  "Data privacy governance: General consent at enrolment, no privacy officer"
      },
      {
          "code": "Interaction 16",
          "name":  "Monitoring minors needs limits",
          "effects":  {
                          "privacy":  -10,
                          "accountability":  -5
                      },
          "justification":  "Monitoring minors\u0027 messages needs a legitimate purpose, necessity and proportionality [27]. Without privacy governance, monitoring data has no limits on use or retention, so the privacy loss exceeds the monitoring rule alone.",
          "assumption":  "The workbook labels the monitoring option as \"Option C\" in this rule, but the monitoring option is Option B in the conduct list. The model uses B. Assumes monitoring data is retained and could be reused because no retention or access rules exist.",
          "concepts":  [
                           "T3 Privacy and data",
                           "T5 AI ethics"
                       ],
          "option_a_id":  "conduct.monitoring",
          "option_b_id":  "privacy_gov.basic",
          "option_a_label":  "School conduct policies: Written code plus active monitoring and strict sanctions",
          "option_b_label":  "Data privacy governance: General consent at enrolment, no privacy officer"
      },
      {
          "code": "Interaction 17",
          "name":  "Outsourcing both privacy and security dilutes accountability",
          "effects":  {
                          "accountability":  -10,
                          "security":  -5
                      },
          "justification":  "Under the Data Privacy Act the controller stays responsible for its processors [18]. When both privacy and security are outsourced, DepEd depends on two sets of audits, so the accountability gap is larger than either choice alone.",
          "assumption":  "Assumes the two outsourced services are run by different parties with separate audits.",
          "concepts":  [
                           "T3 Privacy and data",
                           "T4 Cybersecurity"
                       ],
          "option_a_id":  "privacy_gov.vendor",
          "option_b_id":  "cybersecurity.outsourced",
          "option_a_label":  "Data privacy governance: Vendors handle privacy under contract",
          "option_b_label":  "Cybersecurity: Outsourced managed security with periodic audits"
      },
      {
          "code": "Interaction 18",
          "name":  "A real-time dashboard concentrates data that basic security cannot protect",
          "effects":  {
                          "security":  -10,
                          "privacy":  -5
                      },
          "justification":  "A real-time dashboard concentrates sensitive learner data and exposes it to teachers and parents. With basic protections only, the confidentiality risk is much higher than either decision alone [28].",
          "assumption":  "Assumes parents and teachers access the dashboard through ordinary accounts.",
          "concepts":  [
                           "T3 Privacy and data",
                           "T4 Cybersecurity"
                       ],
          "option_a_id":  "progress.dashboard",
          "option_b_id":  "cybersecurity.basic",
          "option_a_label":  "Learner progress reporting: Real-time dashboard with early-warning alerts",
          "option_b_label":  "Cybersecurity: Basic protections left to each school or user"
      },
      {
          "code": "Interaction 19",
          "name":  "Online only with learner-owned devices",
          "effects":  {
                          "fairness":  -10
                      },
          "justification":  "Learners without a device and without a connection are excluded twice.",
          "assumption":  "Poorer households have fewer devices and weaker signal.",
          "limitation":  "Overlap between the two groups varies.",
          "option_a_id":  "connectivity.online",
          "option_b_id":  "devices.byod",
          "option_a_label":  "Connectivity model: Online only",
          "option_b_label":  "Gadgets and devices: Learners use their own devices"
      },
      {
          "code": "Interaction 20",
          "name":  "Live sessions on online-only access",
          "effects":  {
                          "fairness":  -5
                      },
          "justification":  "Fixed live sessions on a connection-only platform shut out learners with weak signal or shared devices.",
          "assumption":  "Live sessions need steady bandwidth at set times.",
          "limitation":  "Bandwidth needs depend on the tools used.",
          "option_a_id":  "interaction.sync",
          "option_b_id":  "connectivity.online",
          "option_a_label":  "Student-teacher interaction: Live (synchronous) sessions",
          "option_b_label":  "Connectivity model: Online only"
      },
      {
          "code": "Interaction 21",
          "name":  "Regional content works best offline",
          "effects":  {
                          "fairness":  5
                      },
          "justification":  "Localised, cached content reaches learners who are both language minorities and poorly connected.",
          "assumption":  "Both groups overlap in remote areas.",
          "limitation":  "Overlap varies.",
          "option_a_id":  "language.regional",
          "option_b_id":  "connectivity.cached",
          "option_a_label":  "Language of instruction and content: Localised content in regional languages",
          "option_b_label":  "Connectivity model: Offline with periodic sync"
      },
      {
          "code": "Interaction 22",
          "name":  "Live sessions without technical help",
          "effects":  {
                          "efficiency":  -10,
                          "fairness":  -5
                      },
          "justification":  "A failed login or dropped connection in a live session has no quick fix, so the lesson is lost for the learners least able to recover.",
          "assumption":  "Live sessions have fixed times and cannot be repeated.",
          "limitation":  "Failure rates depend on devices and connections.",
          "option_a_id":  "interaction.sync",
          "option_b_id":  "training.none",
          "option_a_label":  "Student-teacher interaction: Live (synchronous) sessions",
          "option_b_label":  "Learners and teachers training: No dedicated training or tutorials"
      },
      {
          "code": "Interaction 23",
          "name":  "Tutoring with a progress dashboard",
          "effects":  {
                          "efficiency":  5
                      },
          "justification":  "Early-warning alerts tell tutors who needs help, so tiered support reaches the right learners sooner.",
          "assumption":  "Alerts are acted on in a timely way.",
          "limitation":  "Alert quality is not modelled.",
          "option_a_id":  "tutoring.tiered",
          "option_b_id":  "progress.dashboard",
          "option_a_label":  "Tutoring and one-on-one academic support: One-on-one tutoring for learners with the greatest need, with progress tracked",
          "option_b_label":  "Learner progress reporting: Real-time dashboard with early-warning alerts"
      }
  ],
  "team": [
    {
      "name": "Raenalyn Gabrielle Biagtan",
      "role_title": "",
      "contribution": "Prototyped the scoring model in Excel, formulating and refining decision variables, consequence scores, weights, interactions, assumptions, and supporting evidence, to serve as the foundation for the web simulator."
    },
    {
      "name": "Michael Ross Buela",
      "role_title": "",
      "contribution": "Conducted manual testing of the simulator's functionality, decision options, score calculations, preset selections, and reset functionality. Reviewed the application for potential security issues, exposed sensitive information, and unsafe client-side practices."
    },
    {
      "name": "Lyle Camus",
      "role_title": "",
      "contribution": "Developed the website (page structure, navigation, styling and the interactive simulator, model explanation, AI use, team and references pages), reviewed and corrected the References page (completed missing citations and simplified the [Rnn] reference markers to numbers), set the base score to 50, and revised the scoring method to normalize each indicator to its own best and worst possible range, then updated the simulator and How it works page to match"
    },
    {
      "name": "Sunrise Galan",
      "role_title": "",
      "contribution": "Prototyped the scoring model in Excel, formulating and refining decision variables, consequence scores, weights, interactions, assumptions, and supporting evidence, to serve as the foundation for the web simulator; Updated the web simulator UI (scrollable decision panel, score change indicators, preset best for consequences buttons, interactions, and disclosures)"
    },
    {
      "name": "Cayle Sam Panganiban",
      "role_title": "",
      "contribution": "Prototyped the scoring model in Excel, formulating and refining decision variables, consequence scores, weights, interactions, assumptions, and supporting evidence, to serve as the foundation for the web simulator."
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
        "purpose": "Drafting scenario content, indicator and option wording containing 6 starter decisions (expanded by the group with 21 additional decisions variables).",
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
