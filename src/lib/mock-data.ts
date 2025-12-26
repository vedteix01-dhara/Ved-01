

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

export const myTeamMembers = [
  { id: 'usr-1', name: 'Alice Johnson', employeeId: 'EMP001', email: 'alice.j@example.com', role: 'Frontend Developer', status: 'Online', avatar: '1' },
  { id: 'usr-2', name: 'Bob Williams', employeeId: 'EMP002', email: 'bob.w@example.com', role: 'Backend Developer', status: 'Online', avatar: '2' },
  { id: 'usr-3', name: 'Charlie Brown', employeeId: 'EMP003', email: 'charlie.b@example.com', role: 'UI/UX Designer', status: 'Offline', avatar: '3' },
  { id: 'usr-4', name: 'Diana Miller', employeeId: 'EMP004', email: 'diana.m@example.com', role: 'QA Tester', status: 'Online', avatar: '4' },
  { id: 'usr-5', name: 'Ethan Davis', employeeId: 'EMP005', email: 'ethan.d@example.com', role: 'DevOps Engineer', status: 'Idle', avatar: '5' },
  { id: 'usr-6', name: 'Fiona Green', employeeId: 'EMP006', email: 'fiona.g@example.com', role: 'Project Manager', status: 'Online', avatar: '6' },
];

export const assignedTasks = [
    {
        id: 'task-001',
        title: 'Design the new dashboard layout',
        description: 'Create a high-fidelity mockup for the main employee dashboard, including all required components and responsive states.',
        assignedBy: 'Charlie Brown',
        priority: 'High',
        dueDate: '2024-08-15',
        status: 'In Progress',
        progress: 40,
    },
    {
        id: 'task-002',
        title: 'Develop authentication API endpoints',
        description: 'Implement secure login, signup, and forgot password API endpoints using Node.js and Express.',
        assignedBy: 'Bob Williams',
        priority: 'High',
        dueDate: '2024-08-10',
        status: 'Completed',
        progress: 100,
    },
    {
        id: 'task-003',
        title: 'Fix responsive issues on the landing page',
        description: 'Address all reported bugs related to the mobile and tablet views of the main landing page.',
        assignedBy: 'Alice Johnson',
        priority: 'Medium',
        dueDate: '2024-08-05',
        status: 'In Progress',
        progress: 75,
    },
    {
        id: 'task-004',
        title: 'Write unit tests for the policy engine',
        description: 'Ensure 90%+ test coverage for all functions within the policy enforcement module.',
        assignedBy: 'Diana Miller',
        priority: 'Low',
        dueDate: '2024-08-20',
        status: 'Not Started',
        progress: 0,
    },
];

export const taskDetails = {
    'task-001': {
        ...assignedTasks[0],
        startDate: '2024-08-01',
        updates: [
            { id: 'upd-1', user: 'Charlie Brown', timestamp: '2024-08-01T10:00:00Z', comment: 'Task assigned.', type: 'status' },
            { id: 'upd-2', user: 'You', timestamp: '2024-08-02T14:30:00Z', comment: 'Initial wireframes are complete. Attached for review.', type: 'file', file: { name: 'wireframes_v1.pdf', size: '2.3 MB' } },
            { id: 'upd-3', user: 'You', timestamp: '2024-08-03T11:00:00Z', comment: 'Changed status to In Progress.', type: 'status' },
            { id: 'upd-4', user: 'You', timestamp: '2024-08-04T16:00:00Z', comment: 'Completed the desktop version mockup. Moving to mobile views.', type: 'comment' },
        ]
    }
}

