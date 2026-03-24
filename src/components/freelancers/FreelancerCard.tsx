import { Link } from 'react-router';
import type { User } from '../../types';
import Card from '../ui/card';
import Badge from '../ui/badge';
import { MdVerified } from 'react-icons/md';

interface FreelancerCardProps {
  freelancer: User;
}

const levelVariant: Record<string, 'default' | 'success' | 'warning' | 'info'> = {
  junior: 'default',
  mid: 'info',
  senior: 'success',
};

export default function FreelancerCard({ freelancer }: FreelancerCardProps) {
  const fl = freelancer.freelancer;

  return (
    <Link to={`/freelancers/${freelancer.id}`}>
      <Card className="transition hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-500">
        <div className="flex items-start gap-4">
            {freelancer.profile?.avatar ? (
            <img
                src={freelancer.profile.avatar}
                alt={freelancer.profile?.display_name || freelancer.name}
                className="h-16 w-16 rounded-full object-cover"
            />
            ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                {freelancer.name.charAt(0).toUpperCase()}
            </div>
            )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {freelancer.profile?.display_name || freelancer.name}
              </h3>
              {fl?.experience_level && (
                <Badge variant={levelVariant[fl.experience_level] || 'default'}>
                  {fl.experience_level}
                </Badge>
              )}
              {freelancer.is_verified && (
                <Badge variant="success" className='flex flex-row gap-1'>Verified <MdVerified /></Badge>
              )}
            </div>
            {fl?.category && (
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                {fl.category.name}
              </p>
            )}
            {fl?.bio && (
              <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
                {fl.bio}
              </p>
            )}
            {freelancer.skills.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {freelancer.skills.map((skill) => (
                  <Badge key={skill.id}>{skill.name}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
