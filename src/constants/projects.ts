export type ProjectStatus = "Proposed project under development";
export type Project = {
  id: string;
  slug: string;
  name: string;
  abbreviation: string;
  description: string;
  projectType: string;
  proposedLocation: string;
  geographicReach: string;
  beneficiaries: string[];
  objectives: string[];
  educationalConcept: string;
  planningPhase: string;
  status: ProjectStatus;
  image: string;
  imageAlt: string;
  facilities: string[];
  developmentStages: string[];
  updates: never[];
  documents: never[];
  supportCategories: string[];
  metadata: { title: string; description: string };
};

export const projects: Project[] = [{
  id: "st-lcha",
  slug: "st-lucas-children-hope-academy",
  name: "St. Lucas Children Hope Academy",
  abbreviation: "St. LCHA",
  description: "A proposed inclusive boarding school for children with disabilities, planned for Kamonyi District in Rwanda’s Southern Province.",
  projectType: "Proposed inclusive boarding school",
  proposedLocation: "Kamonyi District, Southern Province, Rwanda",
  geographicReach: "Nationwide, with priority outreach to eligible learners from Kamonyi District and children from economically disadvantaged families",
  beneficiaries: ["Children and young people with disabilities", "Learners who need accessible and supportive learning environments", "Eligible learners from Kamonyi District", "Children from economically disadvantaged families"],
  objectives: ["Accessible educational infrastructure", "Adapted learning materials", "Assistive technology", "Inclusive teaching approaches", "Individual learner support", "Safe and supportive boarding arrangements", "Child protection and dignity", "Family and community participation"],
  educationalConcept: "Initial Grade 1 to Grade 12 concept, subject to feasibility studies and required authorisations.",
  planningPhase: "Initial 16-month planning phase beginning October 2026",
  status: "Proposed project under development",
  image: "/images/projects/st-lucas-academy.webp",
  imageAlt: "AI-generated conceptual illustration of the proposed St. Lucas Children Hope Academy, not an existing school or approved architectural design",
  facilities: ["Accessible classrooms", "Boarding accommodation", "Accessible sanitation", "Learning resource centre", "Assistive technology learning spaces", "Administrative facilities", "Dining facilities", "Accessible recreation", "Safe outdoor learning areas"],
  developmentStages: ["Stakeholder consultation", "Feasibility studies", "Site assessment", "Accessible design", "Partnership development", "Resource mobilisation", "Required authorisations", "Implementation when authorised"],
  updates: [],
  documents: [],
  supportCategories: ["Project feasibility and planning", "Accessible school infrastructure", "Educational resources", "Assistive technology", "Inclusive education expertise", "Community engagement", "Child protection considerations", "Resource mobilisation"],
  metadata: { title: "St. Lucas Children Hope Academy", description: "Learn about Raphanelle Foundation’s proposed inclusive boarding school for children with disabilities in Kamonyi District, Rwanda." },
}];
