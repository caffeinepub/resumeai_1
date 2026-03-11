import type { Resume } from "../backend";

export function generateId(): string {
  return `resume_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const ACTION_VERBS = [
  "Developed",
  "Led",
  "Implemented",
  "Designed",
  "Managed",
  "Optimized",
  "Delivered",
  "Collaborated",
  "Architected",
  "Launched",
  "Improved",
  "Reduced",
];

export function enhanceDescription(desc: string): string {
  if (!desc.trim()) return desc;
  const trimmed = desc.trim();
  const firstWord = trimmed.split(" ")[0];
  const alreadyHasVerb = ACTION_VERBS.some(
    (v) => v.toLowerCase() === firstWord.toLowerCase(),
  );
  if (alreadyHasVerb) return trimmed;
  // Capitalize first letter
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function formatResume(resume: Resume): Resume {
  return {
    ...resume,
    title: resume.title.trim(),
    summary: resume.summary.trim(),
    personalInfo: {
      name: resume.personalInfo.name.trim(),
      email: resume.personalInfo.email.trim().toLowerCase(),
      phone: resume.personalInfo.phone.trim(),
      location: resume.personalInfo.location.trim(),
      website: resume.personalInfo.website.trim(),
    },
    workExperience: resume.workExperience.map((exp) => ({
      ...exp,
      company: exp.company.trim(),
      title: exp.title.trim(),
      description: enhanceDescription(exp.description),
    })),
    education: resume.education.map((edu) => ({
      ...edu,
      school: edu.school.trim(),
      degree: edu.degree.trim(),
      description: edu.description.trim(),
    })),
    skills: resume.skills.map((s) => s.trim()).filter(Boolean),
  };
}
