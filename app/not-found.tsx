import Link from "next/link";
export default function NotFound() {
  return <section className="sec page-top center"><p className="eyebrow">404</p><h1 className="h1">This frame is empty.</h1><p className="muted">The page you were looking for has been moved or never existed.</p><Link className="pill pill-dark" href="/">Back to the canvas</Link></section>;
}
