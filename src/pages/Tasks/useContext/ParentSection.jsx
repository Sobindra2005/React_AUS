import { ChildLesson } from './ChildLesson';

export function ParentSection({ lesson, highlight, color }) {
  return (
    <article className={`${color} rounded-lg border border-stone-200 p-5`}>
      <h2 className="text-xl font-semibold">{lesson.title}</h2>
      <div className="mt-4 grid gap-2">
        {lesson.children.map((child) => (
          <ChildLesson key={child} name={child} highlight={highlight} />
        ))}
      </div>
    </article>
  );
}