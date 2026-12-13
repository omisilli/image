"use client";

import { useEffect, useState, type ReactNode } from "react";
import { initImage } from "@plusguard/image";
import "@plusguard/image/index.css";

/*
 * Next (App Router). Mount once, high in the tree — the root layout:
 *
 *   <body>
 *       <Images />
 *       {children}
 *   </body>
 *
 * One listener on document sees every image, ones rendered later — on
 * another route, from fetched data — too. It returns its own cleanup.
 *
 * The images themselves need no client code: they can be a Server
 * Component. With next/image, pass data-pg-image straight through:
 *
 *   import Image from "next/image";
 *   import horse from "./horse.jpg";
 *
 *   <div data-pg-image-frame className="pg-imageGroup aspect-[3/2] rounded-lg">
 *       <Image data-pg-image suppressHydrationWarning src={horse} alt="…"
 *              sizes="(width >= 64rem) 33vw, 100vw" />
 *   </div>
 *
 * suppressHydrationWarning: image writes data-pg-image-state as soon as an
 * image loads — before React hydrates it, if it loads first.
 *
 * The pictures are the static example's, in public/images/.
 */
export function Images() {
    useEffect(() => initImage(), []);
    return null;
}

/* A horse of the example, 800 × 533: images/horse-01.jpg … horse-12.jpg. */
const horse = (n: number) => `/images/horse-${String(n).padStart(2, "0")}.jpg`;

/* An image the package looks after: in a framed box or not, with or without
   a fade, lazy or not. */
export function Photo({
    src,
    alt = "",
    frame = true,
    fade,
    lazy,
    className = "box",
}: {
    src: string;
    alt?: string;
    frame?: boolean;
    fade?: true | number;
    lazy?: boolean;
    className?: string;
}) {
    return (
        <div className={`${className} pg-imageGroup`} data-pg-image-frame={frame ? "" : undefined}>
            <img
                data-pg-image
                suppressHydrationWarning
                data-pg-image-fade={fade === true ? "" : fade}
                loading={lazy ? "lazy" : undefined}
                src={src}
                width={800}
                height={533}
                alt={alt}
            />
        </div>
    );
}

function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
    return (
        <figure>
            {children}
            <figcaption>{caption}</figcaption>
        </figure>
    );
}

/*
 * 1 · The box — pg-imageGroup. Every picture, video and icon sits in a box:
 * its size and shape on the box, what is inside filling it (cover;
 * --pg-image-fit: contain for a whole one). An icon keeps its own height,
 * on the svg.
 */
export function Boxes() {
    return (
        <div className="boxes">
            <Figure caption={<><b>A photo</b> · cropped to a square</>}>
                <div className="photo pg-imageGroup">
                    <img src={horse(3)} width={800} height={533} alt="A horse" />
                </div>
            </Figure>
            <Figure caption={<><b>Whole</b> · <code>--pg-image-fit: contain</code></>}>
                <div className="logo pg-imageGroup">
                    <img src={horse(4)} width={800} height={533} alt="A horse, whole" />
                </div>
            </Figure>
            <Figure caption={<><b>An icon</b> · its height on the svg</>}>
                <div className="icon pg-imageGroup">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
                    </svg>
                </div>
            </Figure>
        </div>
    );
}

/* 2 · Framed and not. In a frame the grey is on the frame and the image
   shows whole once loaded; without one the grey is under the image. A
   failed one keeps its box and its grey — no broken-image icon. */
export function Framed() {
    return (
        <div className="grid">
            <Figure caption={<><b>Framed</b> · whole, once loaded</>}>
                <Photo src={horse(1)} alt="A white horse running" />
            </Figure>
            <Figure caption={<><b>No frame</b> · grey underneath</>}>
                <Photo src={horse(2)} alt="A horse under a cloudy sky" frame={false} />
            </Figure>
            <Figure caption={<><b>Framed</b> · missing file</>}>
                <Photo src="/images/missing.jpg" alt="A file that is not there" />
            </Figure>
            <Figure caption={<><b>No frame</b> · broken address</>}>
                <Photo src="https://example.invalid/horse.jpg" alt="An address that does not resolve" frame={false} />
            </Figure>
        </div>
    );
}

