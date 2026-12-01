/* eslint-disable react/prop-types */
import { EMAIL } from '../data/portfolio';

export default function SupportView({ lang, onOpenWindow }) {
    const permalinkLabel = lang === 'sv' ? 'Öppna som egen sida' : 'Open standalone page';

    return (
        <div className="desk-pane-pad desk-subpage-pane">
            <div>
                <p className="desk-eyebrow">Garagiste – Racing Manager</p>
                <h2 className="desk-section-title">Support</h2>
                <p className="desk-section-lead">
                    Having trouble with Garagiste? I&apos;m happy to help. Reach out via email
                    or check the FAQ below for quick answers.
                </p>
            </div>

            <div className="desk-inset-card desk-support-card">
                <h3>Contact</h3>
                <p>
                    Send me an email and I&apos;ll get back to you as soon as possible.
                    Please include a description of the issue and, if relevant,
                    which device and iOS version you&apos;re running.
                </p>
                <div className="desk-project-actions">
                    <a href={EMAIL} className="desk-btn desk-btn-primary">
                        ✉ johanwilhelmkarlsson@gmail.com
                    </a>
                    {onOpenWindow && (
                        <button type="button" className="desk-btn" onClick={() => onOpenWindow('privacy')}>
                            Privacy Policy
                        </button>
                    )}
                    <a href="/garagiste/support/" className="desk-btn">
                        {permalinkLabel} ↗
                    </a>
                </div>
            </div>

            <div className="desk-inset-card desk-support-card">
                <h3>Frequently Asked Questions</h3>

                <div className="desk-faq-item">
                    <h4>The app crashes on launch</h4>
                    <p>
                        Try restarting your iPhone and relaunching the app.
                        If the issue persists, delete and reinstall from the App Store,
                        then contact me if it still happens.
                    </p>
                </div>

                <div className="desk-faq-item">
                    <h4>My progress was lost</h4>
                    <p>
                        Game data is stored locally on your device.
                        Make sure iCloud backups are enabled so your progress is
                        preserved if you switch phones.
                    </p>
                </div>

                <div className="desk-faq-item">
                    <h4>How do I give feedback or suggest a feature?</h4>
                    <p>
                        Send an email to the address above — all feedback is welcome
                        and actively used to shape future updates.
                    </p>
                </div>

                <div className="desk-faq-item">
                    <h4>How much does the game cost?</h4>
                    <p>
                        Garagiste is a paid app. You pay once and get the full game —
                        no subscriptions, no in-app purchases.
                    </p>
                </div>
            </div>
        </div>
    );
}
