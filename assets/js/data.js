/* ==========================================================================
   BATCH AVENIR — content file
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit for text content.
   Multi-Batch Ready: Structured for a 3+ year entrepreneurship showcase
   that can be handed over to future student cohorts.
   ========================================================================== */

const SITE = {
  batch: "Batch AVENIR",
  subtitle: "Young Entrepreneurs • Class of 2025–2029",
  school: "MSU-IIT",
  schoolLong: "Mindanao State University–Iligan Institute of Technology",
  intro:
    "A multi-batch showcase of student ventures, market research, prototypes, and live enterprises built by Young Entrepreneurs at Mindanao State University–Iligan Institute of Technology that's designed to grow across three cohorts and pass down to future generations.",
  continuityNote:
    "Sustained across at least 3 Entrepreneurship batches (3-year horizon), with open codebase and hosting ready for handover to future student generations.",
  advisor: "Professor Jupert Jasser Abellana",
  classFolder:
    "https://drive.google.com/drive/folders/1S7OJ2-OpJsDcl_b7dVpRbHwdluvoZnXu?usp=drive_link",
  heroImage: "assets/img/batch-avenir-class-photo.jpg"
};

/* Catchy, memorable stage labels */
const STAGES = {
  selling:   { label: "Live Market Venture",       cls: "stage-selling" },
  pitch:     { label: "Pitch-Ready Concept",       cls: "stage-pitch" },
  prototype: { label: "Early Prototype & Trial",   cls: "stage-prototype" },
  concept:   { label: "Concept Blueprint",         cls: "stage-concept" },
  research:  { label: "Market Validation Study",   cls: "stage-research" }
};

/* Step-by-Step Entrepreneurial Process Timeline */
const TIMELINE = [
  {
    step: "01",
    phase: "Idea Conceptualization",
    tagline: "Spot the gap, validate the market",
    description:
      "Student teams identify local consumer needs, build Business Model Canvases (BMC), and conduct Usage–Attitude–Image (UAI) research across Iligan City."
  },
  {
    step: "02",
    phase: "Product Development",
    tagline: "Prototype, test, and refine",
    description:
      "Concepts move from paper to kitchen and workshop—developing recipes, packaging, pricing strategies, and inedible or trial prototypes for pitching."
  },
  {
    step: "03",
    phase: "Live Selling & Operations",
    tagline: "Launch to real customers",
    description:
      "Validated ventures execute real-world pop-up selling, campus booths, and supplier partnerships to generate actual market traction."
  }
];

/* 3-Year Multi-Batch Placeholder Timeline for Future Generations */
const BATCH_ROADMAP = [
  {
    year: "Year 1 • 2025–2026",
    batch: "Batch AVENIR (Inaugural Cohort)",
    status: "Active Showcase",
    description:
      "9 student ventures, UAI consumer research studies, initial prototypes, live pop-up selling (BorealisDeli), and student side hustles establishing the foundational digital archive."
  },
  {
    year: "Year 2 • 2026–2027",
    batch: "Batch 02 — Incoming Young Entrepreneurs",
    status: "Placeholder • Next Cohort",
    description:
      "Reserved space for the next batch of MSU-IIT Young Entrepreneurs to add their venture profiles, feasibility studies, product prototypes, and campus selling milestones."
  },
  {
    year: "Year 3 • 2027–2028",
    batch: "Batch 03 — Legacy & Open Handover",
    status: "Placeholder • Future Cohort",
    description:
      "Third-year expansion and full repository/hosting handover to the next generation of student builders, sustaining a living multi-year entrepreneurship archive."
  }
];

/* Student Side Hustles & Supplier Ventures */
const SIDE_HUSTLES = [
  {
    slug: "floumi-donuts",
    name: "Floumi Donuts",
    founder: "Ashley Galorio",
    role: "Founder & Independent Venture",
    description:
      "Fresh, warm, and bite-sized mini donuts made daily in Iligan City crafted with assorted toppings including Oreo crumble, chocolate sprinkles, matcha marshmallow, and candy-coated glazes.",
    logo: "floumi-donuts-logo.jpg",
    logoAlt: "Floumi Donuts pink kawaii donut logo",
    sampleImage: "floumi-donuts-sample.jpg",
    sampleAlt: "Assorted bite-sized mini donuts by Floumi Donuts in cupcake liners",
    link: "PASTE_FLOUMI_FACEBOOK_URL_HERE",
    linkLabel: "Visit Floumi Donuts on Facebook"
  },
  {
    slug: "pauls-lutya-chips",
    name: "Paul's Lutya Chips",
    founder: "Alex Demettre",
    role: "Product Supplier · Kolambugan",
    description:
      "Crispy, locally produced lutya (taro) chips in kraft stand-up pouches from Kolambugan supplied for student events, resellers, and campus snack distribution.",
    logo: "pauls-lutya-chips.jpg",
    logoAlt: "Three kraft pouches of Paul's Lutya Chips",
    sampleImage: "",
    sampleAlt: "",
    link: "https://www.facebook.com/profile.php?id=61573811332509",
    linkLabel: "Visit Paul's Lutya Chips on Facebook"
  }
];

