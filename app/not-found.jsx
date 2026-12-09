import Link from "next/link";
import { Shell } from "../src/site";

export const metadata = {
  title: "Sayfa bulunamadı",
  alternates: { canonical: null },
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <Shell>
      <section className="pageHead">
        <p className="kicker">404</p>
        <h1>Aradığınız sayfa bulunamadı.</h1>
        <p>Sayfa taşınmış veya kaldırılmış olabilir. Ürünlerimize göz atabilir ya da bizimle iletişime geçebilirsiniz.</p>
        <p>
          <Link className="primary" href="/">Ana Sayfa</Link>{" "}
          <Link className="primary" href="/kumas-boru-pano">Kumaş Pano</Link>{" "}
          <Link className="primary" href="/kumas-orumcek-stand">Kumaş Örümcek Stand</Link>
        </p>
      </section>
    </Shell>
  );
}
