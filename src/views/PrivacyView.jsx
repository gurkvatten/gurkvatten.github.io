/* eslint-disable react/prop-types */
import { EMAIL } from '../data/portfolio';

export default function PrivacyView({ lang, onOpenWindow }) {
    const permalinkLabel = lang === 'sv' ? 'Öppna som egen sida' : 'Open standalone page';

    return (
        <div className="desk-pane-pad desk-policy-pane">
            <div className="desk-policy-top">
                <div>
                    <p className="desk-eyebrow">Garagiste – Racing Manager</p>
                    <h2 className="desk-section-title">Privacy Policy</h2>
                    <p className="desk-policy-updated">Last updated: October 21, 2026</p>
                </div>
                <div className="desk-project-actions">
                    {onOpenWindow && (
                        <button type="button" className="desk-btn" onClick={() => onOpenWindow('support')}>
                            Support
                        </button>
                    )}
                    <a href="/garagiste/privacy/" className="desk-btn">
                        {permalinkLabel} ↗
                    </a>
                </div>
            </div>

            <div className="desk-policy-highlight">
                <span aria-hidden="true">🔒</span>
                <p>
                    <strong>Garagiste does not collect, store, or share any personal data.</strong>
                    No account is required. No analytics are gathered. No data ever leaves your device.
                </p>
            </div>

            <div className="desk-policy-sections">
                <section>
                    <h3>Information We Collect</h3>
                    <p>
                        We collect <strong>no information whatsoever</strong>.
                        Garagiste does not collect, transmit, or share any personal information,
                        usage data, device identifiers, or any other data from users.
                    </p>
                </section>

                <section>
                    <h3>Scope</h3>
                    <p>
                        This privacy policy applies to the Garagiste – Racing Manager app on all
                        platforms where it is available, including iOS (App Store) and
                        Android (Google Play).
                    </p>
                </section>

                <section>
                    <h3>Data Storage</h3>
                    <p>
                        All game data (your team, progress, and settings) is stored exclusively on
                        your local device. This data is yours and never leaves your device and is
                        never sent to us or to any server.
                    </p>
                    <p>
                        The only exception is your device&apos;s own system backup, if you have it
                        turned on: on iOS this is Apple&apos;s iCloud backup, and on Android this is
                        Google&apos;s Android backup service. These backups are handled entirely by
                        Apple or Google under their own privacy policies, and we have no access
                        to them.
                    </p>
                </section>

                <section>
                    <h3>Permissions and Device Data</h3>
                    <p>
                        Garagiste does not access your contacts, location, camera, microphone,
                        photos, files, advertising ID, or any other personal or sensitive device
                        data.
                    </p>
                </section>

                <section>
                    <h3>Sharing of Data</h3>
                    <p>
                        Because no data is collected, no data is sold, shared with, or disclosed
                        to any third parties — including advertisers, analytics providers, or
                        data brokers.
                    </p>
                </section>

                <section>
                    <h3>Deleting Your Data</h3>
                    <p>
                        All game data lives on your device. You can delete it at any time by
                        uninstalling the app, or on Android by clearing the app&apos;s storage in
                        your device settings.
                    </p>
                </section>

                <section>
                    <h3>Third-Party Services</h3>
                    <p>
                        Garagiste does not integrate any third-party analytics, advertising,
                        tracking, or data collection services. There are no SDKs in the app
                        that collect data.
                    </p>
                </section>

                <section>
                    <h3>Children&apos;s Privacy</h3>
                    <p>
                        Because Garagiste collects no data at all, it is safe for users of all ages.
                        We do not knowingly collect information from children or anyone else.
                    </p>
                </section>

                <section>
                    <h3>Changes to This Policy</h3>
                    <p>
                        If this policy ever changes — for example, if a feature is added that
                        involves data collection — this page will be updated and the
                        &quot;Last updated&quot; date above will reflect the change.
                    </p>
                </section>

                <section>
                    <h3>Contact</h3>
                    <p>
                        Questions about this privacy policy? Reach out at{' '}
                        <a href={EMAIL} className="desk-inline-link">johanwilhelmkarlsson@gmail.com</a>.
                    </p>
                </section>
            </div>
        </div>
    );
}
