// Mock data for bhutourism.club static website

export const siteConfig = {
  name: "bhutourism.club",
  tagline: "BHU Tourism & Student Leadership",
  description: "The official hub of BHU Tourism Club, providing resources, practical insights, and leadership opportunities for students at Banaras Hindu University.",
  founder: {
    name: "Rahul Sharma",
    title: "Club President & Lead Coordinator",
    image: "/assets/images/member-placeholder.png",
    bio: "A dedicated student leader and tourism enthusiast at BHU, passionate about promoting heritage, sustainable tourism, and fostering innovation among the student community.",
    linkedin: "https://linkedin.com/in/rahul-sharma-bhu",
    facebook: "https://facebook.com/bhutourismclub"
  },
  contact: {
    email: "contact@bhutourism.club",
    location: "Varanasi, India"
  }
};

export const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Knowledge Hub", href: "/knowledge", children: [
      { name: "What is Tourism", href: "/knowledge/what-is-tourism" },
      { name: "Tourism at BHU", href: "/knowledge/tourism-at-bhu" },
      { name: "Cultural Preservation", href: "/knowledge/cultural-preservation" },
      { name: "Educational Travel", href: "/knowledge/educational-travel" },
      { name: "Leadership Mindset", href: "/knowledge/leadership-mindset" },
      { name: "Ecosystem Models", href: "/knowledge/ecosystem-models" },
      { name: "Heritage Promotion", href: "/knowledge/heritage-promotion" },
      { name: "Digital Tourism", href: "/knowledge/digital-tourism" },
      { name: "Innovation", href: "/knowledge/innovation" },
      { name: "Ethics & Preservation", href: "/knowledge/ethics-preservation" },
      { name: "Future of Tourism", href: "/knowledge/future-tourism" }
    ]
  },
  {
    name: "Resources", href: "/resources", children: [
      { name: "Practical Guides", href: "/resources/guides" },
      { name: "FAQs", href: "/resources/faqs" },
      { name: "Glossary", href: "/resources/glossary" }
    ]
  },
  { name: "Editorial", href: "/editorial" },
  { name: "Contact", href: "/contact" }
];

