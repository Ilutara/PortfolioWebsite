import { SkillsEnum } from "./SkillsEnum";
import './index.css';

export default function Project({
name = "Project",
skills,
description,
link,
}: {
    name?: string;
    skills?: SkillsEnum[];
    description?: string;
    link?: string;
}) {
    const hoverClass = link ? "hover:text-blue-600 transition-colors" : "";

    return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition-shadow duration-300">
        <h2 className="text-xl font-bold mb-2">
            {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className={hoverClass}>
                    {name}
                </a>
            ) : (
                <span>{name}</span>
            )}
        </h2>
        <div className="flex flex-wrap gap-2 mb-2">
            {skills?.map((skill) => (
                <span key={skill} className="px-2 py-1 bg-gray-200 text-blue-700 rounded-full text-sm">
                    {skill}
                </span>
            ))}
        </div>
        <p className="text-gray-700 text-sm">{description}</p>
    </div>
    );
}