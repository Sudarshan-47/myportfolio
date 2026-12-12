import { LuArrowUpRight } from 'react-icons/lu';

export default function ProjectLinks({ project }) {
  return (
    <>
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>GitHub <LuArrowUpRight aria-hidden="true" /></a>}
      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>Live demo <LuArrowUpRight aria-hidden="true" /></a>}
    </>
  );
}
