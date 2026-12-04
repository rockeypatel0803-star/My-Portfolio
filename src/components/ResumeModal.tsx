import React, { useEffect } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import type { ResumePayload } from '../utils/resumeDownload';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
  downloaded: boolean;
  data: ResumePayload;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  open,
  onClose,
  onDownload,
  downloaded,
  data,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { profile, education, skills, projects, achievements } = data;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-6 py-4 bg-zinc-50 dark:bg-zinc-950/60">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Curriculum Vitae
            </p>
            <h2
              id="resume-modal-title"
              className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50"
            >
              {profile.name} — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onDownload}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Downloaded PDF</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Formatted Single-Page Paper View */}
        <div className="overflow-y-auto p-6 sm:p-8 bg-zinc-100 dark:bg-zinc-950">
          <div className="mx-auto max-w-[680px] rounded-xl border border-zinc-200 bg-white p-8 sm:p-10 text-zinc-900 shadow-xs">
            {/* Document Header */}
            <div className="border-b-2 border-[#2563EB] pb-4">
              <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                {profile.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#2563EB]">
                {profile.title} · Electronics Engineering Student
              </p>
              <p className="mt-2 text-xs text-zinc-600 flex flex-wrap gap-x-3 gap-y-1">
                <span>GitHub: {profile.links.github}</span>
                {profile.domain && <span>· Portfolio: {profile.domain}</span>}
                {profile.links.email && <span>· Email: {profile.links.email}</span>}
                {profile.links.linkedin && <span>· LinkedIn: {profile.links.linkedin}</span>}
              </p>
            </div>

            {/* Summary */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-[#2563EB] uppercase border-b border-zinc-200 pb-1">
                Professional Summary &amp; Objective
              </h4>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-700">
                {profile.introduction}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                <strong className="text-zinc-950">Career Objective:</strong> {profile.careerObjective}
              </p>
            </div>

            {/* Education */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-[#2563EB] uppercase border-b border-zinc-200 pb-1">
                Education
              </h4>
              <div className="mt-2.5 space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-zinc-950">{edu.institution}</p>
                      <p className="text-[11px] font-mono text-zinc-500">
                        {[edu.academicYear, edu.gpa ? `GPA ${edu.gpa}` : '', edu.status]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </div>
                    <p className="text-xs text-zinc-800">{edu.degree}</p>
                    {edu.highlights?.length > 0 && (
                      <ul className="mt-1 list-disc pl-4 text-[11px] text-zinc-600 space-y-0.5">
                        {edu.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-[#2563EB] uppercase border-b border-zinc-200 pb-1">
                Technical Skills
              </h4>
              <dl className="mt-2.5 space-y-1.5 text-xs">
                {skills.map((cat) => (
                  <div key={cat.id} className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <dt className="sm:col-span-4 font-semibold text-zinc-900">{cat.name}</dt>
                    <dd className="sm:col-span-8 text-zinc-700">
                      {cat.items.map((i) => i.name).join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Projects */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-[#2563EB] uppercase border-b border-zinc-200 pb-1">
                Projects
              </h4>
              <div className="mt-2.5 space-y-2.5">
                {projects.map((proj) => (
                  <div key={proj.name}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-zinc-950">{proj.name}</p>
                      <span className="text-[11px] text-[#2563EB]">Featured Project</span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-700 leading-relaxed">
                      {proj.description}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 break-all">
                      {proj.repository}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-[#2563EB] uppercase border-b border-zinc-200 pb-1">
                Hackathon Achievements
              </h4>
              <div className="mt-2.5 space-y-2">
                {achievements.map((ach, idx) => (
                  <div key={idx}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-zinc-950">
                        {ach.event} — {ach.project}
                      </p>
                      <span className="text-[11px] font-semibold text-[#2563EB]">
                        {ach.award}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-700 leading-relaxed">
                      {ach.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
