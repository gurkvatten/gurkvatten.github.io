/* eslint-disable react/prop-types */
import { content, typeLabel } from '../data/portfolio';

const typeBadgeClass = {
    education: 'tone-blue',
    work: 'tone-rose',
    milestone: 'tone-green',
};

export default function TimelineView({ lang }) {
    const timeline = content[lang].timeline;
    return (
        <div className="desk-list-wrap">
            <div className="desk-pane-pad desk-pane-pad-tight">
                <h2 id="timeline-title" className="desk-section-title">{timeline.title}</h2>
            </div>

            <ul className="desk-list-rows">
                {timeline.items.map(({ period, type, title, subtitle, body }) => (
                    <li key={`${period}-${title}`} className="desk-list-row">
                        <div className="desk-list-period">{period}</div>
                        <div className="desk-list-main">
                            <h3 className="desk-list-title">{title}</h3>
                            <p className="desk-list-subtitle">{subtitle}</p>
                            {body && <p className="desk-list-body">{body}</p>}
                        </div>
                        <div className="desk-list-type">
                            <span className={`desk-chip desk-chip-sm ${typeBadgeClass[type] || ''}`}>
                                {typeLabel[lang][type]}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
