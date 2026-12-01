/* eslint-disable react/prop-types */
import { PrivacyIcon, RacingDiskIcon, SupportIcon, TrashIcon } from './DesktopIcons';

export default function DesktopDock({
    lang,
    windowItems,
    openWindowIds,
    activeWindowId,
    onOpenWindow,
    onOpenAbout,
}) {
    const aboutLabel = lang === 'sv' ? 'Om portfolio' : 'About';
    const supportLabel = lang === 'sv' ? 'Garagiste-support' : 'Garagiste Support';
    const privacyLabel = lang === 'sv' ? 'Integritetspolicy' : 'Privacy Policy';

    return (
        <nav className="desk-dock-wrap" aria-label={lang === 'sv' ? 'Programfält' : 'Application Dock'}>
            <div className="desk-dock">
                {windowItems.map((item) => {
                    const isOpen = openWindowIds.includes(item.id);
                    const isActive = activeWindowId === item.id;
                    const Icon = item.Icon;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`desk-dock-item ${isOpen ? 'is-open' : ''} ${isActive ? 'is-active' : ''}`}
                            onClick={() => onOpenWindow(item.id)}
                            aria-label={item.label}
                            title={item.label}
                        >
                            <span className="desk-dock-tooltip" aria-hidden="true">{item.label}</span>
                            <Icon size={34} />
                            <span className="desk-dock-dot" aria-hidden="true" />
                        </button>
                    );
                })}

                <span className="desk-dock-sep" aria-hidden="true" />

                <button
                    type="button"
                    className={`desk-dock-item ${openWindowIds.includes('dos') ? 'is-open' : ''} ${activeWindowId === 'dos' ? 'is-active' : ''}`}
                    onClick={() => onOpenWindow('dos')}
                    aria-label="Dreams of Speed"
                    title="Dreams of Speed"
                >
                    <span className="desk-dock-tooltip" aria-hidden="true">Dreams of Speed</span>
                    <RacingDiskIcon size={34} />
                    <span className="desk-dock-dot" aria-hidden="true" />
                </button>

                <button
                    type="button"
                    className={`desk-dock-item ${openWindowIds.includes('support') ? 'is-open' : ''} ${activeWindowId === 'support' ? 'is-active' : ''}`}
                    onClick={() => onOpenWindow('support')}
                    aria-label={supportLabel}
                    title={supportLabel}
                >
                    <span className="desk-dock-tooltip" aria-hidden="true">{supportLabel}</span>
                    <SupportIcon size={34} />
                    <span className="desk-dock-dot" aria-hidden="true" />
                </button>

                <button
                    type="button"
                    className={`desk-dock-item ${openWindowIds.includes('privacy') ? 'is-open' : ''} ${activeWindowId === 'privacy' ? 'is-active' : ''}`}
                    onClick={() => onOpenWindow('privacy')}
                    aria-label={privacyLabel}
                    title={privacyLabel}
                >
                    <span className="desk-dock-tooltip" aria-hidden="true">{privacyLabel}</span>
                    <PrivacyIcon size={34} />
                    <span className="desk-dock-dot" aria-hidden="true" />
                </button>

                <button
                    type="button"
                    className="desk-dock-item"
                    onClick={onOpenAbout}
                    aria-label={aboutLabel}
                    title={aboutLabel}
                >
                    <span className="desk-dock-tooltip" aria-hidden="true">{aboutLabel}</span>
                    <TrashIcon size={34} />
                    <span className="desk-dock-dot" aria-hidden="true" />
                </button>
            </div>
        </nav>
    );
}
