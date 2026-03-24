import { Link } from 'react-router';
import Card from '../ui/card';

export default function RoleSelector() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Link to="/register/client">
        <Card className="cursor-pointer transition hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-500">
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/40">
              <svg
                className="h-8 w-8 text-indigo-600 dark:text-indigo-300"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0"
                />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                I'm a Client
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                I want to hire freelancers and post projects
              </p>
            </div>
          </div>
        </Card>
      </Link>

      <Link to="/register/freelancer">
        <Card className="cursor-pointer transition hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-500">
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40">
              <svg
                className="h-8 w-8 text-green-600 dark:text-green-300"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                I'm a Freelancer
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                I want to find work and showcase my skills
              </p>
            </div>
          </div>
        </Card>
      </Link>
    </div>
  );
}
