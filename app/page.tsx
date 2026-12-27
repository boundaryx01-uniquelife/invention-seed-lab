import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { icon: "eyes", title: "살펴보기", text: "받은 문제를 직접 보고, 묻고, 재요" },
  { icon: "key", title: "생각 열쇠", text: "화면의 묻는 말에 답하며 생각해요" },
  { icon: "notebook", title: "공책에 쓰기", text: "내 생각 3개를 말과 그림으로 남겨요" },
];

export default function Home() {
  return (
    <main className="wrap home">
      <header className="home-head">
        <h1>발명씨앗 Lab</h1>
        <p className="lead">불편한 것을 살펴보고, 해결 방법을 스스로 찾는 곳</p>
      </header>

      <div className="doors">
        <section className="door door-key">
          <Image src="/icons/key.webp" alt="" width={112} height={112} priority />
          <div>
            <h2>생각 열쇠</h2>
            <p>누구나 써요. 로그인도 저장도 없어요</p>
            <div className="btns">
              <Link className="btn" href="/keys#1">
                시작하기
              </Link>
              <Link className="btn btn-soft" href="/keys#p1">
                연습 문제로 해 보기
              </Link>
            </div>
          </div>
        </section>

        <section className="door door-bank">
          <Image src="/icons/lock.webp" alt="" width={112} height={112} />
          <div>
            <h2>불편 은행</h2>
            <p>선생님만 보는 문제 카드 모음이에요</p>
            <p className="soon">2월에 열 예정이에요</p>
          </div>
        </section>
      </div>

      <section aria-label="쓰는 순서">
        <ol className="how">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Image src={`/icons/${s.icon}.webp`} alt="" width={52} height={52} />
              <div>
                <strong>
                  {i + 1}. {s.title}
                </strong>
                <span>{s.text}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
