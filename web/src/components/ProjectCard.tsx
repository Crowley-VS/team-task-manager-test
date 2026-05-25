import React from "react";

interface Project {
  id: string;
  name: string;
  description?: string;
}

interface Props {
  project: Project;
  onSelect: (id: string) => void;
}

export function ProjectCard({ project, onSelect }: Props) {
  return (
    <div className="project-card" onClick={() => onSelect(project.id)}>
      <h3 className="project-card__name">{project.name}</h3>
      {project.description && (
        <p className="project-card__desc">{project.description}</p>
      )}
    </div>
  );
}
