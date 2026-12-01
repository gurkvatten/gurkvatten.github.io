import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { content, EMAIL, GITHUB, LINKEDIN, profilBild } from '../data/portfolio';

// eslint-disable-next-line react/prop-types
export default function HeroView({ lang }) {
    const t = content[lang].hero;

    return (
        <section id="hero">
            <div className="hero-layout max-w-6xl mx-auto px-5 py-12 md:py-24 grid md:grid-cols-[3fr_2fr] gap-10 items-center">
                <div className="hero-copy p-5 sm:p-9">
                    <span className="chip chip-lcd-highlight font-bold mb-5">{t.available}</span>
                    <h1 className="font-bold mb-4">
                        <span className="block">{t.firstName}</span>
                        <span className="block text-primary">{t.lastName}</span>
                    </h1>
                    <p className="hero-role text-xl md:text-2xl font-bold mb-3">{t.titleRole}</p>
                    <p className="leading-relaxed mb-7 max-w-lg">{t.body}</p>
                    <div className="flex flex-wrap gap-3">
                        <a href={EMAIL} className="btn btn-primary"><FaEnvelope size={13} /> {t.ctaContact}</a>
                        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn"><FaGithub size={13} /> {t.ctaGithub}</a>
                        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn"><FaLinkedin size={13} /> {t.ctaLinkedin}</a>
                    </div>
                </div>
                <div className="hero-portrait mx-auto">
                    <img src={profilBild} alt="Johan Karlsson" className="w-full aspect-square object-cover" />
                </div>
            </div>
        </section>
    );
}