/* 3 · Fade, where asked for. None unless the image asks; a bare
   data-pg-image-fade takes the page's --pg-image-fade (400ms), a value is
   the image's own. "Load them again" gives each a new key: React puts
   fresh images on the page, and they show as they did the first time. */
export function Fades() {
    const [round, setRound] = useState(0);
    return (
        <>
            <button type="button" onClick={() => setRound((r) => r + 1)}>
                Load them again
            </button>
            <div className="grid">
                <Figure caption="Framed, not set · at once, like YouTube · recommended">
                    <Photo key={`a${round}`} src={horse(5)} />
                </Figure>
                <Figure caption={<><code>data-pg-image-fade</code> · 400ms</>}>
                    <Photo key={`b${round}`} src={horse(6)} fade />
                </Figure>
                <Figure caption={<><code>data-pg-image-fade=&quot;1200&quot;</code> · slow</>}>
                    <Photo key={`c${round}`} src={horse(7)} fade={1200} />
                </Figure>
            </div>
        </>
    );
}

/* 4 · Added later: the same listener sees them — nothing to call again. */
export function AddedLater() {
    const [count, setCount] = useState(0);
    return (
        <>
            <button type="button" onClick={() => setCount((n) => n + 1)}>
                Add an image
            </button>
            <div className="grid">
                {Array.from({ length: count }, (_, i) => {
                    const n = (i % 12) + 1;
                    return (
                        <Figure key={i} caption={`Added · fades in · horse-${String(n).padStart(2, "0")}.jpg`}>
                            <Photo src={horse(n)} fade />
                        </Figure>
                    );
                })}
            </div>
        </>
    );
}

/* 5 · srcset: three files, 500, 1000 and 1500 wide; sizes says how wide it
   is drawn, the browser picks the smallest that is sharp enough. */
export function Srcset() {
    return (
        <div className="wide pg-imageGroup" data-pg-image-frame>
            <img
                data-pg-image
                suppressHydrationWarning
                src="/images/dinosaur-1000.jpg"
                srcSet="/images/dinosaur-500.jpg 500w, /images/dinosaur-1000.jpg 1000w, /images/dinosaur-1500.jpg 1500w"
                sizes="(width >= 42rem) 40rem, calc(100vw - 2rem)"
                width={1500}
                height={1000}
                alt="A dinosaur skeleton with its width printed on it"
            />
        </div>
    );
}

/* 6 · <picture>: a different image per screen. When the shape changes, each
   <source> carries its own width and height. A source that fails: image
   clears the sources and the grey stays. */
export function Picture() {
    return (
        <div className="wide pg-imageGroup" data-pg-image-frame>
            <picture>
                <source media="(width >= 48rem)" srcSet="/images/city-1000.jpg" width={1000} height={700} />
                <source media="(width >= 36rem)" srcSet="/images/snake-1000.jpg" width={1000} height={667} />
                <img
                    data-pg-image
                    suppressHydrationWarning
                    src="/images/dinosaur-500.jpg"
                    width={500}
                    height={334}
                    alt="A city, a snake or a dinosaur, by screen width"
                />
            </picture>
        </div>
    );
}

export function MissingPicture() {
    return (
        <div className="wide pg-imageGroup" data-pg-image-frame>
            <picture>
                <source srcSet="/images/missing.webp" type="image/webp" />
                <img
                    data-pg-image
                    suppressHydrationWarning
                    src="/images/missing.jpg"
                    width={1000}
                    height={667}
                    alt="A picture whose files are not there"
                />
            </picture>
        </div>
    );
}

/* 7 · Lazy loading, the browser's own: a sideways row, and one inside a
   closed <details> that waits until it opens. */
