import { experiences } from '@/data/experiences';

export const EXPERIENCE_STATS = {
  mergedPRs: '30+',
  bountyTotal: '.',
  orgCount: '8+',
} as const;

export type ExperienceEntry = (typeof experiences)[number];

export function isCurrentRole(exp: ExperienceEntry) {
  return 'isCurrent' in exp && exp.isCurrent === true;
}

export function isFeaturedRole(exp: ExperienceEntry) {
  return 'featured' in exp && exp.featured === true;
}

export function partitionExperiences() {
  const current = experiences.filter(isCurrentRole);
  const recent = experiences.filter(
    exp =>
      !isCurrentRole(exp) &&
      /2025|2026/.test(exp.period) &&
      !exp.period.includes('Contributing')
  );
  const openSource = experiences.filter(
    exp => !isCurrentRole(exp) && !recent.includes(exp)
  );

  return { current, recent, openSource };
}
