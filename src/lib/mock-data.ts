export const teams = [
  {
    id: 'team-design',
    name: 'Product Design',
    manager: 'Jackson Lee',
    managerAvatar: '11',
    memberCount: 8,
    activeMembers: 6,
    productivity: 89,
    description: 'Responsible for UI/UX design and product visuals.',
    members: [
      { name: 'Olivia Martin', role: 'UI/UX Designer', status: 'Active', activity: { active: '6h 12m', idle: '45m' }, productivity: 92, avatar: '10' },
      { name: 'Sophia Brown', role: 'Lead Designer', status: 'Active', activity: { active: '7h 2m', idle: '25m' }, productivity: 95, avatar: '15' },
      { name: 'James Wilson', role: 'UX Researcher', status: 'Inactive', activity: { active: '2h 5m', idle: '1h 30m' }, productivity: 65, avatar: '16' },
    ]
  },
  {
    id: 'team-eng',
    name: 'Engineering',
    manager: 'Isabella Nguyen',
    managerAvatar: '12',
    memberCount: 12,
    activeMembers: 10,
    productivity: 92,
    description: 'Core development team for the main platform.',
    members: [
        { name: 'William Kim', role: 'Frontend Developer', status: 'Active', activity: { active: '8h 1m', idle: '15m' }, productivity: 98, avatar: '13' },
    ]
  },
  {
    id: 'team-qa',
    name: 'Quality Assurance',
    manager: 'Sofia Davis',
    managerAvatar: '14',
    memberCount: 5,
    activeMembers: 5,
    productivity: 85,
    description: 'Ensures product quality through rigorous testing.',
    members: [],
  },
  {
    id: 'team-marketing',
    name: 'Marketing',
    manager: 'Jackson Lee',
    managerAvatar: '11',
    memberCount: 6,
    activeMembers: 4,
    productivity: 78,
    description: 'Manages brand promotion and lead generation.',
    members: [],
  },
];
