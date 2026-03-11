import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Plus,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Education, Resume, WorkExperience } from "../backend";
import { Layout } from "../components/Layout";
import { ResumeRenderer } from "../components/ResumeTemplates";
import {
  useCreateResume,
  useGetResume,
  useUpdateResume,
} from "../hooks/useQueries";
import { formatResume, generateId } from "../utils/resumeUtils";

const STEPS = [
  { label: "Personal Info" },
  { label: "Experience" },
  { label: "Education" },
  { label: "Skills" },
  { label: "Template" },
];

const TEMPLATES = [
  {
    id: "classic",
    name: "Classic",
    desc: "Traditional professional layout",
    preview: "bg-gradient-to-br from-slate-100 to-slate-200",
  },
  {
    id: "modern",
    name: "Modern",
    desc: "Two-column contemporary design",
    preview: "bg-gradient-to-br from-blue-50 to-blue-100",
  },
  {
    id: "minimal",
    name: "Minimal",
    desc: "Clean typography-focused style",
    preview: "bg-gradient-to-br from-zinc-50 to-zinc-100",
  },
];

const EMPTY_WORK: WorkExperience = {
  company: "",
  title: "",
  startDate: "",
  endDate: "",
  description: "",
};

const EMPTY_EDU: Education = {
  school: "",
  degree: "",
  startDate: "",
  endDate: "",
  description: "",
};

const SAMPLE_RESUME: Resume = {
  id: "",
  title: "Software Engineer Resume",
  template: "classic",
  personalInfo: {
    name: "Alexandra Chen",
    email: "alex.chen@email.com",
    phone: "+1 (555) 012-3456",
    location: "San Francisco, CA",
    website: "github.com/alexchen",
  },
  summary:
    "Full-stack software engineer with 5+ years building scalable web applications. Passionate about clean code, developer experience, and shipping products that users love.",
  workExperience: [
    {
      company: "Stripe",
      title: "Senior Software Engineer",
      startDate: "2021",
      endDate: "Present",
      description:
        "Led development of payment reconciliation dashboard serving 50K+ merchants. Reduced average load time by 60% through query optimization and caching.",
    },
  ],
  education: [
    {
      school: "University of California, Berkeley",
      degree: "B.S. Computer Science",
      startDate: "2015",
      endDate: "2019",
      description:
        "GPA: 3.8/4.0. Dean's List. Teaching assistant for Data Structures.",
    },
  ],
  skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS", "Docker"],
};

