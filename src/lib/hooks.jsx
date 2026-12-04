import { createContext, useState } from "react"

export const AcademyContext = createContext()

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

export function AcademyProvider({ children }) {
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
        <AcademyContext.Provider value={{
            highlight,
            color,
            randomizeHighlight,
            lessons
        }}>
            {children}
        </AcademyContext.Provider>)
}