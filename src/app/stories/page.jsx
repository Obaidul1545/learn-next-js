import StoryCard from '@/components/StoryCard';
import Title from '@/components/Title';
import React from 'react';

const Stories = () => {
  const devStories = [
    {
      id: 1,
      name: 'Arman Hossain',
      designation: 'Frontend Developer',
      company: 'TechNova Solutions',
      experience: '3 years',
      skills: ['JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
      story:
        'Arman started learning web development during his university days. He struggled at first with JavaScript fundamentals but stayed consistent. Every day he solved one problem and built small UI components. After mastering React, he transitioned to Next.js for better performance and SEO. He has a habit of reading documentation and experimenting with new features. His turning point came when he built a dashboard project that impressed his seniors. This boosted his confidence and pushed him to explore more advanced concepts.',
      about:
        'Arman is a passionate frontend developer from Bangladesh who loves building seamless and interactive user interfaces. He believes in learning by doing, which explains his strong portfolio of small experimental projects. Arman prefers working with the React ecosystem and is particularly fascinated by performance optimization and design systems. Outside coding, he enjoys writing tech blogs and sharing tips for beginners. His long-term goal is to become a full-stack developer and contribute to open-source projects that impact thousands of developers. Arman also mentors juniors part-time, helping them break into the tech industry with confidence and practical guidance.',
      image: 'https://randomuser.me/api/portraits/men/11.jpg',
    },
    {
      id: 2,
      name: 'Fatima Ahmed',
      designation: 'UI/UX Engineer',
      company: 'DesignHub Inc.',
      experience: '4 years',
      skills: ['Figma', 'React', 'CSS', 'Adobe XD', 'Motion Design'],
      story:
        'Fatima began her journey as a graphic designer but soon realized her passion lay in interactive design. She taught herself frontend development to bridge the gap between design and implementation. Her breakthrough came when she redesigned an entire e-commerce platform that increased user engagement by 40%. She believes in data-driven design decisions.',
      about:
        'Fatima specializes in creating intuitive user experiences with pixel-perfect implementation. She actively speaks at local design meetups and contributes to design systems. Her side project, a Figma plugin for accessibility checking, gained over 5,000 downloads.',
      image: 'https://randomuser.me/api/portraits/women/12.jpg',
    },
    {
      id: 3,
      name: 'Rahim Khan',
      designation: 'React Developer',
      company: 'DigitalCraft Ltd.',
      experience: '2.5 years',
      skills: ['React', 'Redux', 'Material-UI', 'Firebase', 'Jest'],
      story:
        'Rahim switched careers from mechanical engineering to web development after attending a coding bootcamp. He spent nights building projects to build his portfolio. His persistence paid off when he landed his first job within 6 months of starting his learning journey.',
      about:
        'Rahim focuses on building scalable React applications with clean architecture. He maintains a popular GitHub repository with reusable React hooks and frequently answers Stack Overflow questions related to React state management.',
      image: 'https://randomuser.me/api/portraits/men/13.jpg',
    },
    {
      id: 4,
      name: 'Sadia Rahman',
      designation: 'Frontend Tech Lead',
      company: 'FinTech Solutions',
      experience: '6 years',
      skills: ['Vue.js', 'Nuxt.js', 'Vite', 'D3.js', 'Webpack'],
      story:
        'Sadia started as a junior developer in a small startup and grew to lead a team of 8 developers. She championed the adoption of Vue.js in her company and created comprehensive training materials for her team.',
      about:
        'Sadia is passionate about mentoring and team growth. She writes technical articles on medium about advanced frontend patterns and speaks at conferences about leadership in tech. Her open-source Vue component library has 2k+ stars on GitHub.',
      image: 'https://randomuser.me/api/portraits/women/14.jpg',
    },
    {
      id: 5,
      name: 'Imran Chowdhury',
      designation: 'JavaScript Developer',
      company: 'ByteForge',
      experience: '5 years',
      skills: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'AWS'],
      story:
        'Imran began as a backend developer but transitioned to full-stack to have more control over the user experience. His expertise in both frontend and backend allows him to optimize application performance end-to-end.',
      about:
        "Imran runs a YouTube channel teaching JavaScript concepts to beginners. He's particularly interested in serverless architecture and has deployed several production applications using AWS Lambda and CloudFront.",
      image: 'https://randomuser.me/api/portraits/men/15.jpg',
    },
    {
      id: 6,
      name: 'Nusrat Jahan',
      designation: 'Frontend Architect',
      company: 'CloudScale Tech',
      experience: '7 years',
      skills: ['React', 'TypeScript', 'GraphQL', 'Micro-frontends', 'Testing'],
      story:
        'Nusrat worked her way up from intern to architect by consistently taking on challenging projects. She led the migration of a legacy jQuery application to a modern React micro-frontend architecture.',
      about:
        "Nusrat contributes to open-source testing libraries and advocates for comprehensive test coverage. She's writing a book on scalable frontend architecture patterns and regularly conducts workshops for enterprise teams.",
      image: 'https://randomuser.me/api/portraits/women/16.jpg',
    },
    {
      id: 7,
      name: 'Kamal Hasan',
      designation: 'Mobile Frontend Developer',
      company: 'AppFlow Studios',
      experience: '3 years',
      skills: ['React Native', 'Expo', 'iOS', 'Android', 'Firebase'],
      story:
        'Kamal started with web development but found his true calling in mobile apps when he built a simple habit-tracking app that gained 10k+ downloads on the Play Store.',
      about:
        'Kamal specializes in cross-platform mobile development. He maintains a popular blog about React Native performance optimization and has created several free templates for beginners on GitHub.',
      image: 'https://randomuser.me/api/portraits/men/17.jpg',
    },
    {
      id: 8,
      name: 'Tasnim Akter',
      designation: 'Frontend Developer',
      company: 'EduTech Pro',
      experience: '2 years',
      skills: ['Next.js', 'Tailwind', 'Storybook', 'Cypress', 'Vercel'],
      story:
        "Tasnim graduated with a computer science degree and immediately started working on educational technology. She built an interactive learning platform that's now used by 50+ schools.",
      about:
        'Tasmin is passionate about making education accessible through technology. She volunteers to teach coding to underprivileged children on weekends and has developed several open-source educational tools.',
      image: 'https://randomuser.me/api/portraits/women/18.jpg',
    },
    {
      id: 9,
      name: 'Rafiq Islam',
      designation: 'Senior Frontend Engineer',
      company: 'HealthTech Innovations',
      experience: '4 years',
      skills: ['Angular', 'RxJS', 'NgRx', 'Jasmine', 'Docker'],
      story:
        'Rafiq chose Angular for its strong enterprise backing and never looked back. He built a healthcare dashboard that processes real-time patient data for hospitals across the country.',
      about:
        "Rafiq is an Angular specialist who contributes to the Angular documentation. He's active in the Angular community and organizes local meetups. His healthcare visualization library is used in multiple hospitals.",
      image: 'https://randomuser.me/api/portraits/men/19.jpg',
    },
    {
      id: 10,
      name: 'Jannatul Ferdous',
      designation: 'Frontend Developer',
      company: 'EcoTech Solutions',
      experience: '3 years',
      skills: ['Svelte', 'SvelteKit', 'D3.js', 'Three.js', 'WebGL'],
      story:
        "Jannatul explored multiple frameworks before falling in love with Svelte's simplicity. She created stunning data visualizations for environmental data that gained international recognition.",
      about:
        'Jannatul combines her passion for technology and environmentalism. She builds interactive visualizations that help researchers understand climate data. She speaks at tech conferences about sustainable web development practices.',
      image: 'https://randomuser.me/api/portraits/women/20.jpg',
    },
  ];
  return (
    <div>
      <Title>Welcome to Stories page</Title>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {devStories.map((story) => (
          <StoryCard key={story.id} story={story}></StoryCard>
        ))}
      </div>
    </div>
  );
};

export default Stories;
