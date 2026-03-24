import type { User } from '../../types';
import FreelancerCard from './FreelancerCard';

interface FreelancerListProps {
  freelancers: User[];
}

export default function FreelancerList({ freelancers }: FreelancerListProps) {
  if (freelancers.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          No verified freelancers found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {freelancers.map((fl) => (
        <FreelancerCard key={fl.id} freelancer={fl} />
      ))}
    </div>
  );
}