export function Lazy() {
    return (
        <>
            <div className="slider">
                {[3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <Photo key={n} src={horse(n)} lazy />
                ))}
            </div>
            <p>Inside something closed it waits until that opens — the old &quot;click to load&quot;, with no script.</p>
            <details>
                <summary>Open to load the image</summary>
                <Photo src={horse(11)} alt="A white horse lying in the grass" lazy />
            </details>
        </>
    );
}

/* The example page, as the static one: the same sections, in the same
   order. */
export default function Example() {
    return (
        <main>
            <Images />
            <header>
                <h1>image</h1>
                <p>
                    A grey ground until the image is there, a fade-in where you ask for one, and no broken-image icon
                    when it fails. Loading, sizes and formats stay the browser&apos;s: everything below is plain{" "}
                    <code>&lt;img&gt;</code> and <code>&lt;picture&gt;</code>.
                </p>
            </header>

            <section>
                <h2>The box — pg-imageGroup</h2>
                <p>
                    Every picture, video and icon sits in a box: its size and shape — a fixed height, an{" "}
                    <code>aspect-ratio</code> — on the box, what is inside filling it.
                </p>
                <Boxes />
                <p>
                    Put <code>data-pg-image-frame</code> on the same box for the grey and the showing-when-loaded
                    below: one is the layout, the other the loading.
                </p>
            </section>

            <section>
                <h2>Framed and not</h2>
                <p>
                    In a <code>data-pg-image-frame</code> the grey sits on the frame and the image stays hidden until it
                    has fully loaded, then shows whole. Without one the grey sits on the image itself. A failed one
                    keeps its box and its grey; the address it tried is in <code>data-pg-image-src</code>.
                </p>
                <Framed />
            </section>

            <section>
                <h2>Fade, where asked for</h2>
                <p>
                    No fade unless the image asks. A bare <code>data-pg-image-fade</code> fades it in over the
                    page&apos;s <code>--pg-image-fade</code> — 400ms unless set; with a value it is that image&apos;s
                    own, in milliseconds.
                </p>
                <Fades />
            </section>

            <section>
                <h2>Added later</h2>
                <p>
                    One listener on <code>document</code> sees every image — also the ones rendered afterwards. There is
                    nothing to call again.
                </p>
                <AddedLater />
            </section>

            <section>
                <h2>srcset — the right size for the screen</h2>
                <p>
                    Three files, 500, 1000 and 1500 pixels wide; the number is printed on each. Narrow the window, or
                    open it on a phone, and reload.
                </p>
                <Srcset />
            </section>

            <section>
                <h2>&lt;picture&gt; — a different image per screen</h2>
                <p>Wide screens get the city, middling ones the snake, phones the dinosaur.</p>
                <Picture />
                <p>
                    A <code>&lt;source&gt;</code> that fails: the browser does not fall back to the{" "}
                    <code>&lt;img&gt;</code>&apos;s own <code>src</code>, so image clears the sources and the grey stays.
                </p>
                <MissingPicture />
            </section>

            <section>
                <h2>Lazy loading — the browser&apos;s own</h2>
                <p>
                    <code>loading=&quot;lazy&quot;</code> waits until an image is near the screen. In a sideways slider
                    the far ones wait until scrolled near.
                </p>
                <Lazy />
                <p>
                    And far down the page, it waits for the scroll. An image hidden with <code>display: none</code> is
                    not fetched at all while hidden.
                </p>
            </section>

            <div className="spacer">↓ keep scrolling</div>

            <section>
                <h2>Below the fold</h2>
                <div className="grid">
                    <Figure caption="Fetched only once you scrolled near — not when the page opened">
                        <Photo src={horse(12)} alt="Two horses in a field at sunset" lazy />
                    </Figure>
                </div>
            </section>

            <section>
                <h2>Also</h2>
                <ul>
                    <li>Without JavaScript nothing is hidden: images show as they arrive, with no fade.</li>
                    <li>With reduced motion asked for, framed images appear without fading.</li>
                    <li>
                        Smooth-scrolling libraries that move the real page (Lenis) work as they are: lazy loading
                        follows the real scroll position.
                    </li>
                </ul>
            </section>
        </main>
    );
}
