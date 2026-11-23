import type { CaseStudy, Discipline } from './vsd-data';

export interface InquiryFormInput {
  name: string;
  email: string;
  organization: string;
  discipline: Exclude<Discipline, 'All'>;
  brief: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjectsByDiscipline(
  projects: CaseStudy[],
  discipline: Discipline
): CaseStudy[] {
  if (discipline === 'All') {
    return projects;
  }
  return projects.filter((project) => project.discipline === discipline);
}

export function getDisciplineCounts(
  projects: CaseStudy[]
): Record<Discipline, number> {
  const counts: Record<Discipline, number> = {
    All: projects.length,
    Aerospace: 0,
    'AI Systems': 0,
    Engineering: 0,
  };

  for (const project of projects) {
    counts[project.discipline] += 1;
  }

  return counts;
}

export function validateInquiryForm(
  input: InquiryFormInput
): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedBrief = input.brief.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (trimmedBrief.length < 15) {
    errors.brief =
      'Please share a concise problem summary (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryReference(date: Date, name: string): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? 'X')
    .join('')
    .padEnd(2, 'X');

  return `VSD-${year}${month}${day}-${initials}`;
}