export const liveViewEmployees = [
  { id: '1', name: 'Alice Johnson', role: 'Designer', status: 'Active', avatar: '1', screenUrl: 'https://picsum.photos/seed/lv1/600/338' },
  { id: '2', name: 'Bob Williams', role: 'Developer', status: 'Active', avatar: '2', screenUrl: 'https://picsum.photos/seed/lv2/600/338' },
  { id: '3', name: 'Charlie Brown', role: 'Manager', status: 'Idle', avatar: '3', screenUrl: 'https://picsum.photos/seed/lv3/600/338' },
  { id: '4', name: 'Diana Miller', role: 'QA Tester', status: 'Offline', avatar: '4', screenUrl: 'https://picsum.photos/seed/lv4/600/338' },
  { id: '5', name: 'Ethan Davis', role: 'Developer', status: 'Active', avatar: '5', screenUrl: 'https://picsum.photos/seed/lv5/600/338' },
  { id: '6', name: 'Fiona Green', role: 'DevOps', status: 'Idle', avatar: '6', screenUrl: 'https://picsum.photos/seed/lv6/600/338' },
  { id: '7', name: 'George White', role: 'Designer', status: 'Active', avatar: '7', screenUrl: 'https://picsum.photos/seed/lv7/600/338' },
  { id: '8', name: 'Hannah Black', role: 'Developer', status: 'Offline', avatar: '8', screenUrl: 'https://picsum.photos/seed/lv8/600/338' },
];

export const helpCategories = [
    { id: 'getting-started', title: 'Getting Started', articles: ['how-to-install', 'setting-up-your-team'] },
    { id: 'features', title: 'Features', articles: ['time-tracking-guide', 'understanding-screenshots'] },
    { id: 'billing', title: 'Account & Billing', articles: ['how-to-upgrade', 'manage-subscription'] },
    { id: 'privacy', title: 'Privacy & Security', articles: ['data-privacy', 'security-overview'] },
];

export const helpArticles = [
    { 
      id: 'how-to-install', 
      title: 'How to install the SentinelWatch desktop tracker', 
      isPopular: true,
      category: 'getting-started',
      content: `<h3>Step 1: Download the Tracker</h3><p>First, navigate to the "Download" section of our website and choose the appropriate version for your operating system (Windows, macOS, or Linux).</p><h3>Step 2: Run the Installer</h3><p>Once downloaded, open the installer file. Follow the on-screen instructions to complete the installation process. You may need to grant certain permissions for the application to function correctly.</p><h3>Step 3: Log In</h3><p>After installation, launch the SentinelWatch application and log in using your employee credentials. Once logged in, the tracker will start monitoring your activity automatically based on the policies set by your administrator.</p>`
    },
    { id: 'setting-up-your-team', title: 'Setting up your team for the first time', isPopular: false, category: 'getting-started', content: '<p>Content for setting up your team.</p>' },
    { id: 'time-tracking-guide', title: 'A complete guide to time tracking', isPopular: true, category: 'features', content: '<p>Content for time tracking guide.</p>' },
    { id: 'understanding-screenshots', title: 'Understanding how screenshots work', isPopular: false, category: 'features', content: '<p>Content for understanding screenshots.</p>' },
    { id: 'how-to-upgrade', title: 'How to upgrade your subscription plan', isPopular: true, category: 'billing', content: '<p>Content for upgrading plan.</p>' },
    { id: 'manage-subscription', title: 'Manage your subscription and payment methods', isPopular: false, category: 'billing', content: '<p>Content for managing subscription.</p>' },
    { id: 'data-privacy', title: 'Our commitment to your data privacy', isPopular: false, category: 'privacy', content: '<p>Content for data privacy.</p>' },
    { id: 'security-overview', title: 'Security at SentinelWatch: An Overview', isPopular: false, category: 'privacy', content: '<p>Content for security overview.</p>' },
];

export const blogCategories = [
    { id: 'productivity', name: 'Productivity' },
    { id: 'remote-work', name: 'Remote Work' },
    { id: 'case-studies', name: 'Case Studies' },
    { id: 'company-news', name: 'Company News' },
]

