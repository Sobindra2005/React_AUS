
import { useState } from 'react';
import { ParentSections } from '../../components/academyPage/ParentSections';

const sectionColors = ['bg-amber-50', 'bg-sky-50', 'bg-emerald-50'];
const lessons = [
  {
    title: 'Frontend family',
    children: ['React', 'CSS', 'Accessibility'],
  },
  {
    title: 'Backend family',
    children: ['Node.js', 'APIs', 'Databases'],
  },
  {
    title: 'Creative family',
    children: ['Design', 'Writing', 'Photography'],
  },
];

export function AcademyPage() {
  const [highlight, setHighlight] = useState('React');
  const [color, setColor] = useState(sectionColors[0]);

  function randomizeHighlight() {
    const lessonNames = lessons.flatMap((lesson) => lesson.children);
    const randomHighlight = lessonNames[Math.floor(Math.random() * lessonNames.length)];
    const randomColor = sectionColors[Math.floor(Math.random() * sectionColors.length)];

    setHighlight(randomHighlight);
    setColor(randomColor);
  }

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-12 text-stone-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-amber-700">
            prop drilling playground
          </p>
          <h1 className="text-4xl font-bold tracking-tight">A tiny learning tree</h1>
          <p className="mt-3 max-w-2xl text-stone-600">
            The page owns the selected lesson and section color, then passes both through
            intermediate components to each lesson. Context can avoid passing values through
            components that only need to forward them.
          </p>
          <button
            className="mt-5 rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
            type="button"
            onClick={randomizeHighlight}
          >
            Pick a random lesson
          </button>
        </header>

        <ParentSections lessons={lessons} highlight={highlight} color={color} />
      </div>
    </main>
  );
}
