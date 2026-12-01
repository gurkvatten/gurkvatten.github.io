/* eslint-disable react/prop-types */
import { content, typeLabel } from '../data/portfolio';

const typeBadgeClass = {
    education: 'tone-blue',
    work: 'tone-rose',
    milestone: 'tone-green',
};

export default function TimelineView({ lang }) {
    const timeline = content[lang].timeline;
    const colPeriod = lang === 'sv' ? 'Period' : 'Period';
    const colDetails = lang === 'sv' ? 'Roll & Beskrivning' : 'Role & Details';
    const colType = lang === 'sv' ? 'Kategori' : 'Category';

    return (
        <div className="desk-list-wrap">
            <div className="desk-pane-pad desk-pane-pad-tight">
                <h2 className="desk-section-title">{timeline.title}</h2>
            </div>

            <div className="desk-list-header" aria-hidden="true">
                <span>{colPeriod}</span>
                <span>{colDetails}</span>
                <span>{colType}</span>
            </div>

            <ul className="desk-list-rows">
                {timeline.items.map(({ period, type, title, subtitle, body }) => (
                    <li key={`${period}-${title}`} className="desk-list-row">
                        <div className="desk-list-period">{period}</div>
                        <div className="desk-list-main">
                            <div className="desk-list-title-row">
                                <h3 className="desk-list-title">{title}</h3>
                                <span className={`desk-chip desk-chip-sm desk-mobile-only-badge ${typeBadgeClass[type] || ''}`}>
                                    {typeLabel[lang][type]}
                                </span>
                            </div>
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