export const pillarPages = [
  {
    id: "what-is-tourism",
    title: "What is Heritage Tourism",
    subtitle: "Understanding the Foundation of Cultural Promotion",
    description: "A comprehensive exploration of tourism as a discipline, covering its definition, core principles, and significance in preserving global heritage.",
    icon: "Lightbulb",
    content: {
      introduction: "Heritage tourism is the process of exploring and promoting cultural legacy, typically starting as student initiatives and evolving into professional heritage management. It involves identifying historical significance, marshaling community resources, and creating value through storytelling and preservation.",
      sections: [
        {
          heading: "Defining Tourism in the Modern Context",
          content: "At its core, tourism leadership represents the pursuit of cultural impact beyond the resources currently controlled. Modern tourism extends beyond traditional travel to encompass social impact, digital documentation, and community engagement. The tourism leader serves as an agent of change, combining historical knowledge with practical execution."
        },
        {
          heading: "The Educational Role of Tourism",
          content: "Tourism drives academic growth through exposure, research, and the introduction of new perspectives. It challenges established narratives, improves cross-cultural efficiency, and responds to the need for heritage awareness. This process continuously reshapes how we view our past and creates new opportunities for future leadership."
        }
      ],
      faqs: [
        { q: "What is the simplest definition of heritage tourism?", a: "Heritage tourism is the process of exploring, preserving, and promoting cultural and historical sites to foster understanding and generate social value." },
        { q: "Can students lead tourism initiatives?", a: "Absolutely. Student leadership is at the heart of the BHU Tourism Club. Success requires developing research skills, understanding heritage dynamics, and maintaining a commitment to preservation." }
      ]
    }
  },
  {
    id: "tourism-at-bhu",
    title: "Tourism Ecosystem at BHU",
    subtitle: "Navigating the Academic Heritage Landscape",
    description: "An exploration of tourism opportunities, academic exposure, and the cultural ecosystem at Banaras Hindu University.",
    icon: "MapPin",
    content: {
      introduction: "BHU has emerged as a notable tourism hub in India, characterized by a rich historical legacy, diverse academic departments, and a vibrant student community. The university's tourism landscape reflects both the holy city of Varanasi and the modern academic excellence of BHU.",
      sections: [
        {
          heading: "The BHU Tourism Ecosystem",
          content: "The BHU tourism ecosystem has evolved significantly, with growth in student-led heritage walks, research initiatives, and cultural festivals. The ecosystem includes faculty coordinators, student ambassadors, and industry partners who support academic exposure and practical learning."
        },
        {
          heading: "Key Focus Areas",
          content: "Several focus areas define tourism at BHU, including temple architecture, manuscript preservation, classical arts, and sustainable campus tourism. The university's unique structure allows for interdisciplinary innovation, combining history, tourism, and technology."
        }
      ],
      faqs: [
        { q: "What are the main areas of focus for the BHU Tourism Club?", a: "Key areas include heritage documentation, educational tours, event management, and sustainable tourism practices within the BHU campus and Varanasi." },
        { q: "How can students participate in BHU tourism?", a: "Students can participate by joining the club as members, applying for campus ambassador roles, or contributing to heritage research and event coordination." }
      ]
    }
  },
  {
    id: "leadership-mindset",
    title: "Tourism Leadership Mindset",
    subtitle: "Developing the Foundation for Professional Success",
    description: "Essential mental frameworks, leadership skills, and attributes that contribute to effective heritage management.",
    icon: "Brain",
    content: {
      introduction: "The tourism leadership mindset encompasses cultural sensitivity, storytelling abilities, and management skills that enable individuals to lead teams and build sustainable initiatives. Most of these capabilities are developed through practical experience and community engagement.",
      sections: [
        {
          heading: "Heritage Awareness",
          content: "Successful tourism leaders develop a deep awareness of historical significance and cultural nuance. This skill combines research, empathy, and the ability to communicate complex histories to diverse audiences. It is cultivated through active study and fieldwork."
        },
        {
          heading: "Community Leadership",
          content: "Tourism leadership involves coordinating with diverse stakeholders, from local communities to academic experts. Effective leaders build consensus, manage resources efficiently, and inspire others to participate in preservation efforts."
        }
      ],
      faqs: [
        { q: "Can leadership skills be learned through the club?", a: "Yes, the BHU Tourism Club provides a platform for students to practice leadership through real-world projects, team management, and event organization." },
        { q: "What is the most important trait for a tourism leader?", a: "Empathy and cultural sensitivity are critical, as they allow leaders to respect heritage while making it accessible and engaging for modern audiences." }
      ]
    }
  }
];

export const pillarPagesPart2 = [
  {
    id: "ecosystem-models",
    title: "Ecosystem Models & Sustainability",
    subtitle: "Creating Sustainable Tourism Structures",
    description: "Understanding different models for managing tourism and heritage sites in a sustainable manner.",
    icon: "DollarSign",
    content: {
      introduction: "A tourism model describes how an organization preserves, promotes, and manages heritage value. Understanding various models helps students design sustainable initiatives that serve the community while preserving assets for future generations.",
      sections: [
        {
          heading: "Sustainable Management",
          content: "Sustainable tourism management encompasses the core aspects of preservation, including community benefit, environmental impact, and cultural integrity. Effective models align these elements to create long-term value."
        }
      ],
      faqs: [
        { q: "What is sustainable tourism?", a: "Sustainable tourism is an approach to travel that minimizes negative impacts on the environment and culture while maximizing positive contributions to local communities." }
      ]
    }
  }
];

