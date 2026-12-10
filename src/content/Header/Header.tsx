import Headshot from '../../components/Headshot/Headshot';
import useFavicon from './useFavicon';

import './Header.css';

export default function Header() {
    useFavicon();

    return (
        <header className="header">
            <div className="header-name">
                {/* Narrow screens only; wide screens show it next to the intro text. Decorative: the name is beside it. */}
                <Headshot className="header-headshot" hiddenMedia="(min-width: 1025px)" sizes="79px" decorative />
                <h1>Tucker Bickler</h1>
            </div>
            <nav aria-label="main navigation">
                <ul>
                    <li><a href="#projects">projects</a></li>
                    <li><a href="#work">work</a></li>
                    <li><a href="#contact">contact</a></li>
                </ul>
            </nav>
        </header>
    );
}
