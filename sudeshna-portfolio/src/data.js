import portrait from './photos/portrait.webp'
import mainPhoto from './photos/main.jpg'
import swingPhoto from './photos/swing.jpg'

// All the text on the site lives here. Edit this file to update the portfolio.

export const me = {
  firstName: 'Sudeshna',
  lastName: 'Devkota',
  intro: 'Full-stack developer and BIT student in Kathmandu',
  about: [
    "Hello, I'm Sudeshna, a Full-Stack Developer and 5th-semester BIT student passionate about creating user-friendly digital experiences. I work with ASP.NET MVC, ASP.NET Web Forms, ASP.NET Core MVC, React.js, REST APIs, and SQL Server to build responsive and functional web applications.",
    "Currently, I'm studying at Texas College of Management and IT and working as a Developer at Texas Imaginology, where I collaborate on real-world projects.",
    'I believe in creating software that solves problems and makes life easier. Beyond coding, I enjoy listening to music, watching anime, and exploring new places.',
  ],
  email: 'sudeshnadevkota@gmail.com',
  github: 'github.com/sudeshnadevkota',
  linkedin: 'linkedin.com/in/sudeshna-devkota-757489314',
}

// link is optional: with a link, the project gets a "Visit site" button.
// art: 'travel' | 'portal' | 'library' | 'jobs' (drawings in components/ProjectArt.jsx)
export const projects = [
  {
    name: 'JetSetGo',
    art: 'travel',
    badge: 'First prize',
    text: 'A travel website for Nepal. It shows destinations, the best time to visit each one, and what the trip costs.',
    stack: 'React.js',
  },
  {
    name: 'Learning Portal',
    art: 'portal',
    badge: '400+ students',
    text: 'A learning platform for first-semester students. I connected two college databases through one Express backend and fixed release-signing and network-security issues in the mobile app.',
    stack: '.NET Framework, SQL Server, Express',
    link: 'https://learn.texascollegenepal.com/',
  },
  {
    name: 'Texas Library System',
    art: 'library',
    text: 'A web library for physical books, e-books and articles, built as part of Texas Imaginology.',
    stack: 'C#, ASP.NET Core, SQL Server',
    link: 'https://library.texascollegenepal.com/',
  },
  {
    name: 'Texas Job Portal',
    art: 'jobs',
    text: 'A job board for Texas College of Management and IT. Students search openings by field, and employers log in to post jobs and internships.',
    stack: 'ASP.NET',
    link: 'https://texasjobportal.com/',
  },
]

export const moreProjects = [
  { name: 'MitraDhan-System', text: 'Web and app', stack: 'React, Vite, Tailwind CSS' },
  { name: 'UpacharKhoj', stack: 'TypeScript, Python' },
]

export const skills = [
  { title: 'Frontend', items: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'] },
  { title: 'Backend', items: ['C#', 'ASP.NET Core MVC', 'ASP.NET MVC', 'ASP.NET Web Forms', 'REST APIs', 'Express', 'Python', 'FastAPI (basic)'] },
  { title: 'Databases and tools', items: ['SQL Server', 'GitHub', 'Postman', 'VS Code', 'Visual Studio'] },
  { title: 'Also', items: ['IoT and robotics'] },
]

export const work = {
  role: 'Developer',
  place: 'Texas Imaginology',
  years: 'Now',
  text: 'I work with a team on real projects for the college, including the Texas Library System.',
}

export const education = {
  years: '2024 to present',
  degree: 'Bachelor of Information Technology',
  school: 'Texas College of Management and IT, Kathmandu',
  note: 'Affiliated with Lincoln University College',
  cgpa: '3.72',
  cgpaNote: 'CGPA through 3rd semester',
}

export const photos = {
  portrait: { src: portrait, alt: 'Illustrated portrait of Sudeshna smiling, with long curly dark hair and a pink lace blouse' },
  main: { src: mainPhoto, alt: 'Sudeshna in a white palm-print shirt, standing in a garden' },
  second: { src: swingPhoto, alt: 'Sudeshna in black, sitting on a swing covered in flowers' },
}

// The "Ask me" section. Add, remove or reword questions here.
export const questions = [
  {
    ask: 'What do you do?',
    answer: "I'm a Full-Stack Developer at Texas Imaginology and a 5th-semester BIT student at Texas College of Management and IT. I enjoy building web applications using modern frontend and backend technologies.",
  },
  {
    ask: "What's your best win?",
    answer: 'JetSetGo, a travel website focused on exploring Nepal. It earned first prize in our second-semester React project competition.',
    link: '#projects',
    linkText: 'Explore JetSetGo',
  },
  {
    ask: 'What was challenging to solve?',
    answer: 'One of my challenging projects was the Learning Portal. The platform is now used by over 400 students, making learning resources and academic information more accessible.',
    link: '#projects',
    linkText: 'Explore the Learning Portal',
  },
  {
    ask: 'Which tools do you use?',
    answer: 'I work with ASP.NET Core, ASP.NET MVC, C#, React.js, JavaScript, TypeScript, Express.js, REST APIs, and SQL Server to build full-stack applications.',
    link: '#skills',
    linkText: 'Explore my skills',
  },
  {
    ask: 'How are you in a team?',
    answer: "I value clear communication, collaboration, and responsibility. I enjoy sharing ideas, learning from others, and contributing to shared goals.",
  },
  {
    ask: 'What do you enjoy outside coding?',
    answer: "Beyond technology, I enjoy listening to music, exploring new places and trying different types of foods, and discovering new things.",
  },
]

// art: 'website' | 'system' | 'api' (drawings in components/Build.jsx)
export const builds = [
  { name: 'Websites', art: 'website', text: 'Responsive sites in React.js that are clear and easy to use on any screen.' },
  { name: 'Full systems', art: 'system', text: 'Portals and libraries in ASP.NET, with the pages, the logic and the SQL Server database.' },
  { name: 'APIs', art: 'api', text: 'REST APIs that join databases, websites and mobile apps together.' },
]

export const contact = {
  title: "Let's work together",
  text: 'Have a project, a job or a question? Write and tell me about it.',
}

// "What people say". Fill these in with real quotes from people you worked with.
// Delete a line you don't need. With no lines left, the section hides itself.
// photo is optional: put the picture in src/photos and import it at the top.
export const quotes = [
  { quote: '', name: '', role: '', link: '' },
  { quote: '', name: '', role: '', link: '' },
  { quote: '', name: '', role: '', link: '' },
]