export function ResumeEditorPage() {
  const navigate = useNavigate();
  const params = useParams({ strict: false }) as { id?: string };
  const resumeId = params?.id;
  const isEditing = !!resumeId;

  const { data: existingResume, isLoading } = useGetResume(resumeId ?? "");
  const createResume = useCreateResume();
  const updateResume = useUpdateResume();

  const [step, setStep] = useState(0);
  const [resume, setResume] = useState<Resume>({
    ...SAMPLE_RESUME,
    id: generateId(),
    title: "",
    personalInfo: { name: "", email: "", phone: "", location: "", website: "" },
    summary: "",
    workExperience: [],
    education: [],
    skills: [],
  });
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    if (existingResume && isEditing) {
      setResume(existingResume);
    }
  }, [existingResume, isEditing]);

  const updatePersonalInfo = (
    field: keyof typeof resume.personalInfo,
    value: string,
  ) => {
    setResume((r) => ({
      ...r,
      personalInfo: { ...r.personalInfo, [field]: value },
    }));
  };

  const addExperience = () =>
    setResume((r) => ({
      ...r,
      workExperience: [...r.workExperience, { ...EMPTY_WORK }],
    }));

  const removeExperience = (i: number) =>
    setResume((r) => ({
      ...r,
      workExperience: r.workExperience.filter((_, idx) => idx !== i),
    }));

  const updateExperience = (
    i: number,
    field: keyof WorkExperience,
    value: string,
  ) =>
    setResume((r) => ({
      ...r,
      workExperience: r.workExperience.map((exp, idx) =>
        idx === i ? { ...exp, [field]: value } : exp,
      ),
    }));

  const addEducation = () =>
    setResume((r) => ({ ...r, education: [...r.education, { ...EMPTY_EDU }] }));

  const removeEducation = (i: number) =>
    setResume((r) => ({
      ...r,
      education: r.education.filter((_, idx) => idx !== i),
    }));

  const updateEducation = (i: number, field: keyof Education, value: string) =>
    setResume((r) => ({
      ...r,
      education: r.education.map((edu, idx) =>
        idx === i ? { ...edu, [field]: value } : edu,
      ),
    }));

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !resume.skills.includes(trimmed)) {
      setResume((r) => ({ ...r, skills: [...r.skills, trimmed] }));
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) =>
    setResume((r) => ({ ...r, skills: r.skills.filter((s) => s !== skill) }));

  const handleSave = async () => {
    const formatted = formatResume({
      ...resume,
      title: resume.title || `${resume.personalInfo.name} Resume`,
    });
    try {
      if (isEditing) {
        await updateResume.mutateAsync(formatted);
        toast.success("Resume updated!");
      } else {
        await createResume.mutateAsync(formatted);
        toast.success("Resume created!");
      }
      navigate({ to: `/resume/${formatted.id}` });
    } catch {
      toast.error("Failed to save resume");
    }
  };

  const isPending = createResume.isPending || updateResume.isPending;

  if (isLoading && isEditing) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex h-full">
        {/* Editor Panel */}
        <div className="flex flex-col w-full max-w-xl border-r border-border bg-background">
          {/* Step Indicator */}
          <div className="px-6 pt-6 pb-4 border-b border-border">
            <h1 className="font-display text-2xl font-bold mb-4">
              {isEditing ? "Edit Resume" : "Create Resume"}
            </h1>
            <div className="flex items-center gap-1">
              {STEPS.map((s, i) => (
                <div key={s.label} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    className={cn(
                      "w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center transition-colors",
                      i < step
                        ? "bg-primary text-primary-foreground"
                        : i === step
                          ? "bg-primary text-primary-foreground ring-2 ring-primary/30 ring-offset-1"
                          : "bg-secondary text-muted-foreground",
                    )}
                  >
                    {i < step ? <Check className="w-3 h-3" /> : i + 1}
                  </button>
                  {i < STEPS.length - 1 && (
                    <div
                      className={cn(
                        "w-6 h-0.5 mx-0.5 rounded",
                        i < step ? "bg-primary" : "bg-border",
                      )}
                    />
                  )}
                </div>
              ))}
              <span className="ml-3 text-sm text-muted-foreground">
                {STEPS[step].label}
              </span>
            </div>
          </div>

          {/* Title input */}
          <div className="px-6 pt-4 pb-2">
            <Input
              placeholder="Resume title (e.g. Software Engineer Resume)"
              value={resume.title}
              onChange={(e) =>
                setResume((r) => ({ ...r, title: e.target.value }))
              }
              className="font-medium"
            />
          </div>

          {/* Form Steps */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
            {step === 0 && (
              <>
                <div className="space-y-4">
                  <div>
                    <Label>Full Name</Label>
                    <Input
                      data-ocid="editor.name_input"
                      placeholder="Alexandra Chen"
                      value={resume.personalInfo.name}
                      onChange={(e) =>
                        updatePersonalInfo("name", e.target.value)
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      data-ocid="editor.email_input"
                      type="email"
                      placeholder="alex@email.com"
                      value={resume.personalInfo.email}
                      onChange={(e) =>
                        updatePersonalInfo("email", e.target.value)
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input
                      placeholder="+1 (555) 000-0000"
                      value={resume.personalInfo.phone}
                      onChange={(e) =>
                        updatePersonalInfo("phone", e.target.value)
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input
                      placeholder="San Francisco, CA"
                      value={resume.personalInfo.location}
                      onChange={(e) =>
                        updatePersonalInfo("location", e.target.value)
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Website / LinkedIn</Label>
                    <Input
                      placeholder="linkedin.com/in/yourname"
                      value={resume.personalInfo.website}
                      onChange={(e) =>
                        updatePersonalInfo("website", e.target.value)
                      }
                      className="mt-1.5"
                    />
                  </div>
                </div>
                <Separator />
                <div>
                  <Label>Professional Summary</Label>
                  <Textarea
                    data-ocid="editor.summary_textarea"
                    placeholder="A brief, compelling summary of your professional background and goals..."
                    value={resume.summary}
                    onChange={(e) =>
                      setResume((r) => ({ ...r, summary: e.target.value }))
                    }
                    className="mt-1.5 min-h-28 resize-none"
                  />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Work Experience</h3>
                  <Button
                    size="sm"
                    onClick={addExperience}
                    data-ocid="editor.experience.add_button"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add
                  </Button>
                </div>
                {resume.workExperience.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground border-2 border-dashed border-border rounded-lg">
                    <p className="text-sm">No work experience added yet.</p>
                  </div>
                )}
                {resume.workExperience.map((exp, i) => (
                  <div
                    key={`${exp.company}-${exp.title}-${i}`}
                    className="border border-border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        Experience {i + 1}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeExperience(i)}
                        data-ocid={`editor.experience.delete_button.${i + 1}`}
                        className="w-7 h-7 p-0 text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs">Company</Label>
                        <Input
                          placeholder="Stripe"
                          value={exp.company}
                          onChange={(e) =>
                            updateExperience(i, "company", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Job Title</Label>
                        <Input
                          placeholder="Senior Engineer"
                          value={exp.title}
                          onChange={(e) =>
                            updateExperience(i, "title", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Start Date</Label>
                        <Input
                          placeholder="Jan 2022"
                          value={exp.startDate}
                          onChange={(e) =>
                            updateExperience(i, "startDate", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">End Date</Label>
                        <Input
                          placeholder="Present"
                          value={exp.endDate}
                          onChange={(e) =>
                            updateExperience(i, "endDate", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Description</Label>
                      <Textarea
                        placeholder="Describe your responsibilities and achievements..."
                        value={exp.description}
                        onChange={(e) =>
                          updateExperience(i, "description", e.target.value)
                        }
                        className="mt-1 text-sm min-h-20 resize-none"
                      />
                    </div>
                  </div>
                ))}
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Education</h3>
                  <Button size="sm" onClick={addEducation}>
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add
                  </Button>
                </div>
                {resume.education.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground border-2 border-dashed border-border rounded-lg">
                    <p className="text-sm">No education added yet.</p>
                  </div>
                )}
                {resume.education.map((edu, i) => (
                  <div
                    key={`${edu.school}-${edu.degree}-${i}`}
                    className="border border-border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        Education {i + 1}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeEducation(i)}
                        className="w-7 h-7 p-0 text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs">School</Label>
                        <Input
                          placeholder="UC Berkeley"
                          value={edu.school}
                          onChange={(e) =>
                            updateEducation(i, "school", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Degree</Label>
                        <Input
                          placeholder="B.S. Computer Science"
                          value={edu.degree}
                          onChange={(e) =>
                            updateEducation(i, "degree", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Start Date</Label>
                        <Input
                          placeholder="2015"
                          value={edu.startDate}
                          onChange={(e) =>
                            updateEducation(i, "startDate", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">End Date</Label>
                        <Input
                          placeholder="2019"
                          value={edu.endDate}
                          onChange={(e) =>
                            updateEducation(i, "endDate", e.target.value)
                          }
                          className="mt-1 h-8 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Notes</Label>
                      <Textarea
                        placeholder="GPA, honors, relevant coursework..."
                        value={edu.description}
                        onChange={(e) =>
                          updateEducation(i, "description", e.target.value)
                        }
                        className="mt-1 text-sm min-h-16 resize-none"
                      />
                    </div>
                  </div>
                ))}
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <h3 className="font-semibold mb-3">Skills</h3>
                  <div className="flex gap-2">
                    <Input
                      data-ocid="editor.skills_input"
                      placeholder="Type a skill and press Enter"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter"
                          ? (() => {
                              e.preventDefault();
                              addSkill();
                            })()
                          : null
                      }
                    />
                    <Button onClick={addSkill} size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {resume.skills.map((skill, i) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="gap-1.5 pr-1 text-sm"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        data-ocid={`editor.skills.delete_button.${i + 1}`}
                        className="w-4 h-4 rounded-full hover:bg-foreground/10 flex items-center justify-center"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
                {resume.skills.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No skills added yet. Try adding TypeScript, React, etc.
                  </p>
                )}
              </>
            )}

            {step === 4 && (
              <>
                <h3 className="font-semibold mb-3">Choose a Template</h3>
                <div className="space-y-3">
                  {TEMPLATES.map((t, i) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() =>
                        setResume((r) => ({ ...r, template: t.id }))
                      }
                      data-ocid={`editor.template.item.${i + 1}`}
                      className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left",
                        resume.template === t.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40 hover:bg-secondary/50",
                      )}
                    >
                      <div
                        className={`w-16 h-20 rounded-lg flex-shrink-0 ${t.preview} flex items-center justify-center`}
                      >
                        <div className="w-10 h-13 bg-white rounded shadow-sm p-1.5 space-y-1">
                          <div className="h-1.5 bg-foreground/20 rounded w-full" />
                          <div className="h-1 bg-foreground/10 rounded" />
                          <div className="h-1 bg-foreground/10 rounded w-3/4" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{t.name}</span>
                          {resume.template === t.id && (
                            <Badge className="text-xs">Selected</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {t.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Navigation */}
          <div className="border-t border-border px-6 py-4 flex justify-between gap-3">
            <Button
              variant="outline"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              data-ocid="editor.back_button"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button
                onClick={() => setStep((s) => s + 1)}
                data-ocid="editor.next_button"
              >
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button
                onClick={handleSave}
                disabled={isPending}
                data-ocid="editor.save_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" /> Save Resume
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="flex-1 bg-secondary/30 overflow-y-auto hidden lg:block">
          <div className="sticky top-0 z-10 px-6 py-3 bg-secondary/50 backdrop-blur border-b border-border">
            <p className="text-sm font-medium text-muted-foreground">
              Live Preview
            </p>
          </div>
          <div className="p-6">
            <div
              className="bg-white rounded-xl shadow-md overflow-hidden"
              style={{
                transform: "scale(0.75)",
                transformOrigin: "top center",
                marginBottom: "-25%",
              }}
            >
              <ResumeRenderer resume={resume} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
