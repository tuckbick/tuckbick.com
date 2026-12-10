import intro from '../../content/Intro/data';

import './Headshot.css';

/** A 1×1 transparent GIF: a `<source>` with it stops the browser fetching the photo where the copy is hidden. */
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

interface HeadshotProps {
    className: string
    /** Media query where this copy is hidden (also hide it there in CSS). Nothing is downloaded there. */
    hiddenMedia: string
    /** Displayed width, for srcset selection. Keep in sync with the CSS. */
    sizes: string
    /** Empty alt text, for a copy next to the name. */
    decorative?: boolean
    /** fetchpriority="high", for the copy that is the LCP element. */
    priority?: boolean
}

/**
 * The headshot from src/content/Intro/data.ts (files from scripts/make-headshot.mjs).
 * It is rendered in two places, one per screen width, so each copy blanks itself out where it's hidden.
 */
export default function Headshot({ className, hiddenMedia, sizes, decorative = false, priority = false }: HeadshotProps) {
    const { headshot } = intro;
    const base = `/${headshot.src.replace(/\.jpe?g$/i, '')}`;
    const w = headshot.width;

    return (
        <picture className={`headshot ${className}`}>
            <source media={hiddenMedia} srcSet={BLANK} />
            <source type="image/webp" srcSet={`${base}.webp ${w}w, ${base}@2x.webp ${w * 2}w`} sizes={sizes} />
            <img
                src={`${base}.jpg`}
                srcSet={`${base}.jpg ${w}w, ${base}@2x.jpg ${w * 2}w`}
                sizes={sizes}
                width={headshot.width}
                height={headshot.height}
                alt={decorative ? '' : headshot.alt}
                fetchPriority={priority ? 'high' : undefined}
            />
        </picture>
    );
}
