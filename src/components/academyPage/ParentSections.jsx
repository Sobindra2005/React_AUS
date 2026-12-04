import { useContext } from 'react';
import { ParentSection } from './ParentSection';
import { AcademyContext } from '../../lib/hooks';

export function ParentSections() {
  const { lessons } = useContext(AcademyContext);

  return (
    <section className="grid gap-4 md:grid-cols-3" aria-label="Lesson groups">
      {lessons.map((lesson) => (
        <ParentSection
          key={lesson.title}
          lesson={lesson}
        />
      ))}
    </section>
  );
}