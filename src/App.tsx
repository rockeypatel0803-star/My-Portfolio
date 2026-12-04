import { useState } from 'react';
import profileJson from './data/profile.json';
import educationJson from './data/education.json';
import skillsJson from './data/skills.json';
import projectsJson from './data/projects.json';
import achievementsJson from './data/achievements.json';
import certificationsJson from './data/certifications.json';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { downloadResumePdf } from './utils/resumeDownload';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from './types/portfolio';

const profile: ProfileData = profileJson;
const education: EducationItem[] = educationJson.education;
const skillCategories: SkillCategory[] = skillsJson.categories;
const projects: ProjectItem[] = projectsJson.projects;
const achievements: AchievementItem[] = achievementsJson.achievements;
const certifications: CertificationItem[] = certificationsJson.certifications;

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [modalState, setModalState] = useState<{
    project: ProjectItem | null;
    technologies: string[];
  }>({ project: null, technologies: [] });
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  const hasCertifications = certifications.length > 0;
  const resumePayload = {
    profile,
    education,
    skills: skillCategories,
    projects,
    achievements,
  };

  const handleDownloadResume = async () => {
    await downloadResumePdf(profile.resumeUrl, profile.resumeFilename, resumePayload);
    setResumeDownloaded(true);
    window.setTimeout(() => {
      setResumeDownloaded(false);
    }, 2600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B] dark:bg-[#09090B] dark:text-[#FAFAFA] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar name={profile.name} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1">
        <HeroSection
          profile={profile}
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setResumeModalOpen(true)}
          resumeDownloaded={resumeDownloaded}
        />
        <AboutSection profile={profile} />
        <EducationSection items={education} />
        <SkillsSection categories={skillCategories} />
        <ProjectsSection
          projects={projects}
          githubUsername={profile.githubUsername}
          onInspectProject={(project, technologies) =>
            setModalState({ project, technologies })
          }
        />
        <AchievementsSection achievements={achievements} />
        <CertificationsSection certifications={certifications} />
        <ContactSection
          profile={profile}
          sectionNumber={hasCertifications ? '07' : '06'}
          onDownloadResume={handleDownloadResume}
          resumeDownloaded={resumeDownloaded}
        />
      </main>

      <Footer profile={profile} />

      <ProjectModal
        project={modalState.project}
        technologies={modalState.technologies}
        onClose={() => setModalState({ project: null, technologies: [] })}
      />

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onDownload={handleDownloadResume}
        downloaded={resumeDownloaded}
        data={resumePayload}
      />
    </div>
  );
}