const FACULTY = [
  {
    activity: "Business Model Canvas (BMC)",
    lead: "Sir Marlo",
    note: "Venture blueprint and value-proposition mapping for all groups.",
    image: "assets/img/faculty-sir-marlos.jpg"
  },
  {
    activity: "Risk Management Plan (RMP)",
    lead: "Ma'am Beatriz",
    note: "Operational risk assessment and contingency planning for all groups.",
    image: "assets/img/faculty-maam-beatriz.jpg"
  },
  {
    activity: "Research Paper",
    lead: "Sir JJ",
    note: "Empirical UAI market validation and consumer research for all groups.",
    image: "assets/img/faculty-sir-jj.jpg"
  }
];

const GROUPS = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "borealis-deli",
    name: "BorealisDeli",
    groupLabel: "Katching Group",
    members: [
      "Jibril Anton O. Lim",
      "Jone Claire E. Molina",
      "James Mark B. Mendoza",
      "Allen, A. Alia"
    ],
    product: "Signature Tiramisu Desserts & Korean Iced Coffee",
    stage: "selling",
    statusNote:
      "Live Market Venture with proven commercial traction. BorealisDeli actively sold signature tiramisu desserts and Korean iced coffee across three one-week pop-up runs at MSU-IIT events, Sea La Vie Resort, and Identity Church Iligan City. Exact dates, unit prices, and per-event sales figures remain private to the team.",
    research: {
      title:
        "“Algorithmic Premiumization in the Food and Beverage Industry: How Social Media Recommendation Systems Influence Consumer Perceptions of Premium Quality in Trendy Food and Beverage Products”",
      link: "https://doi.org/10.54536/ajsde.v5i2.7857",
      linkType: "DOI",
      keywords:
        "Algorithmic Premiumization, Heuristic Processing, Consumer Behavior, Food and Beverage Industry, Perceived Premium Quality, Social Media Algorithms",
      abstract:
        "This study examined how algorithmically curated social media content influences consumer perceptions of premium quality within the food and beverage (F&B) industry. Anchored on the Usage, Attitude, and Image (UAI) framework alongside Machine Heuristic Theory, Algorithmic Imaginary, Heuristic–Systematic Model, and Regulatory Focus Theory, the study investigated how algorithmic exposure, visual aesthetics, popularity cues, and engagement metrics shape perceptions of desirability, value, and inferred premium quality. The study employed a quantitative descriptive-correlational research design utilizing a researcher-developed survey questionnaire distributed through online and limited face-to-face methods. A total of 265 valid respondents aged 18 years old and above from Mindanao State University – Iligan Institute of Technology and selected areas within Iligan City participated in the study. Data were analyzed using frequency distribution, percentage, weighted mean, and standard deviation through Jamovi statistical software. Findings revealed that respondents were highly exposed to algorithmically curated food and beverage content across TikTok, Facebook, Instagram, and YouTube. Visual presentation, popularity metrics, repeated exposure, and engagement indicators significantly influenced perceptions of premium quality, desirability, and value. Results further suggested that consumers increasingly relied on heuristic cues such as aesthetics, virality, and social validation rather than solely on traditional indicators such as price or objective quality. The study concludes that social media recommendation systems significantly shape consumer perceptions of premium quality within contemporary digital food environments. Algorithmic visibility functions not only as a content distribution mechanism but also as an implicit signal of credibility, desirability, and exclusivity. The findings contribute to emerging literature on algorithmic consumer behavior and provide localized insights into digital consumer perception within the Philippine food and beverage context."
    },
    images: [
      { file: "borealis-deli-logo.jpg", alt: "BorealisDeli brand logo — an aurora mark on a dark background", caption: "Brand logo" },
      { file: "borealis-deli-tiramisu-biscoff.jpg", alt: "BorealisDeli tiramisu tub topped with a Lotus Biscoff biscuit", caption: "Biscoff Tiramisu" },
      { file: "borealis-deli-tiramisu-classic.jpg", alt: "BorealisDeli classic tiramisu dusted with cocoa on a wooden board", caption: "Classic Tiramisu" },
      { file: "borealis-deli-tiramisu-strawberry.jpg", alt: "BorealisDeli strawberry tiramisu with fresh strawberries and cream", caption: "Strawberry Tiramisu" },
      { file: "borealis-deli-chingu-tiramisu-latte.jpg", alt: "Chingu Café vanilla latte served with a BorealisDeli tiramisu cup", caption: "Chingu Tiramisu Latte" },
      { file: "borealis-deli-menu.jpg", alt: "BorealisDeli Tiramenu board listing the dessert and drink selection", caption: "Tiramenu" },
      { file: "borealis-deli-stall-table.jpg", alt: "BorealisDeli selling stall with a branded table cover", caption: "Selling stall" },
      { file: "borealis-deli-stall-tent.jpg", alt: "BorealisDeli red tent stall with three members and the group banner", caption: "Selling stall — red tent" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1IFZfPawrz1A0_jWTUC8dFXz1ETuPmjrJ/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "snap-and-snack",
    name: "Snap and Snack",
    groupLabel: "",
    members: [
      "Michael Joshua D. Aban",
      "Jezza Mae S. Balatayo",
      "Hakim D. Camama",
      "Daniella Grace E. Marzo",
      "Mary Joy R. Ratilla"
    ],
    product: "Edible-Prop Photobooth & Takeaway Event Treats",
    stage: "concept",
    statusNote:
      "Concept Blueprint backed by a 300-respondent student feasibility study at MSU-IIT. Explores an experiential photobooth pairing low-mess edible props (cotton candy, lollipops) with takeaway treats at a student-friendly ₱145–₱160 price point. Currently an academic feasibility concept with no live commercial operations yet.",
    research: {
      title:
        "Capturing Moments and Flavors: A Student-market Feasibility Study of a Photobooth with Edible Props and Takeaway Treats",
      link: "https://doi.org/10.54536/ajsde.v5i2.7942",
      linkType: "DOI",
      keywords:
        "Edible Props, Event Entertainment, Experiential Marketing, Iligan City, Photobooth Service, UAI Study",
      abstract:
        "This study evaluated the feasibility of an edible-prop photobooth service as an innovative event entertainment concept in Mindanao State University - Iligan Institute of Technology. Using a quantitative-descriptive design, data were gathered from 300 respondents, predominantly students aged 18 to 21 from Mindanao State University – Iligan Institute of Technology, through purposive sampling via online and face-to-face survey distribution. The instrument was based on the Usage, Attitude, and Image (UAI) framework, supplemented by the Theory of Planned Behavior and Experiential Marketing Theory. Findings revealed a strong level of customer interest, with 88.6% of respondents expressing willingness to engage with edible props during photo sessions, and 94.6% agreeing that the concept would enhance event entertainment as the highest combined positive response across all measured items. The concept was also perceived as highly unique (92.3%) and memorable (93.0%), supporting its differentiation from traditional photobooth services. While 92.6% of respondents indicated willingness to try the service, price sensitivity was notable: 54.3% preferred a price point of ₱145.00 and nearly 80% indicated a ceiling of ₱160.00, underscoring the importance of cost-conscious pricing in a student-dominated market. Primary concerns centered on hygiene and food safety (257 respondents), cleanliness and mess management (238), and product cost (192). Cotton candy and lollipops emerged as the most preferred edible props due to their visual appeal, photogenic qualities, and low-mess characteristics—advantages that also reduce operational complexity. Overall, the study suggests that student consumers show a generally positive reception to the concept. However, sustaining operations will depend on implementing strong food safety practices, offering menu options that consider common allergens, and maintaining a pricing strategy within the ₱145–₱160 range. As an initial feasibility study focused on the student market, the findings are based on expressed preferences and intended behaviors rather than actual purchasing data. Therefore, conclusions regarding market viability should be interpreted with caution. Despite these limitations, the study provides an empirical basis for future research on hybrid eatertainment services, particularly within Philippine provincial event markets, which remain underrepresented in existing experiential marketing literature."
    },
    images: [
      { file: "snap-and-snack-photobooth-concept.jpg", alt: "Concept illustration of a photobooth with edible props and takeaway treats", caption: "Concept illustration — no photobooth was operated and no service delivered" }
    ],
    docs: []
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "kamotasty",
    name: "KamoTasty",
    groupLabel: "",
    members: [
      "Alex Demettre Aranjuez",
      "Ryan Arconada",
      "Migs Alvin Caraecle",
      "Louise Angela Enoc",
      "Angela Mae Maybituin"
    ],
    product: "Sweet Potato Pillows, Mochi & Cheese-Filled Buchi",
    stage: "pitch",
    statusNote:
      "Pitch-Ready Concept with small-batch tasting prototypes. KamoTasty produced two demonstration packs each of Sweet Potato Pillows, Mochi, and Buchi for live academic pitching and sensory presentation, with no commercial sales conducted yet.",
    research: {
      title:
        "“Modernizing Sweet Potato Delicacies: Value-Added Perceptions Among Young Consumers in Iligan City, Philippines”",
      link: "https://doi.org/10.55047/transekonomika.v6i6.1256",
      linkType: "DOI",
      keywords:
        "Consumer Perception, Product Innovation, Sweet Potato, Usage-Attitude-Image, Value Addition",
      abstract:
        "Backgrounds: Modernized sweet potato snacks can broaden local food-product offerings, yet their market potential depends on more than novelty or favorable attribute ratings.\n\nObjectives: This study examined recognition, utilization, and perceived value-added attributes of Sweet Potato Pillows, Sweet Potato Mochi, and Sweet Potato Buchi among young consumers in Iligan City, Philippines.\n\nMethodology: A quantitative descriptive-correlational survey of 300 purposively recruited adults examined product recognition, general sweet potato consumption, stated purchase reasons, and four-point importance ratings. Descriptive statistics, exploratory group comparisons, and reported Pearson tests were used.\n\nFindings: Buchi was the most recognized concept (45.33%), followed by Pillows (11.67%) and Mochi (5.33%). Sweet potato-product consumption was generally occasional, and taste was the leading stated buying reason (89.67%). All four value-added attributes were rated extremely important across concepts (M = 3.48-3.72), with health/nutritional value and economic value consistently leading. Feature-importance ratings differed by sex and occupation, while awareness and usage did not show significant demographic differences; reported variant-feature associations were statistically significant.\n\nConclusions: The results identify distinct early market tasks: introducing less familiar product formats while developing compelling sensory, nutritional, visual, and price propositions. The study supplies a youth-market diagnostic for food MSMEs and priorities for subsequent prototype and purchase testing."
    },
    images: [
      { file: "kamotasty-logo.jpg", alt: "KamoTasty business logo", caption: "KamoTasty Logo" },
      { file: "kamotasty-sweet-potato-buchi.jpg", alt: "KamoTasty Sweet Potato Buchi, sesame-coated and broken open to show the orange sweet potato and cheese centre", caption: "Sweet Potato Buchi" },
      { file: "kamotasty-sweet-potato-pillows.jpg", alt: "KamoTasty Sweet Potato Pillows, chili-seasoned, served in a paper basket", caption: "Sweet Potato Pillows" },
      { file: "kamotasty-sweet-potato-mochi.jpg", alt: "KamoTasty Sweet Potato Mochi, halved to show the orange filling", caption: "Sweet Potato Mochi" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1k9bMPJnoXaFbC699u1trMiDVtFqkFNmq/view?usp=drive_link" },
      { label: "Research Paper", url: "https://drive.google.com/file/d/1Ze7klSFTvcn29iYHqnCg9__60yvbRBfS/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "chocoladies",
    name: "ChocoLadies",
    groupLabel: "",
    members: [
      "Cathyrine Jumawan",
      "Drena Kyl Lauron",
      "Zaira Jane Repaso",
      "Hajara Asi",
      "Rose Bunao",
      "Mijanna Antoinette Pangandaman"
    ],
    product: "Chocolate Mashed Potato with Chocolate Ganache",
    stage: "concept",
    statusNote:
      "Concept Blueprint reimagining classic potato snacks into a sweet merienda dessert. Grounded in a 313-respondent youth market UAI study in Iligan City; remains an academic pitch concept without commercial launch yet.",
    research: {
      title:
        "“Consumer Usage, Attitudes, and Product Image of Potato-Based Food Products in Iligan City, Philippines”",
      link: "https://doi.org/10.55047/transekonomika.v6i4.1243",
      linkType: "DOI",
      keywords:
        "Food Choice, Local Enterprise, Purchase Channels, Usage-Attitude-Image, Youth Market",
      abstract:
        "Backgrounds: Potato foods such as French fries, chips, loaded fries, baked potatoes, and mashed potatoes are familiar products; their local market value depends on usage, attitudes, and positioning rather than novelty alone.\n\nObjectives: This study described product awareness, image, usage occasions, purchase channels, and evaluations and examined associations between consumption frequency and key attitudinal dimensions among surveyed consumers in Iligan City.\n\nMethodology: A cross-sectional survey obtained 313 usable responses through printed and online questionnaires. The non-probability sample was predominantly students (91.7%) aged 18-21 years (84.0%). Frequencies, means, and Pearson correlations were used; demographic characteristics were retained as descriptive classification data because subgroup sizes were highly unequal.\n\nFindings: Most respondents described the category as modern or innovative (78.6%), and 64.8% rated its healthiness as good or excellent. Products were used mainly as snacks (52.4%), usually one to two times weekly (65.5%), and purchased most often from food stalls (65.8%) and supermarkets or groceries (63.3%). Consumption frequency was associated only weakly with daily-diet and cultural fit (r = -.139).\n\nConclusions: The surveyed youth-oriented segment showed favorable product images but moderate routine use. For this segment, local enterprises should prioritize affordable trial prices, convenient stall and retail channels, consistent quality, and positioning around familiar merienda or meal occasions. Findings are exploratory segment evidence and are not citywide population estimates."
    },
    images: [
      { file: "choco-ladies-logo.jpg", alt: "ChocoLadies business logo", caption: "ChocoLadies Logo" },
      { file: "chocoladies-chocolate-mashed-potato.jpg", alt: "ChocoLadies Chocolate Mashed Potato with Chocolate Ganache", caption: "Chocolate Mashed Potato with Chocolate Ganache" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1H2R243mlZxur3wBy9eMLVJTKV9S4h5tn/view?usp=drive_link" },
      { label: "Product document — Chocolate Mashed Potato with Chocolate Ganache", url: "https://drive.google.com/file/d/19aus1aogrHrdkMK2IhsMh_hakezd5lfQ/view?usp=drive_link" },
      { label: "Research Paper", url: "https://drive.google.com/file/d/1S664vBxKYttgdZo7JLIMdaPT6w9oy6u7/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "favrique",
    name: "Favrique",
    groupLabel: "",
    members: [
      "Joyce Mariel del Rosario",
      "Crystal Joy Esegurra",
      "Christian Jay Ladaran",
      "Rechel Ann Lambo",
      "Pauline Mascardo",
      "Nova Sofia Tompong"
    ],
    product: "Upcycled Denim & Leather Utility Bag & Fruit-Kernel Nut Butter Concepts",
    stage: "concept",
    statusNote:
      "Concept Blueprint pairing sustainable upcycled craft (denim and leather utility bag sample) with published research on zero-waste alternative nut butters made from avocado, mango kernel, jackfruit, durian, rambutan, and mangosteen.",
    research: {
      title:
        "Awareness, Attitude, and Willingness to Purchase Alternative Nut Butters Among Residents in Iligan City",
      link: "https://doi.org/10.54536/ajbmi.v1i1.8037",
      linkType: "DOI",
      keywords:
        "Alternative Nut Butters, Consumer Attitude, Consumer Awareness, Willingness Purchase",
      abstract:
        "This study aimed to determine awareness, attitude, and willingness to purchase a variety of alternative nut butters among the consumers. Additionally, the research aims to gather data from the residents of Iligan City. Specifically, it seeks to evaluate the feasibility and market potential of alternative nut butters in terms of consumer awareness, consumers perception, product image, pricing, and willingness to buy. The quantitative research focused on alternative nut butter through a survey that suggests possible alternative nut butters from mango kernel, avocado, jackfruit, durian, rambutan, and mangosteen. The researchers utilized descriptive (frequency, percentage, mean, standard deviation) and inferential (ANOVA, correlation) statistical tools to analyze the data gathered from the survey. Based on the data gathered, avocado ranked 1st as the most preferred alternative nut butter with a percentage of 65.5%, the second most preferred nut butter alternative is the mango kernels butter 63%, and durian as the least preferred alternative nut butter among the six alternative nut butter with a percentage of 15.5%. Furthermore, looking for alternatives for nut butter helps reduce the fruit kernel waste while also providing options for those individuals who have peanut allergies, looking for innovative, organic and healthy nut butter alternatives. The research also suggests that these nut butter alternatives may not only help the environment but can also contribute to the development of healthier food choices and create new opportunities for local food businesses and entrepreneurs in Iligan City."
    },
    images: [
      { file: "favrique-bag-product-sample.jpg", alt: "Favrique upcycled denim and leather utility bag sample", caption: "Product sample" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1BggdzDU3QDGGDjMRzPMsfz98lZhYboRq/view?usp=drive_link" },
      { label: "Value Proposition Canvas (VPC)", url: "https://drive.google.com/file/d/13xS0xrikoYuIo_3XuGcbdovtGa5rkigL/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "corp-xyz",
    name: "CORP XYZ",
    groupLabel: "",
    members: [
      "Danya Nisreen A. Ampaso",
      "John Dave V. Cafe",
      "Tristan Troy Mikel Del Villar",
      "Mariel T. Gabutan",
      "Elena Maekaela Nina M. Patero"
    ],
    product: "Gelandinho Layered Ice Cream Candy (Inedible Prototype)",
    stage: "prototype",
    statusNote:
      "Early Prototype & Trial featuring visual packaging mockups and a physical non-edible display model. Informed by a 300-respondent UAI survey pointing to ₱20–₱30 dark-chocolate-coated ice cream candy popsicles.",
    research: {
      title:
        "EXAMINING THE CONSUMER PREFERENCES TOWARD GELANDINHO: A USAGE, ATTITUDE, AND IMAGE APPROACH",
      link: "https://doi.org/10.55047/transekonomika.v6i5.1255",
      linkType: "DOI",
      keywords:
        "Consumer Preferences, Frozen Snacks, Product Innovation, Usage–Attitude–Image, Willingness to Pay",
      abstract:
        "Backgrounds: A familiar frozen snack can be made more distinctive through coating, texture, and presentation, but its value also depends on affordability and convenient access.\n\nObjectives: This study applied Usage–Attitude–Image (UAI) to identify product preferences, consumption settings, desired image, and price–value expectations for an Ice Cream Candy concept among consumers in Iligan City.\n\nMethodology: A descriptive consumer survey gathered 300 usable responses, including a separate three-layer choice module reported for 281 respondents. Frequencies, percentages, item means, and descriptive content categories informed an integrated market profile.\n\nFindings: The sample was 90.00% students, and 74.33% reported monthly allowance/income below ₱5,000. Afternoon consumption (60.00%) and fixed-booth preference (76.67%) were prominent; lack of availability was the leading barrier (49.67%). Chocolate base flavor (70.33%), dark-chocolate coating (55.33%), crunchy texture (58.00%), and popsicle format (48.67%) led key selections. Clean, mess-free eating had the highest image-item mean (M=4.21). The largest willingness-to-pay group selected ₱20–₱30 (39.67%).\n\nConclusions: A viable Ice Cream Candy proposition combines recognizable flavors with perceptible sensory upgrades, convenient handling, visible value, and reliable access; higher-price variants require direct market testing rather than premium branding alone."
    },
    images: [
      { file: "corp-xyz-geladinho.jpg", alt: "4 Ways to Enjoy Geladinho premium ice cream candy infographic", caption: "4 Ways to Enjoy Geladinho" },
      { file: "corp-xyz-gelandinho-prototype.jpg", alt: "CORP XYZ Gelandinho inedible prototype", caption: "Gelandinho prototype — inedible, not a finished edible product" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1V59imYrlHLfRHNHUPOc0flHmKJ5bkWQB/view?usp=drive_link" },
      { label: "Gelandinho Product Prototype", url: "https://drive.google.com/file/d/1NU_qAiZ9vVKE8SMg-_YSC1EvRfdlkrtC/view?usp=drive_link" },
      { label: "Research Paper", url: "https://drive.google.com/file/d/1nlLzkQmZ4NBYP9zajIBpKs5ftUEv6eYB/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "greensum",
    name: "GreenSum",
    groupLabel: "",
    members: [
      "Chester Dwayne T. Cabili",
      "Ashley Jean C. Carciller",
      "Jinky B. Estrada",
      "Blythchel Lacierda",
      "Ryan Czar L. Valenzuela",
      "Jupert Jasser G. Abellana"
    ],
    product: "Student-Friendly Dim Sum Line (Siomai, Siopao & Xiao Long Bao)",
    stage: "research",
    statusNote:
      "Market Validation Study evaluating sensory appeal, affordability, and student demand for siomai, siopao, and xiao long bao among 224 MSU-IIT college students prior to kitchen prototyping and launch.",
    research: {
      title:
        "“Market Acceptability of Dim Sum Among College Students in Iligan City”",
      link: "https://doi.org/10.54536/ajsde.v5i2.7865",
      linkType: "DOI",
      keywords:
        "College Students, Dim Sum, Iligan City Siomai, Market Acceptability, Siopao, XiaoLongBao",
      abstract:
        "This study examined the market acceptability of siomai, siopao, and xiao long bao among college students in Iligan City. The research aimed to identify students’ preferences, consumption patterns, and the factors influencing their acceptance of dim sum products in terms of affordability, accessibility, taste, aroma, texture, and visual appearance. The study utilized a quantitative-descriptive and inferential research design with survey questionnaires adapted from the Usage, Attitude, and Image (UAI) framework. A total of 224 college students from different colleges in Iligan City were selected through stratified random sampling. Data were analyzed using descriptive statistics, correlation analysis, and Independent Samples t-test through Jamovi software. Findings revealed that most respondents were female, aged 19 years old, and had weekly food allowances ranging from P 500– P 1,000. Among the three dim sum products, siopao emerged as the most preferred, while xiao long bao was the least preferred. Most students consumed dim sum two to three times a week, with three to four pieces being the common serving size. In terms of acceptability, taste received the highest positive evaluation, followed by texture, smell, and visual appearance. Correlation analysis showed significant positive relationships among sensory attributes, indicating that students who highly rated one attribute also tended to rate the others positively. Furthermore, the Independent Samples t-test revealed that male and female respondents differed significantly only in their evaluations of smell and visual appearance, while affordability, accessibility, taste, and texture showed no significant differences. The study concludes that dim sum products, particularly siopao, have high market acceptability among college students in Iligan City. Sensory attributes, especially taste, play an important role in influencing students’ preferences and purchasing behavior. The findings also suggest the potential for introducing healthier and affordable dim sum alternatives that meet students’ demands for convenience, accessibility, and nutritional value."
    },
    images: [
      { file: "greensum-siomai.jpg", alt: "GreenSum siomai", caption: "Siomai" },
      { file: "greensum-siopao.jpg", alt: "GreenSum siopao", caption: "Siopao" },
      { file: "greensum-xiaolongbao.jpg", alt: "GreenSum xiao long bao", caption: "Xiao long bao" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/11Oi6LjN3pHXE1dgu5LjPWZQMk7Ue4YrM/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "tunturontonton",
    name: "TunTuronTonTon…Ton",
    groupLabel: "",
    members: [
      "Al-yassaj A. Abdulazis",
      "Mohammad Na-il Abdulbasit",
      "Al Jihad A. Talib",
      "Kiesrahh Nicole Satur",
      "Abdul Rashid D. Macala"
    ],
    product: "Ube Cheese Turon",
    stage: "concept",
    statusNote:
      "Concept Blueprint elevating traditional Filipino turon with an ube-cheese fusion filling. Supported by a 300-respondent UAI consumer acceptance study; research paper access requires author approval via Google Drive.",
    research: {
      title:
        "Enhancing Traditional Turon Through the Development of an Ube Cheese Variant",
      link: "https://drive.google.com/file/d/1Ld3VmNYlWVscAmPi2SZQZBrSdmR4X1Dl/view?usp=sharing",
      linkType: "Google Drive (Request Access — Authors Notified First)",
      accessNote:
        "Restricted Google Drive file: Clicking the link will prompt a Request Access screen that notifies the student authors first for approval.",
      keywords: "",
      keywordsNote: "Keywords (Derived from the abstract):",
      abstract:
        "This study aimed to determine the level of consumer acceptance and perception of Ube Cheese Turon as an innovative variation of traditional Filipino turon among selected respondents at Mindanao State University – Iligan Institute of Technology. The study adopted the Usage–Attitude–Image (UAI) Framework to assess respondents’ perceptions in terms of usage, attitude, and product image. A quantitative descriptive research design was employed using a structured survey questionnaire distributed through both online and face-to-face data collection methods. A total of 300 respondents, consisting of students, faculty, and non-teaching staff, were selected using stratified random sampling. The instrument utilized a five-point Likert scale to evaluate consumer perceptions regarding the product’s flavor innovation, sensory appeal, convenience, cultural relevance, and commercial potential. Data were analyzed using frequency counts, percentages, weighted mean, and Cronbach’s Alpha to ensure reliability. Findings of the study are expected to determine the overall acceptability of Ube Cheese Turon and identify the relationship among usage, attitude, and image in shaping consumer acceptance of innovative traditional food products. The study contributes to the growing literature on Filipino food innovation and provides insights for future product development and marketing strategies involving culturally inspired snack products."
    },
    images: [
      { file: "tunturontonton-ube-cheese-turon.jpg", alt: "TunTuronTonTon…Ton Ube Cheese Turon with a chocolate drizzle", caption: "Ube Cheese Turon" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1aXDRx8zjTAAJTJXul8-4zwUOBfBU9YYp/view?usp=drive_link" },
      { label: "Research Paper — Request Access (Notifies Authors First)", url: "https://drive.google.com/file/d/168bZIMjEebSqHHR-vOvT0UJSoNfxnUEp/view?usp=drive_link" }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "kiyupals",
    name: "KiyuPals",
    groupLabel: "",
    members: [
      "Phoebe Chelle Allonar",
      "Trisha Dizon",
      "Mohammad Ali Maute",
      "Najeeb Asum Jr."
    ],
    product: "Palapa-Coated Kiyuning (Maranao Turmeric Rice Snack)",
    stage: "prototype",
    statusNote:
      "Early Prototype & Trial of a Maranao fusion snack combining turmeric rice (kiyuning) with dehydrated palapa. Tested in an initial kitchen trial and pitch presentation; research paper access requires author approval via Google Drive.",
    research: {
      title:
        "“Market Evaluation of a Maranao Fusion Snack: A Usage, Attitude, and Image (UAI) Assessment of Palapa-Coated Kyuning (Turmeric Rice)”",
      link: "https://drive.google.com/file/d/1v5WHW458xHsnhgqES5GeYAEYVNSgKJtL/view?usp=sharing",
      linkType: "Google Drive (Request Access — Authors Notified First)",
      accessNote:
        "Restricted Google Drive file: Clicking the link will prompt a Request Access screen that notifies the student authors first for approval.",
      keywords:
        "Consumer Acceptance, Maranao Fusion Snack, Dehydrated Palapa, UAI Study.",
      abstract:
        "This study evaluates the market viability of a Maranao-inspired fusion snack using Ned Roberto’s Usage, Attitude, and Image (UAI) framework. Addressing the gap in indigenous food innovation, a descriptive-correlational design was used, collecting survey data from 200 consumers in Iligan City. Results show a market largely composed of young (18–24), female, and budget-conscious individuals. The product demonstrated strong acceptance, with high ratings for portability, rice quality, flavor, convenience, and cultural appeal. It successfully appealed to both Maranao and non-Maranao consumers, indicating strong crossover potential. Overall, the findings suggest that traditional foods can be effectively adapted into modern, convenient formats for wider market acceptance, providing opportunities for local MSMEs."
    },
   images: [
      { file: "kiyupals-palapa-coated-kiyuning.jpg", alt: "KiyuPals Palapa-Coated Kiyuning (Turmeric Rice)", caption: "Palapa-Coated Kiyuning (Turmeric Rice)" },
      { file: "kiyupals-packaging-concept.jpg", alt: "KiyuPals branded kraft boxes, paper bag, and stuffed kiyuning rolls", caption: "Branded packaging & product concept" }
    ],
    docs: [
      { label: "Business Model Canvas (BMC)", url: "https://drive.google.com/file/d/1mjqtEkKPeMojRDrnjjJset4lqM8QHMZw/view?usp=drive_link" },
      { label: "Product document — Palapa-Coated Kiyuning", url: "https://drive.google.com/file/d/1wU-ldwDmK6NmkvydDRKQWGAIxFSz6207/view?usp=drive_link" },
      { label: "Research Paper — Request Access (Notifies Authors First)", url: "https://drive.google.com/file/d/1_fSYZhfYFXWiiiYAKSu9Upt3X59NmvmY/view?usp=drive_link" }
    ]
  }
];
