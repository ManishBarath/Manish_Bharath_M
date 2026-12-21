"use client";

import { useState } from "react";
import { ACHIEVEMENTS, EDUCATION } from "@/data/resume";

// Two original prints share a horizon, water and setting sun. The near
// objects and distant landscape move on separate planes.
function Coastline({ japan }: { japan: boolean }) {
  return (
    <svg
      viewBox="0 0 640 410"
      className="coast"
      aria-hidden="true"
      data-japan={japan}
    >
      <defs>
        <g id="coconut" fill="currentColor">
          <path d="M-4 157 Q12 80 -3 4 Q5 8 9 36 Q19 88 12 157Z" />
          <path d="M0 5 Q-54 -29 -72 24 Q-56 10 -44 8 L-43 3 L-41 8 Q-26 3 0 8 Q-58 7 -47 59 Q-38 41 -27 29 L-27 23 L-24 27 L0 6 Q-15 31 0 54 Q9 36 4 10 Q36 18 53 50 Q57 11 13 4 Q43 1 73 19 Q56 -20 8 -2 Q28 -26 49 -25 Q16 -40 1 -6 Q-17 -41 -48 -30 Q-22 -23 0 5" />
        </g>
        <g id="shrine" fill="currentColor">
          <path d="M0 0 Q95 18 190 0 L181 14 Q95 27 9 14Z" fill="#232722" />
          <path d="M13 15 Q95 27 177 15 L173 22 L17 22Z M10 42 H180 V50 H10Z M89 21 H101 V42 H89Z M35 20 H48 L41 176 H25Z M142 20 H155 L165 176 H149Z" />
          <path
            d="M26 150 H42 L41 176 H24Z M148 150 H164 L166 176 H149Z"
            fill="#222a28"
          />
        </g>
        <path
          id="gull"
          d="M-15 0 Q-4 0 0 6 Q3 0 15 -1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
        />
      </defs>
      <rect width="640" height="410" fill="#e8e2d3" />
      <g className="sky">
        <circle cx="422" cy="167" r="111" fill="#fa4927" />
        <g stroke="#f6efdd" strokeLinecap="round">
          <path
            d="M260 130h102 M504 98h79 M75 71h181 M96 178h75 M436 192h125"
            strokeWidth="6"
          />
          <path
            d="M317 121h74 M533 89h86 M112 60h72 M34 168h142 M451 203h138"
            strokeWidth="2"
          />
        </g>
      </g>
      <g className="far">
        <g className="fuji">
          <path
            fill="#708789"
            d="M-40 304 Q137 232 216 119 L238 123 252 120 267 124 277 121 Q371 225 592 298Z"
          />
          <path
            fill="#fff9e9"
            d="M160 183 Q198 149 216 119 L238 123 252 120 267 124 277 121 Q309 157 359 187 L302 164 329 192 275 160 283 179 251 152 221 190 226 167 175 210 204 168Z"
          />
          <path
            fill="#455d61"
            d="M-40 272 L52 248 89 256 120 249 200 278 275 267 302 279 463 241 495 252 551 234 611 228 710 242 V310 H-40Z"
          />
        </g>
        <g className="marina" fill="#7c8983">
          <path d="M-50 230 H48 V203 H70 V192 H96 V227 H124 V212 H158 V230 H205 V254 H253 V240 H289 V260 H348 V236 H370 V226 H409 V247 H448 V209 H462 V226 H487 V244 H545 V194 H587 V227 H700 V325 H-50Z" />
          <path
            fill="#46564e"
            d="M-50 256 H178 V270 H303 V250 H336 V263 H376 V275 H558 V249 H584 V261 H700 V320 H-50Z"
          />
        </g>
      </g>
      <path fill="#749093" d="M0 285H640V410H0Z" />
      {Array.from({ length: 13 }, (_, i) => (
        <path
          key={i}
          d={`M-32 ${287 + i * 10} q17 -7 34 0 ${"t34 0 ".repeat(20)}`}
          fill="none"
          stroke={i % 3 === 1 ? "#344847" : "#eae8da"}
          strokeWidth={i % 3 === 1 ? 3 : 1.5}
        />
      ))}
      <g className="birds" color="#292822">
        <use href="#gull" x="337" y="79" />
        <use href="#gull" x="367" y="60" />
        <use href="#gull" transform="translate(315 52) scale(.65)" />
      </g>
      <g className="near">
        <g className="marina">
          <path fill="#f8f1dc" d="M174 117H212 L224 302H161Z" />
          <path
            fill="#d84327"
            d="M173 124 H212 L214 150 H171Z M169 176 H216 L218 203H167Z M165 230 H220 L222 257 H163Z M161 282H223V300H160Z"
          />
          <path d="M197 120H212 L224 302H198Z" fill="#2a241c" opacity=".23" />
          <path
            fill="#252d28"
            d="M161 112H225V121H161Z M174 108 V86 L193 75 212 86 V108 H206 V90 H180 V108Z M192 78V55H194V78Z M161 110V100H225V112H222V102H164V112Z M187 274V263H195V274Z M187 222V211H195V222Z M187 169V157H195V169Z"
          />
          <use
            href="#coconut"
            color="#243733"
            transform="translate(70 184) rotate(-10)"
          />
          <use
            href="#coconut"
            color="#26322b"
            transform="translate(307 235) scale(.58) rotate(9)"
          />
          <path
            d="M-60 311 L80 288 122 301 189 286 335 303 397 321 318 336 161 340 -60 368Z"
            fill="#28342c"
          />
          <g className="boat">
            <path d="M450 321H545L532 332H465Z" fill="#202a26" />
            <path
              d="M493 316L494 245 451 316Z M498 316L498 269 536 316Z"
              fill="#fff8e6"
            />
          </g>
        </g>
        <g className="fuji">
          <use href="#shrine" color="#c53920" x="350" y="163" />
          <path
            d="M-60 267 L41 274 82 283 110 309 198 332 228 359 302 417H-60Z"
            fill="#242d29"
          />
          <g fill="#26352f">
            <path d="M-8 195 Q77 185 97 304 L85 304 Q73 210 -8 205 M27 207 Q91 156 140 178 L141 182 Q82 173 44 214" />
            <ellipse cx="135" cy="173" rx="61" ry="14" />
            <ellipse cx="99" cy="159" rx="47" ry="15" />
            <ellipse cx="58" cy="140" rx="64" ry="20" />
            <ellipse cx="8" cy="166" rx="61" ry="26" />
            <ellipse cx="24" cy="227" rx="68" ry="18" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function About() {
  const [japan, setJapan] = useState(false);
  const club = ACHIEVEMENTS.find((item) => item.id === "japclub")?.link;
  return (
    <section className="wrap block" id="about">
      <div className="section-heading">
        <h2 data-scene="">About me</h2>
        <div role="group" className="language" aria-label="About me language">
          <button aria-pressed={!japan} onClick={() => setJapan(false)}>
            English
          </button>
          <button lang="ja" aria-pressed={japan} onClick={() => setJapan(true)}>
            日本語
          </button>
        </div>
      </div>
      <div className="bio">
        <div
          className="print"
          data-scene=""
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return;
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty(
              "--drift",
              ((event.clientX - rect.left) / rect.width - 0.5) * 32 + "px",
            );
          }}
          onPointerLeave={(event) =>
            event.currentTarget.style.removeProperty("--drift")
          }
        >
          <Coastline japan={japan} />
        </div>
        <div aria-live="polite">
          <div
            key={String(japan)}
            className="biography"
            lang={japan ? "ja" : "en"}
          >
            {japan ? (
              <>
                <p className="lead">
                  チェンナイでコンピューターサイエンスを専攻しています。授業の合間に競技プログラミングや日本語の勉強をしています。
                </p>
                <p>
                  後輩140人にアルゴリズムとシステム設計を教えました。日本語クラブのために、決済機能を備えたイベントサイトを作り、
                  <a href={club}>2,500件以上の申し込み</a>を受け付けました。
                </p>
              </>
            ) : (
              <>
                <p className="lead">
                  I study computer science in Chennai. Outside class, I split my
                  time between programming contests, mentoring and learning
                  Japanese.
                </p>
                <p>
                  I’ve taught algorithms and system design to 140 juniors. For
                  our Japanese Club, I built the event site that took payments
                  and handled over <a href={club}>2,500 registrations</a>.
                </p>
              </>
            )}
          </div>
          <b>{EDUCATION.institution}</b>
          <small>
            {EDUCATION.degree} · {EDUCATION.period} · CGPA {EDUCATION.cgpa}
          </small>
        </div>
      </div>
    </section>
  );
}
