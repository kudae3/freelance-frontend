import { Link } from 'react-router';
import type { Project } from '../../types';
import Card from '../ui/card';
import Badge from '../ui/badge';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link to={`/projects/${project.id}`}>
      <Card className="transition hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-500">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {project.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
              {project.description}
            </p>
          </div>
          <Badge
            variant={
              project.status === 'open'
                ? 'success'
                : project.status === 'in_progress'
                  ? 'info'
                  : 'default'
            }
          >
            {project.status}
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span className="font-medium text-gray-900 dark:text-gray-100">
            ${project.min_budget} – ${project.max_budget}
          </span>
          <span>{project.duration} days</span>
          {project.category && (
            <Badge variant="info">{project.category.name}</Badge>
          )}
        </div>

        {project.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.skills.map((skill) => (
              <Badge key={skill.id}>{skill.name}</Badge>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
          <span>
            by {project.client?.profile?.display_name || project.client?.name}
          </span>
          <span>·</span>
          <span>{new Date(project.created_at).toLocaleDateString()}</span>
        </div>
      </Card>
    </Link>
  );
}
