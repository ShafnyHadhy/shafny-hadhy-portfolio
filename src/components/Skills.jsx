import React from 'react';
import {
    SiClaude, SiDocker, SiExpress, SiGit, SiGooglegemini, SiJavascript, SiLaravel, SiMongodb, SiMysql, SiN8N,
    SiNextdotjs, SiNodedotjs, SiOpenjdk, SiPostgresql, SiPostman, SiReact, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si';
import { Reveal, Section } from './ui';
import { staggerDelay } from '../motion';

const toolkit = [
    { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Laravel', 'Node.js', 'Express.js', 'Java', 'REST APIs'] },
    { group: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { group: 'Tools', items: ['Git', 'Docker', 'Postman', 'Vercel'] },
    {
        group: 'Automation & AI Integration',
        items: ['n8n', 'Gemini API', 'Claude API', 'OCR'],
    },
];

// Technologies with a logo in the set. Concepts such as REST APIs and OCR have none.
const logos = {
    React: SiReact,
    'Next.js': SiNextdotjs,
    TypeScript: SiTypescript,
    JavaScript: SiJavascript,
    'Tailwind CSS': SiTailwindcss,
    Laravel: SiLaravel,
    'Node.js': SiNodedotjs,
    'Express.js': SiExpress,
    Java: SiOpenjdk,
    MySQL: SiMysql,
    PostgreSQL: SiPostgresql,
    MongoDB: SiMongodb,
    Git: SiGit,
    Docker: SiDocker,
    Postman: SiPostman,
    Vercel: SiVercel,
    n8n: SiN8N,
    'Gemini API': SiGooglegemini,
    'Claude API': SiClaude,
};

const Skills = () => (
    <Section id="toolkit" label="Toolkit">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {toolkit.map(({ group, items }, i) => (
                <Reveal key={group} delay={staggerDelay(i)}>
                    <h3 className="text-[20px]">{group}</h3>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-[16px] leading-6">
                        {items.map((item) => {
                            const Logo = logos[item];
                            return (
                                <li key={item} className="group flex items-center gap-2 transition-colors duration-150 hover:text-ink">
                                    {Logo && <Logo aria-hidden="true" size={16} className="shrink-0 text-ink transition-[transform,color] duration-150 group-hover:text-lime motion-safe:group-hover:-translate-y-0.5" />}
                                    {item}
                                </li>
                            );
                        })}
                    </ul>
                </Reveal>
            ))}
        </div>
    </Section>
);

export default Skills;
