/* eslint-disable react/prop-types */
import { EMAIL } from '../data/portfolio';

export default function DosView({ lang, onOpenWindow }) {
    const permalinkLabel = lang === 'sv' ? 'Öppna som egen sida' : 'Open standalone page';

    return (
        <div className="desk-pane-pad desk-subpage-pane">
            <div className="desk-dos-hero">
                <p className="desk-eyebrow">Project in development</p>
                <h2 className="desk-dos-title">
                    Dreams <span className="desk-accent-text">of Speed</span>
                </h2>
                <p className="desk-dos-intro">
                    <strong>Build your team. Find your line. Chase the dream.</strong>
                    <br />
                    Dreams of Speed is an upcoming racing RPG where you create your own racing team,
                    shape its identity and compete against other players on the road to the top.
                </p>
                <div className="desk-project-actions">
                    <a className="desk-btn desk-btn-primary" href={`${EMAIL}?subject=Dreams%20of%20Speed`}>
                        Stay in the loop
                    </a>
                    {onOpenWindow && (
                        <button type="button" className="desk-btn" onClick={() => onOpenWindow('projekt')}>
                            Explore my work
                        </button>
                    )}
                    <a className="desk-btn" href="/dos/">
                        {permalinkLabel} ↗
                    </a>
                </div>
            </div>

            <div className="desk-dos-status">
                <span className="desk-status-led desk-dos-pulse" aria-hidden="true" />
                <span><strong>Currently building</strong> the first lap</span>
                <span className="desk-dos-code">DS // 001</span>
            </div>

            <div className="desk-dos-grid">
                <article className="desk-inset-card desk-dos-card">
                    <span className="desk-dos-label">01 / Create</span>
                    <h3>Your team, your story</h3>
                    <p>Build a racing team with its own style, ambition and identity.</p>
                </article>
                <article className="desk-inset-card desk-dos-card">
                    <span className="desk-dos-label">02 / Compete</span>
                    <h3>Race for more</h3>
                    <p>Take on other players and turn every race into a step forward.</p>
                </article>
                <article className="desk-inset-card desk-dos-card">
                    <span className="desk-dos-label">03 / Become</span>
                    <h3>Earn your place</h3>
                    <p>Develop your team, make smart choices and chase the perfect season.</p>
                </article>
            </div>
        </div>
    );
}