export const glossaryTerms = [
  { term: "Heritage Walk", definition: "A guided tour focused on the historical and cultural significance of a specific area or site." },
  { term: "Preservation", definition: "The act of protecting and maintaining heritage sites and artifacts to prevent decay or destruction." },
  { term: "Interpretation", definition: "The process of communicating the meaning and significance of heritage to visitors." },
  { term: "Sustainability", definition: "Meeting the needs of the present without compromising the ability of future generations to meet their own needs." },
  { term: "Ecotourism", definition: "Responsible travel to natural areas that conserves the environment and improves the well-being of local people." },
  { term: "Intangible Heritage", definition: "Traditions, oral histories, performing arts, and social practices passed down through generations." },
  { term: "Curation", definition: "The process of selecting, organizing, and looking after items in a collection or exhibit." }
];

export const faqs = [
  {
    category: "General Information",
    questions: [
      { q: "What is the first step to joining the club?", a: "The first step is applying for student membership through our submission portal. We look for passionate students who are interested in heritage, tourism, and leadership." },
      { q: "Do I need prior experience in tourism?", a: "No prior experience is required. We provide the platform and resources for you to learn and grow within the tourism and innovation ecosystem." },
      { q: "Is the club only for tourism students?", a: "The BHU Tourism Club is open to students from all faculties and departments. We believe that diverse perspectives enrich our heritage and innovation projects." }
    ]
  },
  {
    category: "Club Activities",
    questions: [
      { q: "What kind of events does the club organize?", a: "We organize heritage walks, educational seminars, tourism innovation workshops, and cultural promotion festivals across the BHU campus and Varanasi." },
      { q: "How can I contribute to the Knowledge Hub?", a: "Members can submit articles, research notes, and case studies to our editorial team for review and publication in the Knowledge Hub." }
    ]
  }
];

export const editorialPrinciples = {
  mission: "To provide the BHU student community with accurate, research-backed, and practical insights into the tourism and heritage ecosystem, fostering a new generation of cultural leaders.",
  principles: [
    {
      title: "Academic Integrity",
      description: "All content must be grounded in verified historical research and academic standards of Banaras Hindu University."
    },
    {
      title: "Cultural Sensitivity",
      description: "We prioritize respect for the spiritual and cultural traditions of Varanasi and the BHU heritage."
    },
    {
      title: "Practical Utility",
      description: "Resources must provide actionable value for students seeking careers or research opportunities in tourism."
    },
    {
      title: "Inclusivity",
      description: "Our content and programs are designed to be accessible to all students, regardless of their academic background."
    }
  ],
  contentStandards: [
    "Fact-check all historical dates and names against multiple academic sources.",
    "Ensure all photography and media respect local customs and campus regulations.",
    "Clearly distinguish between established history and community oral traditions.",
    "Avoid promotional bias in favor of specific commercial tourism entities.",
    "Maintain a formal yet engaging academic tone in all publications."
  ]
};

export const guides = [
  {
    id: "heritage-documentation-101",
    title: "Heritage Documentation 101",
    description: "A beginner's guide to systematically recording and preserving campus history.",
    content: [
      {
        heading: "Archival Research",
        text: "Before visiting a site, explore the Sayaji Rao Gaekwad Library and department archives for historical context."
      },
      {
        heading: "Site Observation",
        text: "Visit the location during different times of the day to understand its interaction with the community and environment."
      },
      {
        heading: "Visual Documentation",
        text: "Use high-quality photography and sketches to record architectural details, inscriptions, and landscape features."
      },
      {
        heading: "Oral Histories",
        text: "Interview long-term residents, faculty, and caretakers to capture the intangible stories associated with the site."
      }
    ]
  },
  {
    id: "event-management-tourism",
    title: "Tourism Event Management",
    description: "Guidelines for organizing successful heritage walks and cultural festivals at BHU.",
    content: [
      {
        heading: "Route Planning",
        text: "Select a theme and map out a route that is accessible, safe, and rich in historical points of interest."
      },
      {
        heading: "Permit Acquisition",
        text: "Ensure all necessary permissions are obtained from the university administration and relevant departments."
      },
      {
        heading: "Volunteer Briefing",
        text: "Train student volunteers on the historical facts and safety protocols to ensure a professional experience for attendees."
      }
    ]
  }
];
