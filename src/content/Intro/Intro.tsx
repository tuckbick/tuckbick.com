import Headshot from '../../components/Headshot/Headshot';
import data from './data';

import './Intro.css';

export default function Intro() {
    return (
        <section className="intro" aria-label="Introduction">
            {/* Wide screens only; narrower screens show it next to the name in Header. */}
            <Headshot className="intro-headshot" hiddenMedia="(max-width: 1024px)" sizes="207px" priority />
            <div className="intro-text">
                {data.summary.map((content, idx) => <p key={idx}>{content}</p>)}
            </div>
        </section>
    );
}
