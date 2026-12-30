// Demo-only seeded student accounts stored in browser LocalStorage.
// Passwords here are strictly for frontend demonstration and NOT secure.

export const SEED_USERS = [
  {
    id: 'user_maya',
    name: 'Maya Chen',
    email: 'maya.chen@campus.edu',
    password: 'Password123!',
    campusYear: 'Senior',
    department: 'Computer Science',
    dorm: 'North Residence Hall',
    phone: '(555) 234-8910',
    bio: 'Graduating CS senior clearing out textbooks, desk gear, and electronics before moving out. Always happy to meet at the Student Union!',
    joinedAt: '2025-09-04T10:00:00.000Z',
    verified: true,
    rating: 4.9,
    completedSales: 14,
  },
  {
    id: 'user_daniel',
    name: 'Daniel Okafor',
    email: 'daniel.o@campus.edu',
    password: 'Password123!',
    campusYear: 'Junior',
    department: 'Mechanical Engineering',
    dorm: 'Engineering Commons',
    phone: '(555) 391-4420',
    bio: 'Engineering student who restores campus bikes and sells well-kept lab tools and coursebooks.',
    joinedAt: '2025-10-12T14:20:00.000Z',
    verified: true,
    rating: 4.8,
    completedSales: 9,
  },
  {
    id: 'user_sofia',
    name: 'Sofia Patel',
    email: 'sofia.p@campus.edu',
    password: 'Password123!',
    campusYear: 'Sophomore',
    department: 'Architecture & Design',
    dorm: 'West Campus Loft',
    phone: '(555) 718-3302',
    bio: 'Design major selling studio gear, dorm furniture, and aesthetic essentials. Quick replies between classes.',
    joinedAt: '2026-01-18T09:15:00.000Z',
    verified: true,
    rating: 5.0,
    completedSales: 6,
  },
  {
    id: 'user_liam',
    name: 'Liam Brooks',
    email: 'liam.b@campus.edu',
    password: 'Password123!',
    campusYear: 'Grad Student',
    department: 'Economics',
    dorm: 'South Quad Apartments',
    phone: '(555) 892-1174',
    bio: 'M.S. Econ student finishing thesis. Selling clean electronics, kitchen gear, and fitness equipment.',
    joinedAt: '2025-08-29T16:40:00.000Z',
    verified: true,
    rating: 4.7,
    completedSales: 11,
  },
];

export function stripPassword(user) {
  if (!user) return null;
  const { password: _ignored, ...safe } = user;
  return safe;
}
