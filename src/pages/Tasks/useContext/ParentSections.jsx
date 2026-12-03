import { ParentSection } from './ParentSection';

export function ParentSections({ lessons, highlight, color }) {
  return (
    <section className="grid gap-4 md:grid-cols-3" aria-label="Lesson groups">
      {lessons.map((lesson) => (
        <ParentSection
          key={lesson.title}
          lesson={lesson}
          highlight={highlight}
          color={color}
        />
      ))}
    </section>
  );
}