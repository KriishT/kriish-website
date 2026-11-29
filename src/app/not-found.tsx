import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="wrap missing">
      <p className="eyebrow">
        <i />
        404 / Signal lost
      </p>
      <h1>Off the map.</h1>
      <p>This address doesn’t lead to a page.</p>
      <Link className="primary" href="/#work">
        Back to selected work ↗
      </Link>
    </main>
  );
}
