import type { ProjectMeta } from '../content/shared';
import { Drawing } from './Drawing';
import { assetUrl } from '../utils/assets';
export function Cover({ project, alt }: { project: ProjectMeta; alt: string }) {
  return project.cover ? <img src={assetUrl(project.cover)} alt={alt} loading="lazy" decoding="async" className="drawing" /> : <Drawing figure={project.figure} label={alt} />;
}
