import Project from "./ProjectElement";
import { SkillsEnum } from "./SkillsEnum";
import './index.css';

export default function ProjectsDashboard() {
    return (
    <div className="p-6">
        <h1 className="text-center text-5xl font-semibold text-gray-100 mb-6 text-center font-sans antialiased">PROJECTS</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Project
                name="Portfolio Website"
                skills={[SkillsEnum.react, SkillsEnum.typescript, SkillsEnum.tailwind]}
                description="A personal site built with React, TypeScript, and TailwindCSS."
                link="https://github.com/Ilutara/PortfolioWebsite"
            />

            <Project
                name="Bible Extension"
                skills={[SkillsEnum.html, SkillsEnum.javascript]}
                description="Chrome extension that automatically looks up Bible references in multiple languages and translations."
                link="https://github.com/Ilutara/BibleExtension"
            />

            <Project
                description="Unnamed project with default name."
            />
        </div>
    </div>
    );
}
