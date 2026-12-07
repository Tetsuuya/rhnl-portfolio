import about from '../assets/bars/about.svg';
import experience from '../assets/bars/experience.svg';
import projects from '../assets/bars/projects.svg';
import stack from '../assets/bars/stack.svg';
import talk from '../assets/bars/talk.svg';

// Titles drawn as run-length encoded bars. `width` and `height` are the SVG's own size;
// `shown` is the width in px on larger screens.
const WORDS = {
  about: { src: about, label: 'About', width: 422.8, height: 120, shown: 211 },
  experience: { src: experience, label: 'Experience', width: 799.7, height: 120, shown: 400 },
  projects: { src: projects, label: 'Projects', width: 584.8, height: 120, shown: 292 },
  stack: { src: stack, label: 'Tech stack', width: 786, height: 120, shown: 393 },
  talk: { src: talk, label: 'Let’s talk', width: 780.2, height: 110, shown: 580 },
} as const;

interface BarsHeadingProps {
  word: keyof typeof WORDS;
  as?: 'h1' | 'h2';
  className?: string;
}

const BarsHeading = ({ word, as: Tag = 'h2', className = 'mb-8' }: BarsHeadingProps) => {
  const { src, label, width, height, shown } = WORDS[word];
  return (
    <Tag className={`leading-none ${className}`}>
      <img
        src={src}
        alt={label}
        width={width}
        height={height}
        className="block h-auto max-w-full w-[calc(var(--shown)*0.8)] sm:w-(--shown)"
        style={{ '--shown': `${shown}px` } as React.CSSProperties}
        draggable={false}
      />
    </Tag>
  );
};

export default BarsHeading;
