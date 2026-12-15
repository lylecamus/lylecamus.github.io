/* Consequences scoring sheet (Ethics Across Borders): scores per option on the six indicators, in the order of SIM_DATA.indicators. A blank cell in the sheet is stored as 0. */
window.SCORE_SHEET = {
 "groups": [
  {
   "title": "1. Access & Technology",
   "variables": [
    {
     "name": "Gadgets / Devices",
     "options": [
      {
       "id": "A",
       "label": "Own device (BYOD)",
       "scores": [
        -15,
        0,
        5,
        0,
        -10,
        15
       ]
      },
      {
       "id": "B",
       "label": "DepEd-issued device",
       "scores": [
        15,
        0,
        -10,
        0,
        10,
        15
       ]
      }
     ]
    },
    {
     "name": "Connectivity",
     "options": [
      {
       "id": "A",
       "label": "Online only",
       "scores": [
        -15,
        0,
        10,
        0,
        0,
        15
       ]
      },
      {
       "id": "B",
       "label": "Offline cached",
       "scores": [
        15,
        0,
        15,
        0,
        0,
        15
       ]
      }
     ]
    },
    {
     "name": "Platform Accessibility",
     "options": [
      {
       "id": "A",
       "label": "Basic visual-only",
       "scores": [
        -15,
        -10,
        5,
        0,
        0,
        -5
       ]
      },
      {
       "id": "B",
       "label": "Partial accessibility, phased",
       "scores": [
        5,
        5,
        -5,
        0,
        0,
        5
       ]
      },
      {
       "id": "C",
       "label": "WCAG compliant",
       "scores": [
        15,
        10,
        -5,
        0,
        0,
        5
       ]
      }
     ]
    },
    {
     "name": "Software / Tools / Licenses / IP",
     "options": [
      {
       "id": "A",
       "label": "Required tools provided",
       "scores": [
        5,
        5,
        5,
        10,
        10,
        10
       ]
      },
      {
       "id": "B",
       "label": "Required plus supplemental tools",
       "scores": [
        15,
        -5,
        -10,
        -15,
        -10,
        15
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "2. Content & Pedagogy",
   "variables": [
    {
     "name": "Language of Instruction",
     "options": [
      {
       "id": "A",
       "label": "Single national language",
       "scores": [
        -15,
        15,
        15,
        15,
        10,
        5
       ]
      },
      {
       "id": "B",
       "label": "Regional-language content",
       "scores": [
        10,
        -5,
        -10,
        -5,
        -10,
        -10
       ]
      },
      {
       "id": "C",
       "label": "Filipino/English plus regional support",
       "scores": [
        15,
        15,
        5,
        15,
        10,
        10
       ]
      }
     ]
    },
    {
     "name": "Learning Materials",
     "options": [
      {
       "id": "A",
       "label": "DepEd-issued only",
       "scores": [
        -5,
        15,
        10,
        15,
        15,
        10
       ]
      },
      {
       "id": "B",
       "label": "DepEd plus teacher-created",
       "scores": [
        10,
        10,
        -5,
        -5,
        -5,
        15
       ]
      },
      {
       "id": "C",
       "label": "DepEd plus third-party/OER",
       "scores": [
        -5,
        -10,
        -15,
        -15,
        -10,
        10
       ]
      }
     ]
    },
    {
     "name": "Student-Teacher Interaction",
     "options": [
      {
       "id": "A",
       "label": "Synchronous sessions",
       "scores": [
        -10,
        0,
        -15,
        -10,
        10,
        15
       ]
      },
      {
       "id": "B",
       "label": "Discussion boards (async)",
       "scores": [
        10,
        0,
        10,
        5,
        10,
        10
       ]
      }
     ]
    },
    {
     "name": "Learning Activities / Exams",
     "options": [
      {
       "id": "A",
       "label": "Standardised, no provisions",
       "scores": [
        -15,
        -15,
        10,
        10,
        0,
        -10
       ]
      },
      {
       "id": "B",
       "label": "Standardised plus accommodations",
       "scores": [
        5,
        10,
        5,
        -10,
        0,
        10
       ]
      },
      {
       "id": "C",
       "label": "Differentiated / flexible assessment",
       "scores": [
        15,
        15,
        -15,
        15,
        0,
        15
       ]
      }
     ]
    },
    {
     "name": "Grading & Honors",
     "options": [
      {
       "id": "A",
       "label": "Teacher-determined grades",
       "scores": [
        20,
        0,
        0,
        0,
        0,
        10
       ]
      },
      {
       "id": "B",
       "label": "Fully automated grading",
       "scores": [
        0,
        -10,
        0,
        0,
        0,
        -10
       ]
      },
      {
       "id": "C",
       "label": "AI-assisted with teacher validation",
       "scores": [
        0,
        0,
        -5,
        0,
        0,
        15
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "3. Capacity & Support",
   "variables": [
    {
     "name": "Training",
     "options": [
      {
       "id": "A",
       "label": "No dedicated training",
       "scores": [
        -10,
        5,
        5,
        -5,
        -5,
        -10
       ]
      },
      {
       "id": "B",
       "label": "Video tutorials / links",
       "scores": [
        -5,
        0,
        -5,
        0,
        0,
        5
       ]
      },
      {
       "id": "C",
       "label": "Live orientation plus videos",
       "scores": [
        10,
        -5,
        -5,
        5,
        5,
        10
       ]
      }
     ]
    },
    {
     "name": "Technical Support",
     "options": [
      {
       "id": "A",
       "label": "Per school plus built-in guide",
       "scores": [
        5,
        5,
        0,
        0,
        5,
        5
       ]
      },
      {
       "id": "B",
       "label": "Per region plus mandatory training",
       "scores": [
        -5,
        10,
        -5,
        0,
        10,
        0
       ]
      },
      {
       "id": "C",
       "label": "Email on request only",
       "scores": [
        -10,
        0,
        5,
        0,
        -5,
        -10
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "4. Student Wellbeing",
   "variables": [
    {
     "name": "Mental Health / Counseling",
     "options": [
      {
       "id": "A",
       "label": "Registered guidance counselor",
       "scores": [
        20,
        0,
        15,
        10,
        15,
        20
       ]
      },
      {
       "id": "B",
       "label": "Counselor Associate plus referrals",
       "scores": [
        -15,
        0,
        0,
        0,
        0,
        5
       ]
      },
      {
       "id": "C",
       "label": "Hotline list only",
       "scores": [
        -15,
        0,
        0,
        0,
        -15,
        -15
       ]
      }
     ]
    },
    {
     "name": "Scholarship / Financial Aid",
     "options": [
      {
       "id": "A",
       "label": "Direct aid",
       "scores": [
        20,
        10,
        -5,
        0,
        0,
        20
       ]
      },
      {
       "id": "B",
       "label": "Voucher / scholarship",
       "scores": [
        10,
        20,
        0,
        5,
        0,
        15
       ]
      },
      {
       "id": "C",
       "label": "No assistance",
       "scores": [
        -15,
        0,
        0,
        0,
        0,
        -10
       ]
      }
     ]
    },
    {
     "name": "Emergency Access",
     "options": [
      {
       "id": "A",
       "label": "No formal arrangement",
       "scores": [
        -10,
        -5,
        0,
        0,
        -15,
        -15
       ]
      },
      {
       "id": "B",
       "label": "Partner onsite hubs",
       "scores": [
        20,
        20,
        0,
        0,
        15,
        20
       ]
      }
     ]
    },
    {
     "name": "Tutoring",
     "options": [
      {
       "id": "A",
       "label": "No tutoring (label assumed)",
       "scores": [
        -15,
        0,
        0,
        0,
        5,
        -10
       ]
      },
      {
       "id": "B",
       "label": "Free school-organised tutoring",
       "scores": [
        15,
        0,
        -5,
        0,
        10,
        15
       ]
      },
      {
       "id": "C",
       "label": "One-on-one for greatest need",
       "scores": [
        20,
        0,
        0,
        -10,
        0,
        20
       ]
      }
     ]
    },
    {
     "name": "Extra-Curricular",
     "options": [
      {
       "id": "A",
       "label": "Monthly enrichment",
       "scores": [
        10,
        10,
        0,
        0,
        0,
        15
       ]
      },
      {
       "id": "B",
       "label": "Clubs / organizations",
       "scores": [
        15,
        0,
        0,
        5,
        10,
        15
       ]
      },
      {
       "id": "C",
       "label": "No other programs",
       "scores": [
        -15,
        0,
        15,
        10,
        0,
        -15
       ]
      }
     ]
    },
    {
     "name": "Conduct Policies",
     "options": [
      {
       "id": "A",
       "label": "General reminders only",
       "scores": [
        -5,
        -10,
        0,
        0,
        -15,
        -10
       ]
      },
      {
       "id": "B",
       "label": "Written code plus monitoring",
       "scores": [
        0,
        0,
        -10,
        -15,
        20,
        0
       ]
      },
      {
       "id": "C",
       "label": "None",
       "scores": [
        -15,
        -15,
        0,
        10,
        -20,
        -15
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "5. Learner Data",
   "variables": [
    {
     "name": "Learners' Progress",
     "options": [
      {
       "id": "A",
       "label": "Real-time dashboard",
       "scores": [
        5,
        5,
        -5,
        -5,
        -5,
        5
       ]
      },
      {
       "id": "B",
       "label": "Periodic reports plus check-ins",
       "scores": [
        0,
        5,
        0,
        0,
        0,
        5
       ]
      },
      {
       "id": "C",
       "label": "Teacher-only records",
       "scores": [
        -5,
        -5,
        5,
        5,
        5,
        -5
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "6. Governance",
   "variables": [
    {
     "name": "Management",
     "options": [
      {
       "id": "A",
       "label": "Centralized DepEd",
       "scores": [
        -5,
        5,
        5,
        5,
        5,
        0
       ]
      },
      {
       "id": "B",
       "label": "Shared DepEd/local",
       "scores": [
        5,
        5,
        -5,
        -5,
        -5,
        0
       ]
      },
      {
       "id": "C",
       "label": "Public-private partnership",
       "scores": [
        -5,
        -5,
        5,
        -10,
        -5,
        5
       ]
      }
     ]
    },
    {
     "name": "Data Privacy Governance",
     "options": [
      {
       "id": "A",
       "label": "General consent, no DPO",
       "scores": [
        0,
        -10,
        0,
        -15,
        -10,
        5
       ]
      },
      {
       "id": "B",
       "label": "Privacy-by-design",
       "scores": [
        0,
        15,
        0,
        15,
        10,
        -5
       ]
      },
      {
       "id": "C",
       "label": "Vendor-handled under contract",
       "scores": [
        0,
        -10,
        0,
        -5,
        -10,
        5
       ]
      }
     ]
    },
    {
     "name": "Cybersecurity",
     "options": [
      {
       "id": "A",
       "label": "Basic protections",
       "scores": [
        0,
        -10,
        0,
        0,
        -15,
        -5
       ]
      },
      {
       "id": "B",
       "label": "Centralised security baseline",
       "scores": [
        -5,
        10,
        -5,
        0,
        15,
        5
       ]
      },
      {
       "id": "C",
       "label": "Outsourced managed security",
       "scores": [
        0,
        -5,
        5,
        -5,
        10,
        5
       ]
      }
     ]
    }
   ]
  }
 ]
};
