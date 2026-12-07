"use client";

import { useEffect } from "react";
import { initImage } from "@plusguard/image";
import "@plusguard/image/index.css";

/* Mount once, high in the tree — in the root layout, say. Images rendered
   later, on another route or from fetched data, are covered too. */
export function Images() {
    useEffect(() => initImage(), []);
    return null;
}

/* The images themselves need no client code: this part can be a Server
   Component. With next/image, pass data-pg-image straight through:

     import Image from "next/image";
     import horse from "./horse.jpg";

     <div data-pg-image-frame className="pg-imageGroup aspect-[3/2] rounded-lg">
         <Image data-pg-image suppressHydrationWarning src={horse} alt="…"
                sizes="(width >= 64rem) 33vw, 100vw" />
     </div>

   pg-imageGroup: the box every picture, video and icon sits in — its shape
   on the box, the image filling it (cover; --pg-image-fit: contain for a
   whole one). An icon keeps its own height, on the svg.

   suppressHydrationWarning: image writes data-pg-image-state as soon as an
   image loads — before React hydrates it, if it loads first.
*/
export function Example() {
    return (
        <>
            <Images />

            {/* The box — pg-imageGroup: a photo cropped to a square, a whole
                one, an icon at its own height. */}
            <div className="flex flex-wrap items-end gap-6">
                <div className="pg-imageGroup aspect-square h-32 rounded-lg">
                    <img src="/images/horse-03.jpg" width={800} height={533} alt="A horse" />
                </div>
                <div className="pg-imageGroup aspect-video h-32 rounded-lg border [--pg-image-fit:contain]">
                    <img src="/images/horse-04.jpg" width={800} height={533} alt="A horse, whole" />
                </div>
                <div className="pg-imageGroup">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-10 w-auto">
                        <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
                    </svg>
                </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {/* Framed: grey on the frame, the image shows whole once loaded.
                    data-pg-image-fade="" fades it in (400ms, or --pg-image-fade);
                    a value is its own, in ms. Leave it out for no fade. */}
                <div data-pg-image-frame className="pg-imageGroup aspect-[3/2] rounded-lg">
                    <img
                        data-pg-image
                        suppressHydrationWarning
                        data-pg-image-fade=""
                        src="/images/horse-01.jpg"
                        width={800}
                        height={533}
                        alt="A white horse running"
                    />
                </div>

                {/* No frame: grey on the image itself until it is there. Lazy:
                    the browser fetches it when it comes near. A plain box all
                    the same — it has the shape, the image fills it. */}
                <div className="pg-imageGroup aspect-[3/2] rounded-lg">
                    <img
                        data-pg-image
                        suppressHydrationWarning
                        loading="lazy"
                        src="/images/horse-02.jpg"
                        width={800}
                        height={533}
                        alt="A horse under a cloudy sky"
                    />
                </div>

                {/* Failed: stays a grey box, no broken-image icon. Style it further
                    through the state, e.g. data-[pg-image-state=error]:… */}
                <div data-pg-image-frame className="pg-imageGroup aspect-[3/2] rounded-lg">
                    <img
                        data-pg-image
                        suppressHydrationWarning
                        src="/images/missing.jpg"
                        width={800}
                        height={533}
                        alt=""
                    />
                </div>
            </div>
        </>
    );
}
