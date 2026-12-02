/* eslint-disable react/prop-types */
import { FaGithub } from 'react-icons/fa';
import { content, JBOY_REPO } from '../data/portfolio';

export default function JBoyView({ lang }) {
    const project = content[lang].jboy;

    return (
        <div className="desk-pane-pad">
            <div className="desk-project-title-row">
                <span className="desk-tag">{project.status}</span>
                <h2 id="jboy-title" className="desk-section-title">JBoy</h2>
            </div>
            <p className="desk-project-copy">{project.intro}</p>
            <div className="desk-project-actions">
                <a href={JBOY_REPO} className="desk-btn desk-btn-primary">
                    <FaGithub size={14} aria-hidden="true" /> {project.sourceLink}
                </a>
            </div>
        </div>
    );
}
