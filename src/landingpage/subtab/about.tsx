import profilePicture from '../../assets/Gemini_Generated_Image_nwsi8fnwsi8fnwsi.jpeg';
import BarsHeading from '../../components/BarsHeading';
import { SITE } from '../../config/site';

const skills: Record<string, string[]> = {
  Frontend: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
  Backend: ['Django', 'Flask', 'FastAPI'],
  'Database and backend services': [
    'Supabase (Auth, Database, Storage)',
    'Firebase (Auth, Firestore, Realtime Database)',
    'PostgreSQL',
    'MySQL',
  ],
  'DevOps and cloud': ['Docker', 'AWS', 'Vercel', 'Git & GitHub'],
  Tools: ['Git & GitHub', 'VS Code', 'Vite', 'XAMPP', 'Postman'],
};

const About = () => (
  <div className="wrap py-10 sm:py-12">
    <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between md:gap-14">
      <div className="max-w-[640px]">
        <BarsHeading word="about" as="h1" className="mb-6" />
        <p className="text-[18px] leading-snug font-bold">{SITE.name}</p>
        <p className="text-muted">Computer Science Student, Aspiring Developer</p>
        <p className="mt-4 text-[17px] leading-[1.55] text-pretty">
          I am Rhenel Jhon Sajol, a Computer Science student with a strong interest in full-stack web development. I have
          experience with frontend technologies such as React.js, Next.js, TypeScript, and Tailwind CSS, as well as backend
          technologies including Django, Flask, and FastAPI. I also work with Supabase for authentication, databases, and
          backend services. My focus is on building functional systems, writing clean and maintainable code, and continuously
          improving my skills in UI design and real-world web application development.
        </p>
      </div>
      <figure className="w-full max-w-[300px] shrink-0 md:w-[32%]">
        <img
          src={profilePicture}
          alt="Rhenel"
          width={1024}
          height={1024}
          decoding="async"
          className="block w-full h-auto"
          draggable={false}
        />
        <figcaption className="mt-2.5 text-[15px] text-muted text-balance">The home page photo, before it became bars</figcaption>
      </figure>
    </div>

    <section className="mt-12 sm:mt-14">
      <h2 className="mb-4 text-[22px] leading-tight font-bold">Skills</h2>
      {Object.entries(skills).map(([category, items]) => (
        <div key={category} className="row">
          <h3 className="text-muted">{category}</h3>
          <p className="max-w-[62ch]">{items.join(', ')}</p>
        </div>
      ))}
    </section>

    <section className="mt-12 sm:mt-14">
      <h2 className="mb-4 text-[22px] leading-tight font-bold">Details</h2>
      <dl>
        <div className="row">
          <dt className="text-muted">Email</dt>
          <dd><a href={`mailto:${SITE.email}`} className="link wrap-anywhere">{SITE.email}</a></dd>
        </div>
        <div className="row">
          <dt className="text-muted">Phone</dt>
          <dd><a href={`tel:${SITE.phone}`} className="link">{SITE.phone}</a></dd>
        </div>
        <div className="row">
          <dt className="text-muted">Location</dt>
          <dd>{SITE.location}</dd>
        </div>
        <div className="row">
          <dt className="text-muted">College</dt>
          <dd>University of Science and Technology of Southern Philippines</dd>
        </div>
      </dl>
    </section>
  </div>
);

export default About;
