/* =====================================================================
   LAB CONTENT FILE
   Everything the website shows lives here. Edit this file to update
   publications, people, news and openings. No build step is needed:
   save, commit, push, and GitHub Pages republishes the site.

   Topic tags used on publications:
     genome  = 3D genome & chromatin
     search  = protein-DNA recognition & target search
     protein = protein design, folding, IDPs & aggregation
     methods = models, algorithms, force fields
     other   = collaborations outside the core themes
   ===================================================================== */
window.LAB = {

  site: {
    name: "Bhattacherjee Group @ JNU",
    tagline: "Computational Molecular Biophysics",
    institute: "School of Computational & Integrative Sciences, Jawaharlal Nehru University",
    city: "New Delhi 110067, India",
    office: "Office No. 35, Ground Floor, SCIS, JNU",
    email: "arnab@jnu.ac.in",
    scholar: "https://scholar.google.com/citations?user=GeJQJu0AAAAJ&hl=en",
    orcid: "",     // paste your ORCID URL here
    github: "https://github.com/arnabbhattacherjee-lab",
    twitter: ""    // paste an X / Bluesky / LinkedIn URL here
  },

  pi: {
    name: "Arnab Bhattacherjee",
    role: "Associate Professor",
    photo: "assets/img/people/arnab.jpg",
    bio: [
      "Arnab Bhattacherjee leads a research group at the interface of theoretical biophysics, molecular simulation and genome biology. The group builds multiscale physical and AI-integrated models that connect Hi-C and Micro-C data with nucleosome dynamics and protein–DNA interactions.",
      "Arnab earned a PhD in Chemistry from the University of Delhi (2010) with Prof. Parbati Biswas, working on the statistical theory of designing evolutionarily fit protein sequences. Postdoctoral work followed in the Theoretical Physics Division at Lund University (2011–2013) and at the Weizmann Institute of Science (2013–2014). After a year as DST INSPIRE Faculty at IIIT Delhi, Arnab joined JNU in 2015 and has been Associate Professor since 2020."
    ],
    career: [
      ["2020–", "Associate Professor, SCIS, Jawaharlal Nehru University"],
      ["2015–2020", "Assistant Professor, SCIS, Jawaharlal Nehru University"],
      ["2014–2015", "Assistant Professor & DST INSPIRE Faculty, IIIT Delhi"],
      ["2013–2014", "Postdoctoral Fellow, Weizmann Institute of Science, Israel"],
      ["2011–2013", "Postdoctoral Fellow, Theoretical Physics, Lund University, Sweden"],
      ["2010", "PhD, Department of Chemistry, University of Delhi"]
    ],
    honours: [
      ["2023", "CRSI Young Scientist Award, Chemical Research Society of India"],
      ["2022", "INSA Medal for Young Scientists"],
      ["2022", "Humboldt Research Fellowship for Experienced Researchers"],
      ["2020–2023", "Associate, Indian Academy of Sciences"],
      ["2019", "IUSSTF Award for the Indo-US Symposium on multiscale simulation"],
      ["2017", "DBT incentive award for publications"],
      ["2013", "DST INSPIRE Faculty Award"],
      ["2011–2013", "Royal Swedish Physiographic Society postdoctoral fellowship"]
    ],
    service: "Review Editor, Frontiers in Physics, Frontiers in Physiology and Frontiers in Molecular Biosciences. Reviewer for Nucleic Acids Research, J. Phys. Chem. Lett., Biophysical Journal, Advanced Science, Soft Matter and others."
  },

  /* ---------------- PEOPLE ----------------
     photo: leave "" to show initials, or give a path like
     "assets/img/people/rahul.jpg"                           */
  // group: "phd" or "msc" (M.Sc/Project students)
  people: [
    { group: "phd", name: "Rahul Mittal", role: "PhD scholar (thesis submitted)", from: "M.Sc. Physics, IIT Mandi",
      topic: "Experimentally informed polymer models of high-resolution genome organisation", photo: "" },
    { group: "phd", name: "Kavana Priyadarshini K.", role: "PhD scholar", from: "M.Sc. Computational Biology, SCIS, JNU",
      topic: "Graph and entropy measures of chromatin structure from Hi-C", photo: "" },
    { group: "phd", name: "Shrawan Kumar Choudhary", role: "PhD scholar", from: "M.Sc. Biotechnology, IIT Bombay",
      topic: "DNA shape, mechanics and rotation-coupled sliding of DNA-binding proteins", photo: "" },
    { group: "phd", name: "Gargi Gautam", role: "PhD scholar", from: "M.Sc. Microbiology, Central University of Rajasthan",
      topic: "Energy landscapes of DNA and chromatin", photo: "" },
    { group: "phd", name: "Souraj Das", role: "PhD scholar", from: "M.Sc. Integrative Sciences, SCIS, JNU",
      topic: "3D genome connectivity across cellular differentiation", photo: "" },
    { group: "phd", name: "Trisha Majumdar", role: "PhD scholar", from: "M.Sc. Integrative Sciences, SCIS, JNU",
      topic: "", photo: "" },
    { group: "msc", name: "Aruneet Binu", role: "M.Sc. dissertation student", from: "SCIS, JNU",
      topic: "Nonlinear dynamical signatures of DNA lesions", photo: "" }
  ],

  alumni: [
    { name: "Anupam Mondal", was: "PhD 2022", now: "Assistant Professor, SMST, IIT Kharagpur (postdocs at Rice University and Texas A&M)" },
    { name: "Pinki Dey", was: "PhD 2019", now: "Faculty, Torrens University, Australia" },
    { name: "Sujeet Kumar Mishra", was: "PhD 2024", now: "Postdoctoral Fellow, Weizmann Institute of Science, Israel" },
    { name: "Sangeeta", was: "PhD 2025", now: "NPDF Fellow, IIT Delhi; earlier faculty, Hindu College, University of Delhi" },
    { name: "Venkataramana Inamdi", was: "Postdoc", now: "IIT Madras" },
    { name: "Pravin Kumar", was: "Group member", now: "Assistant Professor, UPES, Dehradun" },
    { name: "Siddhant Bhardwaj", was: "M.Sc.", now: "PhD, MBU, IISc Bangalore" },
    { name: "Manas Joshi", was: "Project student", now: "PhD, Boston College, USA" },
    { name: "Shiv Rekhi", was: "Project student", now: "PhD, Texas A&M University, USA" },
    { name: "Sakshi Khawal", was: "Project student", now: "PhD, Université Côte d'Azur, France" },
    { name: "Alok Anand", was: "M.Sc.", now: "PhD, IIIT Delhi" },
    { name: "Subhankar Sarkar", was: "M.Sc.", now: "PhD, IIT Delhi" },
    { name: "Prasant Chidelia", was: "Project student (IIT Delhi)", now: "Microsoft" }
  ],

  /* ---------------- NEWS ----------------
     date: "YYYY-MM" or "YYYY-MM-DD". Newest first is not required;
     the site sorts by date.                                      */
  news: [
    { date: "2026-11-29", kind: "Grant", text: "The lab has received a new grant from ANRF under the MAHA AI programme for AI-driven modelling of chromatin. Two postdoctoral positions are open.", link: "join.html#postdoc" },
    { date: "2026-11-28", kind: "Award", text: "Souraj Das won the JCTC Best Poster Award and Aruneet Binu the JPCB Best Poster Award at the SCIS Silver Jubilee Symposium, JNU." },
    { date: "2026-11-10", kind: "Talk", text: "Arnab spoke on “From Contacts to Chromosome Architecture: Physical Readouts of Genome Folding” at the Integrative Modelling in Biophysics webinar." },
    { date: "2026-10-07", kind: "Talk", text: "Invited talk at Biophysics Today 2.0, Bose Institute, Kolkata." },
    { date: "2026-03", kind: "Paper", text: "Our experimentally informed polymer model of high-resolution genomic loci is out in Nature Communications.", link: "publications.html" },
    { date: "2026-02", kind: "Paper", text: "Spectral graph entropy of chromatin: a von Neumann framework for Hi-C, in J. Phys. Chem. B." },
    { date: "2026-01-08", kind: "Talk", text: "“From Diffusion to Decision: Protein–DNA Recognition Across Scales” at the Saha Institute of Nuclear Physics." },
    { date: "2025-12", kind: "Talk", text: "Invited lecture at TCS-2025, IIT Bombay." },
    { date: "2025-03-09", kind: "Award", text: "Kavana Priyadarshini K. won a Best Poster Award at the 47th Indian Biophysical Society Meeting, IIT Madras." },
    { date: "2025", kind: "Alumni", text: "Anupam Mondal joined IIT Kharagpur as Assistant Professor, and Pinki Dey joined the faculty of Torrens University, Australia." },
    { date: "2025", kind: "PhD", text: "Sangeeta, a Prime Minister's Research Fellow, was awarded the PhD for work on protein transport along DNA." },
    { date: "2024-07", kind: "Paper", text: "How DNA shape deformation tunes the speed and specificity of protein recognition, in JACS Au." },
    { date: "2024", kind: "PhD", text: "Sujeet Kumar Mishra was awarded the PhD (dual programme with Heidelberg University)." },
    { date: "2023-02", kind: "Award", text: "Arnab received the CRSI Young Scientist Award at the 30th CRSI-NSC meeting." },
    { date: "2022", kind: "Award", text: "Arnab received the INSA Medal for Young Scientists and a Humboldt Research Fellowship for Experienced Researchers." }
  ],

  /* ---------------- PUBLICATIONS ----------------
     * marks the corresponding author in the CV; here "corr: true".
     note: optional highlight shown as a badge.
     doi:  optional, e.g. "10.1038/s41467-026-xxxxx"             */
  pubs: [
    { y: 2026, t: "DNA Mechanics Encodes the Functional Identity of Bound Proteins", a: "S. K. Choudhary, A. Bhattacherjee*", j: "ChemPhysChem", v: "27, e70632", tags: ["search"] },
    { y: 2026, t: "Multiscale Energy Landscapes of DNA and Chromatin: From Base-Pair Dynamics to Genome Organization", a: "G. Gautam, A. Bhattacherjee*", j: "Book chapter, Energy Landscapes of Nucleic Acid Folding and Assembly (ACS)", v: "", doi: "10.1021/bk-2026-1533.ch005", tags: ["genome"] },
    { y: 2026, t: "An experimentally-informed polymer model reveals high resolution organization of genomic loci", a: "R. Mittal, D. Heermann, A. Bhattacherjee*", j: "Nature Communications", v: "17, 2338", tags: ["genome", "methods"], note: "Featured" },
    { y: 2026, t: "Spectral Graph Entropy of Chromatin: A von Neumann Framework for Multiscale Polymer Organization from Hi-C", a: "K. P. Keshava, D. Heermann, A. Bhattacherjee*", j: "J. Phys. Chem. B", v: "130, 2699–2709", tags: ["genome", "methods"] },
    { y: 2026, t: "Shape-Aware Diffusivity of DNA Binding Proteins Undergoing Rotation-Coupled Sliding Dynamics along DNA", a: "S. K. Choudhary, K. P. Keshava, A. Bhattacherjee*", j: "J. Phys. Chem. B", v: "130, 1157–1166", tags: ["search"] },
    { y: 2025, t: "Modeling Facilitated Diffusion of Proteins in Crowded Environment", a: "S. K. Choudhary, Sangeeta, P. Dey, A. Bhattacherjee*", j: "Subcellular Biochemistry (Springer Nature)", v: "109, 499–529", tags: ["search"] },
    { y: 2024, t: "Role of shape deformation of DNA binding sites in regulating the efficiency and specificity in their recognition by DNA binding proteins", a: "Sangeeta, S. K. Mishra, A. Bhattacherjee*", j: "JACS Au", v: "4, 2640–2655", tags: ["search"] },
    { y: 2024, t: "Nick Induced Dynamics in Supercoiled DNA Facilitates Protein Target Search Process", a: "Sangeeta, A. Bhattacherjee*", j: "J. Phys. Chem. B", v: "128, 8246–8258", tags: ["search"] },
    { y: 2024, t: "The Role of Nucleotide Opening Dynamics in Facilitated Target Search by DNA-Repair Proteins", a: "S. K. Mishra, Sangeeta, D. W. Heermann, A. Bhattacherjee*", j: "BBA – Gene Regulatory Mechanisms", v: "1867, 195026", tags: ["search"] },
    { y: 2024, t: "Unusual weak and delayed GTPase activity of FtsZ from human pathogenic bacteria Helicobacter pylori", a: "S. K. Gurung, Sangeeta, P. Dubey, F. Akhtar, A. Saha, A. Bhattacherjee*, S. K. Dhar*", j: "The Journal of Biochemistry", v: "175, 405–417", tags: ["other"] },
    { y: 2023, t: "How Do Nucleosome Dynamics Regulate Protein Search on DNA?", a: "S. K. Mishra, A. Bhattacherjee*", j: "J. Phys. Chem. B", v: "127, 5702–5717", tags: ["search", "genome"] },
    { y: 2023, t: "Understanding the Target Search by Multiple Transcription Factors on Nucleosomal DNA", a: "S. K. Mishra, A. Bhattacherjee*", j: "ChemPhysChem", v: "24, e202200644", tags: ["search", "genome"] },
    { y: 2023, t: "Interdomain crosstalk in human RPA regulates kinetics and thermodynamics of its binding to ssDNA", a: "Sangeeta, A. Bhattacherjee*", j: "PLOS One", v: "18, e0278396", tags: ["protein", "search"] },
    { y: 2022, t: "Torsional behaviour of supercoiled DNA regulates recognition of architectural protein Fis on minicircle DNA", a: "A. Mondal, Sangeeta, A. Bhattacherjee*", j: "Nucleic Acids Research", v: "50, 6671–6686", tags: ["search"] },
    { y: 2022, t: "Understanding Protein Diffusion on Force Induced Stretched DNA Conformation", a: "A. Mondal, A. Bhattacherjee*", j: "Frontiers in Molecular Biosciences", v: "9, 953689", tags: ["search"] },
    { y: 2022, t: "Nucleosome breathing facilitates cooperative binding of pluripotency factors Sox2 and Oct4 to DNA", a: "A. Mondal, S. K. Mishra, A. Bhattacherjee*", j: "Biophysical Journal", v: "121, 4526–4542", tags: ["genome", "search"] },
    { y: 2022, t: "Superstructure Detection in Nucleosome Distribution Shows Common Pattern within a Chromosome and within the Genome", a: "S. K. Mishra, K. Li, S. Brauburger, A. Bhattacherjee, N. N. Oiwa, D. Heermann", j: "Life", v: "12, 541", tags: ["genome"] },
    { y: 2021, t: "Kinetic Origin of Nucleosome Invasion by Pioneer Transcription Factors", a: "A. Mondal, S. Mishra, A. Bhattacherjee*", j: "Biophysical Journal", v: "120, 5219–5230", tags: ["genome", "search"] },
    { y: 2020, t: "Mechanism of Dynamic Binding of Replication Protein A to ssDNA", a: "A. Mondal, A. Bhattacherjee*", j: "J. Chem. Inf. Model.", v: "60, 5057–5069", tags: ["protein", "search"] },
    { y: 2020, t: "BCG Vaccination Policy and Preventive Chloroquine Usage: Do They Have an Impact on COVID-19 Pandemic?", a: "A. Sharma, S. K. Sharma, Y. Shi, G. Melino, A. Bhattacherjee*, G. Das", j: "Cell Death & Disease", v: "11, 516", tags: ["other"] },
    { y: 2020, t: "Molecular Dynamics Simulations and Biochemical Characterization of Pf14-3-3 and PfCDPK1 Interaction Towards its Role in Growth of Human Malaria Parasite", a: "R. Jain, P. Dey, S. Gupta, S. Pati, A. Bhattacherjee, M. Munde, S. Singh", j: "Biochemical Journal", v: "477, 2153–2177", tags: ["other"] },
    { y: 2020, t: "Structural Basis of Enhanced Facilitated Diffusion of DNA Binding Proteins in Crowded Cellular Milieu", a: "P. Dey, A. Bhattacherjee*", j: "Biophysical Journal", v: "118, 505–517", tags: ["search"] },
    { y: 2019, t: "Facilitated Diffusion of DNA Repair Proteins in Crowded Cellular Environment – A Case Study with Human Uracil DNA Glycosylase", a: "P. Dey, A. Bhattacherjee*", j: "J. Phys. Chem. B", v: "123, 10354–10364", tags: ["search"] },
    { y: 2019, t: "Disparity in Anomalous Diffusion of Proteins Searching for their Target DNA Sites in a Crowded Medium is Controlled by Size, Shape and Mobility of Macromolecular Crowders", a: "P. Dey, A. Bhattacherjee*", j: "Soft Matter", v: "15, 1960", tags: ["search"], note: "Cover article" },
    { y: 2018, t: "Role of Macromolecular Crowding on the Intracellular Diffusion of DNA Binding Proteins", a: "P. Dey, A. Bhattacherjee*", j: "Scientific Reports", v: "8, 844", tags: ["search"] },
    { y: 2017, t: "Understanding the Role of DNA Topology in Target Search Dynamics of Proteins", a: "A. Mondal, A. Bhattacherjee*", j: "J. Phys. Chem. B", v: "121, 9372–9381", tags: ["search"] },
    { y: 2016, t: "Coarse-grained models for studying protein diffusion along DNA", a: "A. Bhattacherjee*, D. Krepel, Y. Levy", j: "WIREs Computational Molecular Science", v: "6, 515", tags: ["search", "methods"] },
    { y: 2015, t: "Searching target sites on DNA by proteins: Role of DNA dynamics under confinement", a: "A. Mondal, A. Bhattacherjee*", j: "Nucleic Acids Research", v: "43, 9176–9186", tags: ["search"] },
    { y: 2015, t: "Thermodynamic Protein Destabilization by GFP Tagging: A Case of Interdomain Allostery", a: "M. Sokolovski, A. Bhattacherjee, N. Kessler, Y. Levy, A. Horovitz", j: "Biophysical Journal", v: "109, 1157–1162", tags: ["protein"] },
    { y: 2014, t: "Search by proteins for their DNA target site: 2. The effect of DNA conformation on the dynamics of multidomain proteins", a: "A. Bhattacherjee, Y. Levy", j: "Nucleic Acids Research", v: "42, 12415", tags: ["search"] },
    { y: 2014, t: "Search by proteins for their DNA target site: 1. The effect of DNA conformation on protein sliding", a: "A. Bhattacherjee, Y. Levy", j: "Nucleic Acids Research", v: "42, 12404", tags: ["search"] },
    { y: 2014, t: "Conformational properties and aggregation of the 1-93 fragment of apolipoprotein A-I", a: "J. Petrlova, A. Bhattacherjee, W. Boomsma, S. Wallin, J. Lagerstedt, A. Irbäck", j: "Protein Science", v: "23, 1559", tags: ["protein"] },
    { y: 2014, t: "Hybrid Monte Carlo with Non-Uniform Step Size", a: "C. Holzgräfe, A. Bhattacherjee, A. Irbäck", j: "J. Chem. Phys.", v: "140, 044105", tags: ["methods"] },
    { y: 2013, t: "Exploring protein-peptide binding specificity through computational peptide screening", a: "A. Bhattacherjee, S. Wallin", j: "PLOS Computational Biology", v: "9, e1003277", tags: ["protein"] },
    { y: 2012, t: "Coupled Folding-Binding in a Hydrophobic/Polar Protein Model: Impact of Synergistic Folding and Disordered Flanks", a: "A. Bhattacherjee, S. Wallin", j: "Biophysical Journal", v: "102, 569", tags: ["protein"] },
    { y: 2012, t: "Role of Conformational Heterogeneity on Protein Misfolding", a: "A. Baruah, A. Bhattacherjee, P. Biswas", j: "Soft Matter", v: "8, 4432", tags: ["protein"] },
    { y: 2011, t: "Designing Misfolded Protein Sequences by Energy Landscaping", a: "A. Bhattacherjee, P. Biswas", j: "J. Phys. Chem. B", v: "115, 113", tags: ["protein"] },
    { y: 2011, t: "Role of Foldability and Stability in Designing Real Protein Sequences", a: "A. Bhattacherjee, P. Biswas", j: "Phys. Chem. Chem. Phys.", v: "13, 9223", tags: ["protein"], note: "Top 20 article" },
    { y: 2010, t: "Neutrality and Evolvability of Designed Protein Sequences", a: "A. Bhattacherjee, P. Biswas", j: "Physical Review E", v: "82, 011906", tags: ["protein"] },
    { y: 2009, t: "Statistical Theory of Neutral Protein Evolution by Random Site Mutations", a: "A. Bhattacherjee, P. Biswas", j: "J. Chem. Sci.", v: "121, 887", tags: ["protein"] },
    { y: 2009, t: "Combinatorial Design of Protein Sequences with Application to Lattice and Real Proteins", a: "A. Bhattacherjee, P. Biswas", j: "J. Chem. Phys.", v: "131, 125101", tags: ["protein"] },
    { y: 2009, t: "Statistical Theory of Protein Sequence Design by Random Mutation", a: "A. Bhattacherjee, P. Biswas", j: "J. Phys. Chem. B", v: "113, 5520", tags: ["protein"] }
  ],

  funding: [
    { agency: "ANRF MAHA AI", title: "AI-driven multiscale modelling of chromatin (~₹12 crore)", status: "New" },
    { agency: "DST-SERB CRG", title: "Understanding the structure–function relationship of the eukaryotic genome through a multiscale approach", status: "Ongoing" },
    { agency: "DBT", title: "Unravelling the molecular basis of protein–ssDNA interactions through combined computational and experimental approaches", status: "Ongoing" },
    { agency: "DST-SERB CRG", title: "Invading nucleosome: how cells recruit proteins at target DNA sites", status: "Completed" },
    { agency: "DST-SERB MATRICS", title: "Search mechanism of DNA-binding proteins on nucleosomes by mathematical modelling and stochastic simulation", status: "Completed" },
    { agency: "DST-SERB ECR", title: "Positive and negative impacts of macromolecular crowding during target-site location by DNA-binding proteins", status: "Completed" },
    { agency: "DST INSPIRE", title: "The role of DNA flexibility in protein–DNA recognition", status: "Completed" },
    { agency: "Humboldt Foundation", title: "Research Fellowship for Experienced Researchers", status: "International" }
  ]
};
