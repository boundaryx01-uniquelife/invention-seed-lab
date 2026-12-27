import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap home">
      <h1>여기에는 화면이 없어요</h1>
      <p className="lead">주소가 바뀌었을 수 있어요</p>
      <div className="btns">
        <Link className="btn" href="/">
          첫 화면으로
        </Link>
      </div>
    </main>
  );
}
