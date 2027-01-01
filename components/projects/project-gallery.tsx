"use client";

import Image, { getImageProps } from "next/image";
import {
  type KeyboardEvent,
  type TouchEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";

export type ProjectImage = {
  /** Without it, the image only appears on upright phones. */
  src?: string;
  /** Shown instead of `src` when the gallery opens on an upright phone. */
  portrait: string;
  caption: string;
  /** Crops both ends evenly instead of keeping the top. */
  center?: boolean;
};

const phone = "(max-width: 767px) and (orientation: portrait)";

function subscribeToPhone(onChange: () => void) {
  const query = window.matchMedia(phone);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const control = "text-zinc-400 transition-colors hover:text-white";

export function ProjectGallery({
  title,
  images: allImages,
  showCount = true,
}: {
  title: string;
  images: readonly ProjectImage[];
  /** Shows "[view N images]" under the thumbnail. */
  showCount?: boolean;
}) {
  const thumbRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [position, setPosition] = useState(0);
  const onPhone = useSyncExternalStore(
    subscribeToPhone,
    () => window.matchMedia(phone).matches,
    () => false,
  );
  const images = onPhone ? allImages : allImages.filter((image) => image.src);
  // Turning the phone can leave fewer images than the current position.
  const index = Math.min(position, images.length - 1);
  const cover = allImages.find((image) => image.src)?.src;

  // Morphs the thumbnail into the large image, where the browser supports it.
  function morph(
    from: HTMLElement | null,
    to: HTMLElement | null,
    update: () => void,
  ) {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!from || !to || reduced || !document.startViewTransition) {
      update();
      return;
    }
    from.style.viewTransitionName = "project-image";
    const transition = document.startViewTransition(() => {
      from.style.viewTransitionName = "";
      to.style.viewTransitionName = "project-image";
      update();
    });
    const clear = () => {
      to.style.viewTransitionName = "";
    };
    transition.finished.then(clear, clear);
  }

  function open() {
    morph(thumbRef.current, stageRef.current, () => {
      flushSync(() => setPosition(0));
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      dialog.showModal();
      // Otherwise the browser focuses [close] and draws its focus ring on it.
      dialog.focus();
    });
  }

  function close() {
    morph(stageRef.current, thumbRef.current, () => dialogRef.current?.close());
  }

  function move(offset: number) {
    setPosition((index + offset + images.length) % images.length);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  }

  function onTouchStart(event: TouchEvent) {
    const { clientX: x, clientY: y } = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x, y } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    // While zoomed in, one finger pans the image instead of swiping.
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
    if (stageRef.current) {
      stageRef.current.style.touchAction = zoomed ? "auto" : "";
    }
    if (!start || zoomed) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
    if (dy < -60 && Math.abs(dy) > Math.abs(dx)) close();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Open ${title} gallery`}
        className="group block w-full cursor-zoom-in text-left font-mono text-sm"
      >
        <div
          ref={thumbRef}
          className="relative aspect-16/10 overflow-hidden rounded-lg bg-zinc-900"
        >
          {cover && (
            <Image
              src={cover}
              alt=""
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover object-top brightness-75 grayscale transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100 group-hover:grayscale-0 group-focus-visible:brightness-100 group-focus-visible:grayscale-0 motion-reduce:transition-none"
            />
          )}
        </div>
        {showCount && (
          <span className="mt-3 block text-zinc-400 transition-colors group-hover:text-white">
            [view {images.length} images]
          </span>
        )}
      </button>

      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-label={`${title} gallery`}
        onKeyDown={onKeyDown}
        onClick={(event) => {
          // Anywhere outside the image and the controls closes the gallery.
          const target = event.target as Element;
          if (!stageRef.current?.contains(target) && !target.closest("button")) {
            close();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black text-white outline-none backdrop:bg-black"
      >
        <div className="mx-auto flex h-full w-full max-w-[min(1200px,calc((100dvh-10rem)*1.6+3rem))] flex-col justify-center gap-4 px-6 font-mono text-sm max-md:portrait:px-4 max-md:portrait:py-4">
          <div className="flex justify-between gap-6">
            <p>{title}</p>
            <button type="button" onClick={close} className={control}>
              [close]
            </button>
          </div>
          <div
            ref={stageRef}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="relative aspect-16/10 w-full touch-pinch-zoom overflow-hidden rounded-lg bg-zinc-900 max-md:portrait:aspect-auto max-md:portrait:min-h-0 max-md:portrait:flex-1"
          >
            {images.map((image, i) => (
              <Slide
                key={image.portrait}
                image={image}
                active={i === index}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
          <div className="flex justify-between gap-6">
            <p aria-live="polite" className="text-zinc-400">
              {index + 1}/{images.length} {images[index].caption}
            </p>
            <div className="flex shrink-0 gap-4">
              <button type="button" onClick={() => move(-1)} className={control}>
                [prev]
              </button>
              <button type="button" onClick={() => move(1)} className={control}>
                [next]
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

function Slide({
  image,
  active,
  loading,
}: {
  image: ProjectImage;
  active: boolean;
  loading: "eager" | "lazy";
}) {
  const common = {
    alt: image.caption,
    fill: true,
    sizes: "(min-width: 1200px) 1152px, 100vw",
    loading,
  };
  const { props: portrait } = getImageProps({ ...common, src: image.portrait });
  const { props: landscape } = getImageProps({
    ...common,
    src: image.src ?? image.portrait,
  });

  return (
    <picture>
      <source
        media={phone}
        srcSet={portrait.srcSet}
        sizes={portrait.sizes}
      />
      <img
        {...landscape}
        alt={image.caption}
        aria-hidden={!active}
        className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
          image.center ? "object-center" : "object-top"
        } ${active ? "opacity-100" : "opacity-0"}`}
      />
    </picture>
  );
}
