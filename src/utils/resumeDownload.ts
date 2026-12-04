import type {
  AchievementItem,
  EducationItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export interface ResumePayload {
  profile: ProfileData;
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
}

function escapePdfText(input: string): string {
  return String(input)
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = String(text).split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePdfBlob(payload: ResumePayload): Blob {
  const { profile, education, skills, projects, achievements } = payload;
  const cmds: string[] = [];
  const LEFT = 50;
  const RIGHT = 562;
  let y = 742;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    bold = false,
    rgb: [number, number, number] = [0.09, 0.09, 0.11]
  ) => {
    cmds.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} rg`);
    cmds.push(
      `BT ${bold ? '/F2' : '/F1'} ${size} Tf 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (
    yPos: number,
    rgb: [number, number, number] = [0.85, 0.86, 0.88],
    width = 0.75
  ) => {
    cmds.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} RG ${width} w ${LEFT} ${yPos} m ${RIGHT} ${yPos} l S`);
  };

  const sectionHeader = (title: string) => {
    y -= 10;
    drawText(title, LEFT, y, 10.5, true, [0.145, 0.388, 0.922]);
    y -= 5;
    drawRule(y, [0.85, 0.87, 0.9], 0.6);
    y -= 15;
  };

  drawText(profile.name.toUpperCase(), LEFT, y, 21, true, [0.04, 0.04, 0.05]);
  y -= 18;
  drawText(
    `${profile.title}  |  Electronics Engineering Student`,
    LEFT,
    y,
    11,
    false,
    [0.145, 0.388, 0.922]
  );
  y -= 15;

  const contactParts = [
    `GitHub: ${profile.links.github}`,
    profile.domain ? `Portfolio: ${profile.domain}` : '',
    profile.links.email ? `Email: ${profile.links.email}` : '',
    profile.links.linkedin ? `LinkedIn: ${profile.links.linkedin}` : '',
  ].filter(Boolean);

  drawText(contactParts.join('   |   '), LEFT, y, 9, false, [0.35, 0.36, 0.4]);
  y -= 10;
  drawRule(y, [0.145, 0.388, 0.922], 1.2);
  y -= 14;

  sectionHeader('PROFESSIONAL SUMMARY & OBJECTIVE');
  for (const line of wrapText(profile.introduction, 88)) {
    drawText(line, LEFT, y, 9.8, false, [0.18, 0.19, 0.22]);
    y -= 13.5;
  }
  y -= 3;
  drawText('Career Objective:', LEFT, y, 9.8, true, [0.09, 0.09, 0.11]);
  const objLines = wrapText(profile.careerObjective, 74);
  drawText(objLines[0] || '', LEFT + 92, y, 9.8, false, [0.18, 0.19, 0.22]);
  y -= 13.5;
  for (let i = 1; i < objLines.length; i++) {
    drawText(objLines[i], LEFT, y, 9.8, false, [0.18, 0.19, 0.22]);
    y -= 13.5;
  }

  sectionHeader('EDUCATION');
  for (const edu of education) {
    drawText(edu.institution, LEFT, y, 10.5, true, [0.06, 0.06, 0.08]);
    const metaRight = [
      edu.academicYear,
      edu.gpa ? `GPA: ${edu.gpa}` : '',
      edu.status,
    ]
      .filter(Boolean)
      .join('  |  ');
    drawText(metaRight, 345, y, 9.2, false, [0.32, 0.34, 0.38]);
    y -= 13;
    drawText(edu.degree, LEFT, y, 9.8, false, [0.22, 0.24, 0.28]);
    y -= 14;
    if (edu.highlights && edu.highlights.length > 0) {
      for (const h of edu.highlights) {
        for (const hl of wrapText(`- ${h}`, 88)) {
          drawText(hl, LEFT + 8, y, 9.2, false, [0.3, 0.32, 0.36]);
          y -= 12.5;
        }
      }
    }
    y -= 4;
  }

  sectionHeader('TECHNICAL SKILLS');
  for (const cat of skills) {
    drawText(`${cat.name}:`, LEFT, y, 9.6, true, [0.09, 0.09, 0.11]);
    const wrapped = wrapText(cat.items.map((i) => i.name).join(', '), 58);
    drawText(wrapped[0] || '', LEFT + 175, y, 9.6, false, [0.22, 0.24, 0.28]);
    y -= 14;
    for (let i = 1; i < wrapped.length; i++) {
      drawText(wrapped[i], LEFT + 175, y, 9.6, false, [0.22, 0.24, 0.28]);
      y -= 13.5;
    }
  }

  sectionHeader('PROJECTS');
  for (const proj of projects) {
    drawText(proj.name, LEFT, y, 10.5, true, [0.06, 0.06, 0.08]);
    drawText('Featured Project', 480, y, 9, false, [0.145, 0.388, 0.922]);
    y -= 13.5;
    for (const dl of wrapText(proj.description, 88)) {
      drawText(dl, LEFT, y, 9.6, false, [0.2, 0.22, 0.25]);
      y -= 13;
    }
    drawText(`Repository: ${proj.repository}`, LEFT, y, 9, false, [0.32, 0.34, 0.38]);
    y -= 16;
  }

  sectionHeader('HACKATHON ACHIEVEMENTS');
  for (const ach of achievements) {
    drawText(`${ach.event} - ${ach.project}`, LEFT, y, 10.5, true, [0.06, 0.06, 0.08]);
    drawText(ach.award, 485, y, 9.5, true, [0.145, 0.388, 0.922]);
    y -= 13.5;
    for (const al of wrapText(ach.summary, 88)) {
      drawText(al, LEFT, y, 9.6, false, [0.2, 0.22, 0.25]);
      y -= 13;
    }
    y -= 10;
  }

  const streamContent = `${cmds.join('\n')}\n`;
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}endstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }
  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return new Blob([pdf], { type: 'application/pdf' });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}

export async function downloadResumePdf(
  resumeUrl: string,
  filename: string,
  fallbackPayload: ResumePayload
): Promise<void> {
  try {
    const response = await fetch(resumeUrl, { cache: 'no-store' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.toLowerCase().includes('pdf')) {
      const blob = await response.blob();
      if (blob.size > 0) {
        triggerBlobDownload(blob, filename);
        return;
      }
    }
  } catch {
    // Fall back to client-side PDF generation below
  }

  const generatedBlob = buildResumePdfBlob(fallbackPayload);
  triggerBlobDownload(generatedBlob, filename);
}