export const blogPosts = [
  {
    slug: '10-tips-for-boosting-team-productivity',
    title: '10 Tips for Boosting Team Productivity in 2024',
    excerpt: 'Discover proven strategies to enhance your team\'s efficiency and output in the modern workplace.',
    image: 'https://picsum.photos/seed/blog1/800/600',
    category: 'Productivity',
    date: 'August 5, 2024',
    author: { name: 'Jane Doe', avatar: 'https://picsum.photos/seed/author1/40/40' },
    content: `
      <p>In today's fast-paced world, team productivity is more important than ever. Here are 10 tips to help your team succeed:</p>
      <ol>
        <li><strong>Set Clear Goals:</strong> Ensure every team member knows what they are working towards.</li>
        <li><strong>Encourage Open Communication:</strong> Use tools like Slack and regular meetings to keep everyone aligned.</li>
        <li><strong>Provide the Right Tools:</strong> Equip your team with the best software, like SentinelWatch, to streamline their workflow.</li>
        <li><strong>Promote a Healthy Work-Life Balance:</strong> Encourage regular breaks and time off to prevent burnout.</li>
        <li><strong>Recognize and Reward Good Work:</strong> Acknowledging hard work can be a huge motivator.</li>
        <li><strong>Foster a Positive Work Environment:</strong> A happy team is a productive team.</li>
        <li><strong>Invest in Training and Development:</strong> Help your team members grow their skills.</li>
        <li><strong>Streamline Workflows:</strong> Identify and eliminate bottlenecks in your processes.</li>
        <li><strong>Embrace Flexibility:</strong> Allow for flexible work hours or remote work options if possible.</li>
        <li><strong>Use Data to Make Decisions:</strong> Leverage productivity data to identify areas for improvement.</li>
      </ol>
      <p>By implementing these strategies, you can create a more productive and engaged team.</p>
    `
  },
  {
    slug: 'the-rise-of-remote-work',
    title: 'The Rise of Remote Work: How to Adapt and Thrive',
    excerpt: 'Remote work is here to stay. Learn how to build a successful remote team culture and infrastructure.',
    image: 'https://picsum.photos/seed/blog2/800/600',
    category: 'Remote Work',
    date: 'July 28, 2024',
    author: { name: 'John Smith', avatar: 'https://picsum.photos/seed/author2/40/40' },
    content: '<p>Content for The Rise of Remote Work...</p>'
  },
  {
    slug: 'case-study-how-acme-corp-increased-efficiency',
    title: 'Case Study: How Acme Corp Increased Efficiency by 30%',
    excerpt: 'A deep dive into how Acme Corp used SentinelWatch to identify bottlenecks and improve their overall productivity.',
    image: 'https://picsum.photos/seed/blog3/800/600',
    category: 'Case Studies',
    date: 'July 21, 2024',
    author: { name: 'Emily White', avatar: 'https://picsum.photos/seed/author3/40/40' },
    content: '<p>Content for Case Study: How Acme Corp Increased Efficiency...</p>'
  },
   {
    slug: 'announcing-sentinelwatch-v3',
    title: 'Announcing SentinelWatch v3.0: A New Era of Productivity',
    excerpt: 'We are thrilled to announce the launch of SentinelWatch v3.0, packed with new features and improvements.',
    image: 'https://picsum.photos/seed/blog4/800/600',
    category: 'Company News',
    date: 'July 15, 2024',
    author: { name: 'Alex Ray', avatar: 'https://picsum.photos/seed/ceo/40/40' },
    content: '<p>Content for Announcing SentinelWatch v3.0...</p>'
  },
  {
    slug: 'managing-distributed-teams-effectively',
    title: 'Managing Distributed Teams Effectively',
    excerpt: 'Learn the best practices for managing teams spread across different time zones and locations.',
    image: 'https://picsum.photos/seed/blog5/800/600',
    category: 'Remote Work',
    date: 'July 10, 2024',
    author: { name: 'Sarah Jones', avatar: 'https://picsum.photos/seed/cto/40/40' },
    content: '<p>Content for Managing Distributed Teams...</p>'
  },
  {
    slug: 'the-psychology-of-productivity',
    title: 'The Psychology of Productivity: What Motivates Us to Work',
    excerpt: 'An exploration of the psychological factors that drive productivity and how to leverage them.',
    image: 'https://picsum.photos/seed/blog6/800/600',
    category: 'Productivity',
    date: 'July 1, 2024',
    author: { name: 'Dr. Alan Grant', avatar: 'https://picsum.photos/seed/author4/40/40' },
    content: '<p>Content for The Psychology of Productivity...</p>'
  }
];
