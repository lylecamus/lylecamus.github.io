import csv
D=[("1. Access & Technology","Gadgets / Devices",[("A","Own device (BYOD)",[-15,0,5,0,-10,15]),("B","DepEd-issued device",[15,0,-10,0,10,15])]),
("1. Access & Technology","Connectivity",[("A","Online only",[-15,0,10,0,0,15]),("B","Offline cached",[15,0,15,0,0,15])]),
("1. Access & Technology","Platform Accessibility",[("A","Basic visual-only",[-15,-10,5,0,0,-5]),("B","Partial accessibility, phased",[5,5,-5,0,0,5]),("C","WCAG compliant",[15,10,-5,0,0,5])]),
("1. Access & Technology","Software / Tools / Licenses / IP",[("A","Required tools provided",[5,5,5,10,10,10]),("B","Required plus supplemental tools",[15,-5,-10,-15,-10,15])]),
("2. Content & Pedagogy","Language of Instruction",[("A","Single national language",[-15,15,15,15,10,5]),("B","Regional-language content",[10,-5,-10,-5,-10,-10]),("C","Filipino/English plus regional support",[15,15,5,15,10,10])]),
("2. Content & Pedagogy","Learning Materials",[("A","DepEd-issued only",[-5,15,10,15,15,10]),("B","DepEd plus teacher-created",[10,10,-5,-5,-5,15]),("C","DepEd plus third-party/OER",[-5,-10,-15,-15,-10,10])]),
("2. Content & Pedagogy","Student-Teacher Interaction",[("A","Synchronous sessions",[-10,0,-15,-10,10,15]),("B","Discussion boards (async)",[10,0,10,5,10,10])]),
("2. Content & Pedagogy","Learning Activities / Exams",[("A","Standardised, no provisions",[-15,-15,10,10,0,-10]),("B","Standardised plus accommodations",[5,10,5,-10,0,10]),("C","Differentiated / flexible assessment",[15,15,-15,15,0,15])]),
("2. Content & Pedagogy","Grading & Honors",[("A","Teacher-determined grades",[20,0,0,0,0,10]),("B","Fully automated grading",[0,-10,0,0,0,-10]),("C","AI-assisted with teacher validation",[0,0,-5,0,0,15])]),
("3. Capacity & Support","Training",[("A","No dedicated training",[-10,5,5,-5,-5,-10]),("B","Video tutorials / links",[-5,0,-5,0,0,5]),("C","Live orientation plus videos",[10,-5,-5,5,5,10])]),
("3. Capacity & Support","Technical Support",[("A","Per school plus built-in guide",[5,5,0,0,5,5]),("B","Per region plus mandatory training",[-5,10,-5,0,10,0]),("C","Email on request only",[-10,0,5,0,-5,-10])]),
("4. Student Wellbeing","Mental Health / Counseling",[("A","Registered guidance counselor",[20,0,15,10,15,20]),("B","Counselor Associate plus referrals",[-15,0,0,0,0,5]),("C","Hotline list only",[-15,0,0,0,-15,-15])]),
("4. Student Wellbeing","Scholarship / Financial Aid",[("A","Direct aid",[20,10,-5,0,0,20]),("B","Voucher / scholarship",[10,20,0,5,0,15]),("C","No assistance",[-15,0,0,0,0,-10])]),
("4. Student Wellbeing","Emergency Access",[("A","No formal arrangement",[-10,-5,0,0,-15,-15]),("B","Partner onsite hubs",[20,20,0,0,15,20])]),
("4. Student Wellbeing","Tutoring",[("A","No tutoring (label assumed)",[-15,0,0,0,5,-10]),("B","Free school-organised tutoring",[15,0,-5,0,10,15]),("C","One-on-one for greatest need",[20,0,0,-10,0,20])]),
("4. Student Wellbeing","Extra-Curricular",[("A","Monthly enrichment",[10,10,0,0,0,15]),("B","Clubs / organizations",[15,0,0,5,10,15]),("C","No other programs",[-15,0,15,10,0,-15])]),
("4. Student Wellbeing","Conduct Policies",[("A","General reminders only",[-5,-10,0,0,-15,-10]),("B","Written code plus monitoring",[0,0,-10,-15,20,0]),("C","None",[-15,-15,0,10,-20,-15])]),
("5. Learner Data","Learners' Progress",[("A","Real-time dashboard",[5,5,-5,-5,-5,5]),("B","Periodic reports plus check-ins",[0,5,0,0,0,5]),("C","Teacher-only records",[-5,-5,5,5,5,-5])]),
("6. Governance","Management",[("A","Centralized DepEd",[-5,5,5,5,5,0]),("B","Shared DepEd/local",[5,5,-5,-5,-5,0]),("C","Public-private partnership",[-5,-5,5,-10,-5,5])]),
("6. Governance","Data Privacy Governance",[("A","General consent, no DPO",[0,-10,0,-15,-10,5]),("B","Privacy-by-design",[0,15,0,15,10,-5]),("C","Vendor-handled under contract",[0,-10,0,-5,-10,5])]),
("6. Governance","Cybersecurity",[("A","Basic protections",[0,-10,0,0,-15,-5]),("B","Centralised security baseline",[-5,10,-5,0,15,5]),("C","Outsourced managed security",[0,-5,5,-5,10,5])])]
H=["Category","Decision variable","Option","Description","Equity","Governance","Energy/E-waste","Data privacy","Child safety","Learning","Total","Best"]
tot=0
with open("ethics_scores_summary.csv","w",newline="") as f:
    w=csv.writer(f);w.writerow(H)
    for c,v,opts in D:
        m=max(sum(s) for _,_,s in opts)
        for o,d,s in opts:
            t=sum(s);b="YES" if t==m else ""
            if b:tot+=t
            w.writerow([c,v,o,d,*s,t,b])
    w.writerow([]);w.writerow(["Package total of best options",*[""]*9,tot])
print(tot)
