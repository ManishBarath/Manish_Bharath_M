"use client";

import { useSwipe } from "./useSwipe";
import { Sculpture } from "./Sculpture";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  MapPin,
} from "lucide-react";

const links = ["Home", "Work", "Experience", "Skills", "About"];

export function Navigation() {
  const [opened, setOpened] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(event) => {
        if (opened && event.key === "Escape") {
          setOpened(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setOpened(false);
      }}
    >
      <a className="brand" href="#home" aria-label="Manish Bharath home">
        MB<span>.</span>
      </a>
      <button
        className="toggle"
        ref={toggle}
        aria-label="Toggle navigation"
        aria-expanded={opened}
        aria-controls="links"
        onClick={() => setOpened(!opened)}
      >
        {opened ? <X /> : <Menu />}
      </button>
      <nav className={opened ? "visible" : ""} id="links">
        {links.map((link) => (
          <a
            key={link}
            href={"#" + link.toLowerCase()}
            onClick={() => setOpened(false)}
          >
            {link}
          </a>
        ))}
      </nav>
      <a
        className="pill outline"
        href="#contact"
        onClick={() => setOpened(false)}
      >
        Let’s talk <ArrowUpRight />
      </a>
    </header>
  );
}

export function Location() {
  return (
    <div className="location">
      <MapPin size={18} />
      Chennai, India
    </div>
  );
}

export function Portrait() {
  return (
    <div className="portrait">
      <Sculpture />
      {/* Trace in the original JPEG's coordinates to preserve the face and fabric. */}
      <svg
        viewBox="62 324 535 675"
        role="img"
        aria-label="Manish Bharath"
        className="cutout"
      >
        <defs>
          <clipPath id="silhouette">
            <path d="M148 1000 Q137 978 145 956 L148 901 Q153 875 152 844 L155 816 Q143 725 171 698 L199 678 Q191 669 198 663 L211 642 242 618 241 600 Q210 588 204 559 L194 521 Q185 522 184 510 L179 494 196 487 185 446 Q178 445 177 434 Q174 425 179 417 Q179 407 184 402 Q187 395 194 396 Q202 389 205 381 Q213 370 230 364 Q244 353 255 353 Q266 345 280 352 Q291 353 297 362 Q300 356 308 359 Q315 354 323 360 Q337 358 346 368 Q359 380 355 400 Q367 409 367 427 L361 473 Q370 470 372 482 Q376 497 367 517 Q362 530 350 532 L348 582 355 580 Q365 598 376 620 L404 640 Q419 647 471 668 C507 679 528 739 532 784 Q551 812 549 835 L556 898 Q569 921 568 1000 Z" />
          </clipPath>
        </defs>
        <image
          href="/assets/1000063029.jpg.jpeg"
          width="656"
          height="1385"
          clipPath="url(#silhouette)"
        />
      </svg>
    </div>
  );
}

const screens = [
  "Kitrex account signup",
  "Choosing a gear renter or owner account",
  "Gear listing and rental price",
  "Camera lens details and booking",
  "Selecting rental dates",
];

export function KitrexGallery() {
  const modal = useRef<HTMLDialogElement>(null);
  const [first, setFirst] = useState(0);
  const [current, setCurrent] = useState(0);
  const move = (step: number) =>
    setCurrent((index) => (index + step + screens.length) % screens.length);
  const panes = screens.length - 2;
  const slide = (step: number) => setFirst((i) => (i + step + panes) % panes);
  const slideEvents = useSwipe(slide);
  const zoomEvents = useSwipe(move);
  return (
    <div className="kitrex-gallery">
      <div
        className="screens"
        {...slideEvents}
        style={{ "--first": first } as React.CSSProperties}
      >
        {screens.map((label, index) => (
          <button
            data-position={index - first}
            inert={index < first || index > first + 2}
            key={label}
            aria-label={"Enlarge " + label}
            onClick={() => {
              setCurrent(index);
              modal.current?.showModal();
            }}
          >
            <Image
              src={"/assets/kitrex/" + index + ".png"}
              width={1290}
              height={2796}
              draggable={false}
              alt={label}
              sizes="(max-width: 740px) 30vw, 14vw"
            />
          </button>
        ))}
      </div>
      <div className="gallery-bar">
        <button
          aria-label="Previous Kitrex screenshot"
          onClick={() => slide(-1)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {first + 1}–{first + 3} / {screens.length}
        </span>
        <button aria-label="Next Kitrex screenshot" onClick={() => slide(1)}>
          <ArrowRight />
        </button>
      </div>
      <dialog
        ref={modal}
        aria-label="Kitrex screenshots"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="zoom-frame" {...zoomEvents}>
          <Image
            key={current}
            draggable={false}
            src={"/assets/kitrex/" + current + ".png"}
            width={1290}
            height={2796}
            alt={screens[current]}
            sizes="(max-width: 740px) 95vw, 500px"
            quality={95}
          />
        </div>
        <div className="gallery-bar">
          <button aria-label="Previous screenshot" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {current + 1} / {screens.length}
          </span>
          <button aria-label="Next screenshot" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          <button
            aria-label="Close gallery"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
      </dialog>
    </div>
  );
}
