"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { GROUPS, KEYS } from "@/data/keys";

// 지금 화면은 주소의 # 뒤에만 담는다. 저장하거나 보내는 것은 없다.
//   #1 부딪힘 찾기  #2 먼저 내 생각  #3-0 ~ #3-3 열쇠 고르기  #4-split 열쇠로 생각하기  #5 비슷한 것 찾기
//   맨 앞에 p 가 붙으면(#p1) 연습 문제
type Place = { step: 1 | 2 | 3 | 4 | 5; group: number; keyId: string; practice: boolean };

const TITLES = ["부딪힘 찾기", "먼저 내 생각 1개", "열쇠 고르기", "열쇠로 생각하기", "비슷한 것 찾기"];

function readPlace(hash: string): Place {
  const m = /^#?(p?)([1-5])(?:-([a-z0-9]+))?$/.exec(hash);
  const place: Place = { step: 1, group: 0, keyId: KEYS[0].id, practice: m?.[1] === "p" };
  if (!m) return place;
  const step = Number(m[2]) as Place["step"];
  if (step === 3) {
    const g = Number(m[3] ?? 0);
    return { ...place, step, group: GROUPS[g] ? g : 0 };
  }
  if (step === 4) {
    const key = KEYS.find((k) => k.id === m[3]);
    return key ? { ...place, step, keyId: key.id, group: key.group } : { ...place, step: 3 };
  }
  return { ...place, step };
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export default function KeyFlow() {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  const { step, group, keyId, practice } = readPlace(hash);
  const p = practice ? "#p" : "#";
  const key = KEYS.find((k) => k.id === keyId) ?? KEYS[0];

  // 화면이 바뀌면 맨 위로 올리고, 화면을 읽어 주는 기기에 새 제목을 알린다
  const title = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [hash]);

  return (
    <main className="wrap flow">
      <header className="flow-head">
        <Link className="home-link" href="/">
          발명씨앗 Lab
        </Link>
        {practice ? <span className="badge">연습 문제: 젖은 신발이 다음 날까지 안 마른다</span> : null}
        <nav aria-label="순서" className="steps">
          {TITLES.map((t, i) => {
            const n = i + 1;
            // 고른 열쇠가 없으면 4번은 열쇠 고르기로 보낸다
            const to = n === 4 && step === 4 ? `${p}4-${key.id}` : n === 3 || n === 4 ? `${p}3-${group}` : `${p}${n}`;
            return (
              <a key={t} href={to} aria-current={n === step ? "step" : undefined} aria-label={`${n}. ${t}`}>
                {n}
              </a>
            );
          })}
        </nav>
      </header>

      <div className="sheet">
        <h1 ref={title} tabIndex={-1}>
          {step}. {TITLES[step - 1]}
        </h1>

        {step === 1 ? (
          <>
            <p className="say">하나가 좋아지면 다른 것이 나빠지는 점을 찾아요</p>
            <p className="blank">
              지금은 <Blank /> 해요.
              <br />
              그러면 <Blank /> 은 좋은데
              <br />
              <Blank /> 이 나빠져요.
            </p>
            <Note practice={practice} example="지금은 (신발을 두껍게) 해요. 그러면 (발이 따뜻한 것)은 좋은데 (빨리 마르는 것)이 나빠져요.">
              빈칸을 채워 공책에 써요
            </Note>
            <div className="btns">
              <a className="btn" href={`${p}2`}>
                다음
              </a>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <div className="center">
              <Image src="/icons/bulb.webp" alt="" width={150} height={150} priority />
              <p className="big">열쇠를 보기 전에 떠오르는 것 1개</p>
              <p className="say">안 떠오르면 그냥 넘어가요</p>
            </div>
            <Note practice={practice} example="드라이어로 말려요">
              내 생각 1개를 공책에 써요
            </Note>
            <div className="btns">
              <a className="btn btn-soft" href={`${p}1`}>
                이전
              </a>
              <a className="btn" href={`${p}3-0`}>
                다음
              </a>
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <p className="say">좋은 것은 그대로 두고, 나빠지는 것만 없애려면? 열쇠 하나를 눌러요</p>
            <nav aria-label="열쇠 묶음" className="tabs">
              {GROUPS.map((g, i) => (
                <a key={g.title} className={`tab ${g.color}`} href={`${p}3-${i}`} aria-current={i === group ? "true" : undefined}>
                  {g.title}
                </a>
              ))}
            </nav>
            <ul className={`cards ${GROUPS[group].color}`}>
              {KEYS.filter((k) => k.group === group).map((k) => (
                <li key={k.id}>
                  <a href={`${p}4-${k.id}`}>
                    <Image src={`/icons/key-${k.id}.webp`} alt="" width={96} height={96} />
                    <strong>{k.name}</strong>
                    <span>{k.meaning}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="btns">
              <a className="btn btn-soft" href={`${p}2`}>
                이전
              </a>
              <a className="btn" href={`${p}3-${(group + 1) % GROUPS.length}`}>
                다음 묶음 보기
              </a>
            </div>
          </>
        ) : null}

        {step === 4 ? (
          <>
            <div className={`one ${GROUPS[key.group].color}`}>
              <Image src={`/icons/key-${key.id}.webp`} alt="" width={150} height={150} priority />
              <div>
                <h2>{key.name}</h2>
                <p>{key.meaning}</p>
                <p className="ex">보기: {key.example}</p>
              </div>
            </div>
            <p className="ask">{key.question}</p>
            <Note practice={practice} example={key.practice}>
              떠오른 생각을 공책에 말과 그림으로 써요. 이상한 생각도 괜찮아요
            </Note>
            <div className="btns">
              <a className="btn btn-soft" href={`${p}3-${key.group}`}>
                다른 열쇠 보기
              </a>
              <a className="btn" href={`${p}5`}>
                생각 3개 모았어요
              </a>
            </div>
          </>
        ) : null}

        {step === 5 ? (
          <>
            <div className="center">
              <Image src="/icons/search.webp" alt="" width={130} height={130} priority />
              <p className="big">선생님과 함께, 이미 있는지 찾아봐요</p>
            </div>
            <ul className="places">
              <li>가게와 인터넷 쇼핑</li>
              <li>특허를 찾는 키프리스</li>
              <li>지난 발명대회 수상작</li>
            </ul>
            <Note practice={practice} example="안쪽이 떼어지는 신발이 이미 있는지 찾아봐요">
              찾은 것과, 내 생각과 다른 점을 공책에 써요
            </Note>
            <div className="btns">
              <a className="btn btn-soft" href={`${p}3-0`}>
                똑같은 것이 있어요. 다시 고르기
              </a>
              <Link className="btn" href="/">
                끝
              </Link>
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}

function Blank() {
  return (
    <i>
      <span className="sr">(빈칸)</span>
    </i>
  );
}

function Note({ practice, example, children }: { practice: boolean; example?: string; children: React.ReactNode }) {
  return (
    <div className="note">
      <Image src="/icons/notebook.webp" alt="" width={44} height={44} />
      <div>
        <strong>{children}</strong>
        {practice ? <p>{example ? `예: ${example}` : "젖은 신발이라면 어떻게 할까? 다 함께 생각해 봐요"}</p> : null}
      </div>
    </div>
  );
}
