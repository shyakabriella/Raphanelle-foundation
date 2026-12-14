import type { ProgrammeIconName } from "@/types/programme";

export type Programme = {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: ProgrammeIconName;
  href: string;
  color: string;
  background: string;
  objectives: string[];
  activities: string[];
  beneficiaries: string[];
  relatedProgrammeSlugs: string[];
  status: "Proposed area of interest";
  metaDescription: string;
  intro: string;
  barriers: string[];
};

export const programmes: Programme[] = [
  {
    id: 1,
    title: "Education & Learning Support",
    description:
      "Helping children learn in ways that fit their individual needs through patience, repetition, encouragement and appropriate learning support.",
    image: "/images/programmes/education.webp",
    imageAlt: "AI-generated illustration of students and a teacher learning together in a classroom",
    icon: "graduation-cap",
    href: "/our-work/education",
    color: "#1D7779",
    background: "#E8F3F2",
    slug: "education",
    shortTitle: "Learning Support",
    objectives: ["Promote individualised learning support", "Encourage patient and supportive teaching", "Promote access to suitable learning materials", "Encourage confidence and participation", "Support equal educational opportunities", "Promote collaboration between teachers and families"],
    activities: ["Learning support initiatives", "Appropriate educational materials", "Encouragement and mentorship", "Parent and teacher engagement", "Awareness of different learning needs", "Collaboration with education professionals"],
    beneficiaries: ["Children requiring additional learning support", "Children and young people with disabilities", "Children facing barriers to education", "Parents and caregivers", "Teachers and support staff"],
    relatedProgrammeSlugs: ["inclusive-education", "inclusion", "community"], status: "Proposed area of interest",
    metaDescription: "Raphanelle Foundation’s intended education and learning support focus for children in Rwanda.", intro: "Helping children learn in ways that fit them, with patience, repetition and encouragement. Children have different learning needs, and appropriate support can help them participate and develop their abilities.", barriers: ["Limited individual attention", "Inaccessible learning materials", "Different learning speeds", "Lack of appropriate learning support", "Limited access to suitable educational environments", "Social and economic barriers"],
  },
  {
    id: 2,
    title: "Health Awareness & Malaria Prevention",
    description:
      "Sharing health knowledge with families to help protect children, prevent malaria and encourage early access to appropriate healthcare.",
    image: "/images/programmes/health.webp",
    imageAlt: "AI-generated illustration of a health professional sharing information with a family",
    icon: "heart-pulse",
    href: "/our-work/health",
    color: "#B44A42",
    background: "#FBEDEA",
    slug: "health", shortTitle: "Health Awareness",
    objectives: ["Promote preventive health awareness", "Encourage timely professional care", "Support families with reliable information", "Encourage community health engagement"],
    activities: ["Community awareness initiatives", "Family health education", "Collaboration with qualified healthcare professionals", "Prevention-focused educational materials", "Appropriate referrals to healthcare providers"],
    beneficiaries: ["Children", "Parents", "Guardians", "Caregivers", "Teachers", "Local communities"], relatedProgrammeSlugs: ["community", "child-protection", "inclusion"], status: "Proposed area of interest",
    metaDescription: "Explore the foundation’s intended health awareness and malaria prevention focus for families and communities.", intro: "Sharing knowledge so families can protect children and seek care early. The foundation is interested in promoting awareness, prevention and appropriate access to healthcare information.", barriers: ["Limited access to reliable health information", "Challenges recognising when professional care may be needed", "Barriers to preventive health awareness", "Limited community engagement around child health"],
  },
  {
    id: 3,
    title: "Inclusion & Empowerment",
    description:
      "Promoting dignity, confidence and equal opportunities for children living with disabilities or long-term health conditions.",
    image: "/images/programmes/inclusion.webp",
    imageAlt: "AI-generated illustration of children and families taking part in an inclusive community activity",
    icon: "accessibility",
    href: "/our-work/inclusion",
    color: "#123564",
    background: "#EAF0F8",
    slug: "inclusion", shortTitle: "Inclusion & Empowerment",
    objectives: ["Promote children's confidence", "Encourage meaningful participation", "Promote disability awareness", "Encourage equal opportunities", "Support community acceptance", "Promote respectful representation", "Encourage collaboration with disability organisations"],
    activities: ["Disability inclusion awareness", "Community engagement", "Inclusive learning opportunities", "Participation-focused activities", "Family and caregiver engagement", "Collaboration with disability-focused organisations"],
    beneficiaries: ["Children living with disabilities", "Children with long-term health conditions", "Families and caregivers", "Local communities", "Organisations of persons with disabilities"], relatedProgrammeSlugs: ["inclusive-education", "education", "child-protection"], status: "Proposed area of interest",
    metaDescription: "Raphanelle Foundation’s intended work to promote disability inclusion, dignity and equal opportunities.", intro: "Promoting dignity, confidence and equal opportunity for children living with disabilities or long-term health conditions. Disability should never define a child's future or limit their opportunities to participate.", barriers: ["Negative attitudes and stereotypes", "Social exclusion", "Inaccessible spaces", "Limited opportunities for participation", "Discrimination", "Lack of appropriate support"],
  },
  {
    id: 4,
    title: "Inclusive Education",
    description:
      "Developing educational opportunities for children with disabilities through adapted learning materials, assistive technology and learner support.",
    image: "/images/programmes/inclusive-education.webp",
    imageAlt: "AI-generated illustration of children learning with accessible classroom support",
    icon: "book-open",
    href: "/our-work/inclusive-education",
    color: "#92701C",
    background: "#FAF3E1",
    slug: "inclusive-education", shortTitle: "Inclusive Education",
    objectives: ["Encourage accessible learning environments", "Promote adapted materials and assistive technology", "Support inclusive teaching approaches", "Recognise individual learner needs", "Encourage family engagement"],
    activities: ["Stakeholder consultation for the proposed academy", "Feasibility and site assessment", "Accessible infrastructure planning", "Partnership development", "Resource mobilisation"],
    beneficiaries: ["Children and young people with disabilities", "Learners requiring accessible education", "Parents and caregivers", "Teachers and educational support staff", "Inclusive education organisations"], relatedProgrammeSlugs: ["education", "inclusion", "community"], status: "Proposed area of interest",
    metaDescription: "Learn about the foundation’s inclusive education priorities and proposed St. Lucas Children Hope Academy.", intro: "Developing educational opportunities, adapted learning materials, assistive technology and learner support for children with disabilities. Inclusive education responds to different learner needs and enables participation with dignity.", barriers: ["Inaccessible infrastructure", "Limited adapted learning materials", "Lack of suitable assistive technology", "Teaching approaches that do not reflect learner differences", "Insufficient individual learner support"],
  },
  {
    id: 5,
    title: "Child Protection & Dignity",
    description:
      "Promoting the safety, participation and rights of children while working to prevent abuse, exploitation, neglect and discrimination.",
    image: "/images/programmes/child-protection.webp",
    imageAlt: "AI-generated illustration of children participating in a supervised group activity",
    icon: "shield-check",
    href: "/our-work/child-protection",
    color: "#68529A",
    background: "#F0ECF8",
    slug: "child-protection", shortTitle: "Child Protection",
    objectives: ["Promote protection from abuse", "Prevent exploitation and neglect", "Promote children's participation and rights", "Encourage respectful and safe environments"],
    activities: ["Child protection awareness", "Responsible engagement with children", "Community and caregiver awareness", "Appropriate referral considerations", "Safeguarding in educational planning", "Responsible handling of children's information"],
    beneficiaries: ["Children", "Parents and caregivers", "Teachers", "Local communities", "Children with disabilities"], relatedProgrammeSlugs: ["inclusion", "community", "inclusive-education"], status: "Proposed area of interest",
    metaDescription: "Raphanelle Foundation’s commitment to child protection, dignity, safety and participation.", intro: "Promoting the safety, participation and rights of children, and preventing abuse, exploitation, neglect and discrimination. Child safety and dignity are central considerations in the foundation's intended work.", barriers: ["Abuse", "Exploitation", "Neglect", "Discrimination", "Barriers to children's participation and rights"],
  },
  {
    id: 6,
    title: "Family & Community Support",
    description:
      "Supporting families, caregivers and communities through awareness, engagement and appropriate referrals to health and rehabilitation services.",
    image: "/images/programmes/community.webp",
    imageAlt: "AI-generated illustration of families and community members learning together",
    icon: "users",
    href: "/our-work/community",
    color: "#32734F",
    background: "#E8F4ED",
    slug: "community", shortTitle: "Family & Community Support",
    objectives: ["Encourage access to relevant information", "Promote awareness of children's learning needs", "Support community engagement", "Encourage inclusion awareness", "Connect families with appropriate services where possible"],
    activities: ["Community awareness", "Family participation", "Disability inclusion awareness", "Educational collaboration", "Health awareness", "Local stakeholder engagement"],
    beneficiaries: ["Parents", "Guardians", "Caregivers", "Teachers", "Educational support staff", "Community leaders", "Disability organisations", "Local communities"], relatedProgrammeSlugs: ["health", "education", "child-protection"], status: "Proposed area of interest",
    metaDescription: "The foundation’s intended family and community support focus across Rwanda.", intro: "Awareness, engagement and appropriate referrals to health, rehabilitation and other services. Families, caregivers, teachers and communities play an important role in supporting children's development.", barriers: ["Limited access to relevant information", "Challenges finding appropriate support services", "Social exclusion of children with disabilities", "Limited opportunities for family and community participation"],
  },
];
