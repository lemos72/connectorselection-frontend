import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="cs-footer">
      <style dangerouslySetInnerHTML={{ __html: `.cs-install-hint{display:none}
@media (max-width:768px){
  .cs-install-hint{display:block;margin-top:6px}
}
@media (display-mode:standalone){
  .cs-install-hint{display:none}
}
.cs-install-hint summary{font-size:14px;color:#c4cfda;padding:4px 0;cursor:pointer}
.cs-install-hint summary:hover{color:var(--copper)}
.cs-install-hint p{font-size:13px;color:#8fa0b3;margin:6px 0 0;max-width:28ch;line-height:1.5}` }} />
      <div className="cs-container">
        <div className="cs-footer-inner">
          <div className="cs-footer-brand">
            <span className="cs-brand-mark">
              connector<b>selection</b>
            </span>
            <p>
              A technical resource for engineers selecting connectors and
              interconnect solutions across high-speed, board-to-board, EV, and
              signal-integrity applications.
            </p>
          </div>
          <div className="cs-footer-cols">
            <div className="cs-footer-col">
              <h5>Browse</h5>
              <Link href="/articles/" prefetch={false}>Articles</Link>
              <Link href="/categories/" prefetch={false}>Categories</Link>
              <Link href="/blog/" prefetch={false}>Blog</Link>
              <Link href="/products/" prefetch={false}>Products</Link>
              <Link href="/contact/" prefetch={false}>Contact</Link>
            </div>
            <div className="cs-footer-col">
              <h5>Resource</h5>
              <Link href="/" prefetch={false}>Home</Link>
              <Link href="/articles/" prefetch={false}>Knowledge Base</Link>
              <Link href="/custom-connectors/" prefetch={false}>Custom &amp; Hard-to-Find Parts</Link>
              <Link href="/privacy/" prefetch={false}>Privacy Policy</Link>
              <details className="cs-install-hint">
                <summary>Install on your phone</summary>
                <p>
                  Android (Chrome): menu, then Install app. iPhone: Share, then
                  Add to Home Screen.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
      <div className="cs-footer-bottom">
        <div className="cs-container">
          © {year} connectorselection.com — Built for interconnect engineers.
        </div>
      </div>
    </footer>
  );
}