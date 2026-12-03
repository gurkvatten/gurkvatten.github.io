import {
    FaCar, FaTrophy, FaChartLine, FaGamepad,
} from 'react-icons/fa';
import profilBild from '../assets/johan-profil.jpeg';
import garagisteIcon from '../assets/garagisteicon1.png';
import screenshotLiveRace from '../assets/screenshot-liverace.png';
import screenshotTeamDashboard from '../assets/screenshot-teamdashboard.png';
import screenshotTeamSelection from '../assets/screenshot-teamselection.png';
import screenshotUpgrades from '../assets/screenshot-upgrades.png';

export const GITHUB = 'https://github.com/gurkvatten';
export const JBOY_REPO = `${GITHUB}/jboy`;
export const LINKEDIN = 'https://www.linkedin.com/in/johan-karlsson-871537223';
export const EMAIL = 'mailto:johanwilhelmkarlsson@gmail.com';
export const APPSTORE = 'https://apps.apple.com/se/app/garagiste/id6743622569';
export { profilBild, garagisteIcon };

export const content = {
    sv: {
        hero: {
            firstName: 'Johan',
            lastName: 'Karlsson',
            titleRole: 'Utvecklare',
            available: 'Öppen för möjligheter',
            body: 'Jag heter Johan och pluggar till Javautvecklare med en bakgrund inom mobilutveckling. På fritiden bygger jag Garagiste, ett racingspel där du leder ditt eget stall. Just nu bygger jag också en Game Boy-emulator och experimenterar med att skapa ett eget Game Boy-spel.',
            ctaContact: 'Kontakta Mig',
            ctaGithub: 'GitHub',
            ctaLinkedin: 'LinkedIn',
        },
        skills: {
            title: 'Färdigheter',
            body: 'Från mobil till webb – jag bygger i hela stacken.',
            cats: {
                mobile: 'Mobil',
                web: 'Webb',
                backend: 'Backend',
                tools: 'Verktyg',
            },
        },
        timeline: {
            title: 'Erfarenhet & Utbildning',
            items: [
                {
                    period: '2026 – Idag',
                    title: 'Praktik',
                    subtitle: 'MobilityGuard',
                    body: 'Under min LIA arbetar jag med backendutveckling.',
                    type: 'education',
                },
                {
                    period: '2025 – Idag',
                    title: 'Yrkeshögskola',
                    subtitle: 'IT Högskolan – Javautvecklare',
                    body: 'Just nu pluggar jag Java.',
                    type: 'education',
                },
                {
                    period: '2024',
                    title: 'Frontend Utvecklare',
                    subtitle: 'Eventstaden',
                    body: 'Jobbade med frontendkomponenter i Flutter.',
                    type: 'work',
                },
                {
                    period: '2022 – 2024',
                    title: 'Yrkeshögskoleexamen',
                    subtitle: 'Folkuniversitetet – Mobilapplikationsutvecklare',
                    body: 'Fokus på Swift, Kotlin och lite backend.',
                    type: 'education',
                },
                {
                    period: '2022',
                    title: 'Karriärstart',
                    subtitle: 'Startade karriären inom tech!',
                    body: '',
                    type: 'milestone',
                },
            ],
        },
        jboy: {
            status: 'Tidig utveckling',
            intro: 'Jag bygger en Game Boy-emulator från grunden i Java. Det är ett eget projekt där jag lär mig mer om datorarkitektur, emulering och testning.',
            sourceLink: 'Se källkoden på GitHub',
        },
        gameBoyGame: {
            title: 'Namnlöst Game Boy-spel',
            status: 'Tidig utveckling',
            intro: 'Jag experimenterar med att skapa ett spel till Game Boy i GB Studio och gör pixelgrafiken i Aseprite.',
        },
        news: {
            titleLead: 'Nyheter &',
            titleHighlight: 'vad jag gör nu',
            archive: 'Alla inlägg',
            read: 'Läs inlägget',
        },
        project: {
            titleLead: 'Garagiste',
            titleHighlight: 'Racing Manager',
            intro: 'Har du vad som krävs för att leda ett stall till toppen? Ta rollen som Team Principal i detta strategiska managerspel. Du bestämmer taktiken, du bygger bilen, och du tar konsekvenserna.',
            ctaPrimary: 'Ladda ner på App Store',
            releaseLabel: 'v2.1',
            features: [
                {
                    icon: FaCar,
                    title: 'Intensiva Race',
                    description: 'Följ loppen varv för varv. Dina förare reagerar på omgivningen, gör vågade omkörningar och kämpar om varje position.',
                },
                {
                    icon: FaChartLine,
                    title: 'Strategiska Beslut',
                    description: 'När börjar däcken ta slut? Är det dags för en undercut? Dina beslut från depån avgör om det blir vinst eller förlust.',
                },
                {
                    icon: FaTrophy,
                    title: 'Bygg ditt arv',
                    description: 'Starta från botten och arbeta dig uppåt. Investera prispengar i bilen, anställ bättre förare och ta ditt stall till toppen.',
                },
                {
                    icon: FaGamepad,
                    title: 'Oförutsägbart',
                    description: 'Precis som i verkligheten kan allt hända. Väderomslag, krascher och Safety Cars kan vända strategin.',
                },
            ],
            tags: ['Manager Game', 'Strategy', 'Racing', 'KMP'],
            screenshotsLead: 'En titt in i',
            screenshotsHighlight: 'depån',
            screenshots: [
                {
                    title: 'Live Race',
                    description: 'Följ spänningen i realtid från depån',
                    src: screenshotLiveRace,
                },
                {
                    title: 'Team Dashboard',
                    description: 'Håll koll på stallets status och resultat',
                    src: screenshotTeamDashboard,
                },
                {
                    title: 'Team Selection',
                    description: 'Välj förare och strategi inför helgen',
                    src: screenshotTeamSelection,
                },
                {
                    title: 'Upgrades',
                    description: 'Utveckla bilen och maximera prestanda',
                    src: screenshotUpgrades,
                },
            ],
            releaseTitle: 'Redo att köra?',
            releaseBody: 'Garagiste finns nu i App Store och i stängt test på Android. Ladda ner och ta ditt stall till toppen!',
            releaseLink: 'Hämta Garagiste på App Store →',
        },
        footer: {
            role: 'Utvecklare',
            copyright: '© 2025 Johan Karlsson. Byggd med DaisyUI & Tailwind CSS.',
        },
    },
    en: {
        hero: {
            firstName: 'Johan',
            lastName: 'Karlsson',
            titleRole: 'Developer',
            available: 'Open to opportunities',
            body: 'I’m Johan. I’m studying to become a Java developer and have a background in mobile development. In my spare time, I work on Garagiste, a racing game where you run your own team. I’m also building a Game Boy emulator and experimenting with making my own Game Boy game.',
            ctaContact: 'Contact Me',
            ctaGithub: 'GitHub',
            ctaLinkedin: 'LinkedIn',
        },
        skills: {
            title: 'Skills',
            body: 'From mobile to web — I build across the full stack.',
            cats: {
                mobile: 'Mobile',
                web: 'Web',
                backend: 'Backend',
                tools: 'Tools',
            },
        },
        timeline: {
            title: 'Experience & Education',
            items: [
                {
                    period: '2026 – Present',
                    title: 'Internship',
                    subtitle: 'MobilityGuard',
                    body: 'I work on backend development during my internship.',
                    type: 'education',
                },
                {
                    period: '2025 – Present',
                    title: 'Vocational College',
                    subtitle: 'IT Högskolan – Java Developer',
                    body: 'Currently studying Java.',
                    type: 'education',
                },
                {
                    period: '2024',
                    title: 'Frontend Developer',
                    subtitle: 'Eventstaden',
                    body: 'Worked on frontend components in Flutter.',
                    type: 'work',
                },
                {
                    period: '2022 – 2024',
                    title: 'Vocational Degree',
                    subtitle: 'Folkuniversitetet – Mobile App Developer',
                    body: 'Focus on Swift, Kotlin, and some backend.',
                    type: 'education',
                },
                {
                    period: '2022',
                    title: 'Career Start',
                    subtitle: 'Started my career in tech!',
                    body: '',
                    type: 'milestone',
                },
            ],
        },
        jboy: {
            status: 'Early development',
            intro: 'I’m building a Game Boy emulator from scratch in Java. It’s a personal project to learn more about computer architecture, hardware emulation, and software testing.',
            sourceLink: 'View source on GitHub',
        },
        gameBoyGame: {
            title: 'Untitled Game Boy game',
            status: 'Early development',
            intro: 'I’m experimenting with making a Game Boy game in GB Studio and creating the pixel art in Aseprite.',
        },
        news: {
            titleLead: 'News &',
            titleHighlight: "what I'm working on",
            archive: 'All posts',
            read: 'Read the post',
        },
        project: {
            titleLead: 'Garagiste',
            titleHighlight: 'Racing Manager',
            intro: 'Do you have what it takes to lead a team to the top? Take the role of Team Principal in this strategic manager game. You set the tactics, you build the car, and you live with the results.',
            ctaPrimary: 'Download on App Store',
            releaseLabel: 'v2.1',
            features: [
                {
                    icon: FaCar,
                    title: 'Intense Races',
                    description: 'Follow races lap by lap. Your drivers react to the surroundings, make bold overtakes, and fight for every position.',
                },
                {
                    icon: FaChartLine,
                    title: 'Strategic Decisions',
                    description: 'When do the tires fade? Is it time for an undercut? Your pit wall calls decide wins and losses.',
                },
                {
                    icon: FaTrophy,
                    title: 'Build Your Legacy',
                    description: 'Start from the bottom and rise up. Reinvest prize money, hire better drivers, and take your team to a championship.',
                },
                {
                    icon: FaGamepad,
                    title: 'Unpredictable',
                    description: 'Just like real life, anything can happen. Weather swings, crashes, and safety cars can flip the strategy.',
                },
            ],
            tags: ['Manager Game', 'Strategy', 'Racing', 'KMP'],
            screenshotsLead: 'A peek into the',
            screenshotsHighlight: 'pit',
            screenshots: [
                {
                    title: 'Live Race',
                    description: 'Follow the action live from the pit wall',
                    src: screenshotLiveRace,
                },
                {
                    title: 'Team Dashboard',
                    description: "Track your team's status and results",
                    src: screenshotTeamDashboard,
                },
                {
                    title: 'Team Selection',
                    description: 'Choose drivers and strategy for the weekend',
                    src: screenshotTeamSelection,
                },
                {
                    title: 'Upgrades',
                    description: 'Develop the car and maximize performance',
                    src: screenshotUpgrades,
                },
            ],
            releaseTitle: 'Ready to race?',
            releaseBody: 'Garagiste is now available on the App Store and in closed testing for Android. Download it and lead your team to the championship!',
            releaseLink: 'Get Garagiste on the App Store →',
        },
        footer: {
            role: 'Developer',
            copyright: '© 2025 Johan Karlsson. Built with DaisyUI & Tailwind CSS.',
        },
    },
};

export const skillCategories = {
    mobile: {
        items: ['Swift', 'SwiftUI', 'Kotlin', 'Flutter', 'iOS', 'Android'],
        headingClass: 'text-primary',
        chipClass: '',
    },
    web: {
        items: ['React', 'Tailwind CSS', 'Node.js', 'HTML/CSS'],
        headingClass: 'text-secondary',
        chipClass: 'chip-rose',
    },
    backend: {
        items: ['Java', 'Spring Boot', 'Quarkus', 'SQL', 'REST APIs'],
        headingClass: 'text-accent',
        chipClass: 'chip-lcd-highlight',
    },
    tools: {
        items: ['Docker', 'CI/CD', 'Git', 'Xcode', 'Android Studio'],
        headingClass: 'text-base-content/45',
        chipClass: 'chip-lcd',
    },
};
export const typeStyle = {
    education: '',
    work: 'chip-rose',
    milestone: 'chip-lcd-highlight',
};
export const typeLabel = {
    sv: {
        education: 'Utbildning',
        work: 'Arbete',
        milestone: 'Milstolpe',
    },
    en: {
        education: 'Education',
        work: 'Work',
        milestone: 'Milestone',
    },
};
