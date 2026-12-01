/* eslint-disable react/prop-types */
import { content, skillCategories } from '../data/portfolio';

const categoryTone = {
    mobile: 'tone-blue',
    web: 'tone-rose',
    backend: 'tone-green',
    tools: 'tone-amber',
};

export default function SkillsView({ lang }) {
    const skills = content[lang].skills;

    return (
        <div className="desk-pane-pad">
            <div className="desk-section-header">
                <h2 id="skills-title" className="desk-section-title">{skills.title}</h2>
                <p className="desk-section-lead">{skills.body}</p>
            </div>

            <div className="desk-skills-grid">
                {Object.entries(skillCategories).map(([category, { items }]) => (
                    <fieldset key={category} className="desk-groupbox">
                        <legend className={`desk-groupbox-legend ${categoryTone[category] || ''}`}>
                            {skills.cats[category]}
                        </legend>
                        <div className="desk-chip-wrap">
                            {items.map((skill) => (
                                <span key={skill} className={`desk-chip ${categoryTone[category] || ''}`}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>
        </div>
    );
}
