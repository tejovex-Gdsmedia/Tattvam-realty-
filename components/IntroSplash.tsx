/**
 * The logo intro, rendered as plain server-side HTML/CSS/JS — NOT a
 * client React component. The previous version (components/IntroLoader)
 * only ever appeared after React hydrated (its visibility was gated by a
 * `useState` that started `false`), so on a slow connection/device the
 * very thing meant to appear "instantly" could take seconds to show up
 * at all. This version is always in the initial HTML, styled by CSS
 * inlined in the same response (no waiting on the main stylesheet), so
 * it paints at the same time as the very first pixel of the page.
 *
 * - Once per session: a tiny synchronous inline `<script>` checks
 *   `sessionStorage` immediately, before paint, and hides the overlay
 *   with no flash if it's already been shown this session.
 * - Reduced motion: a plain CSS media query hides it outright — no JS
 *   needed for that path at all, so it can't fail to apply.
 * - Never stuck on screen: a pure-CSS `animation ... forwards` auto-hides
 *   it after 2.3s even with JavaScript completely disabled; the inline
 *   script normally hides it sooner (once the page has had its minimum
 *   ~1.3s on screen AND the window `load` event has fired, whichever is
 *   later), and a `setTimeout` hard cap backs that up too.
 * - Skippable: click/tap anywhere, or press Escape/Enter/Space.
 */
export function IntroSplash() {
  return (
    <>
      <style>{`
        #tattvam-intro {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          opacity: 1;
          transition: opacity 0.5s ease;
          animation: tattvamIntroAutoHide 0.01s linear 2.3s forwards;
        }
        #tattvam-intro.tattvam-intro-hide {
          opacity: 0;
          pointer-events: none;
          visibility: hidden;
        }
        #tattvam-intro img {
          width: 120px;
          height: auto;
          display: block;
          clip-path: inset(0 100% 0 0);
          animation: tattvamIntroWipe 1s cubic-bezier(0.6, 0.08, 0.02, 0.99) 0.1s forwards;
        }
        #tattvam-intro p {
          margin: 14px 0 0;
          font-size: 11px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          /* gold-text (#7A5B1A) — the WCAG-AA-safe gold for small text on a
             light background; see CLAUDE.md: gold-light/gold would fail AA here. */
          color: #7A5B1A;
          font-family: system-ui, sans-serif;
          opacity: 0;
          animation: tattvamIntroFade 0.6s ease 0.9s forwards;
        }
        #tattvam-intro-skip {
          position: absolute;
          bottom: 24px;
          right: 24px;
          background: none;
          border: none;
          font: inherit;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #4A4A48;
          cursor: pointer;
          padding: 8px;
        }
        #tattvam-intro-skip:hover {
          color: #7A5B1A;
        }
        @keyframes tattvamIntroWipe {
          to {
            clip-path: inset(0 0% 0 0);
          }
        }
        @keyframes tattvamIntroFade {
          to {
            opacity: 1;
          }
        }
        @keyframes tattvamIntroAutoHide {
          to {
            opacity: 0;
            pointer-events: none;
            visibility: hidden;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          #tattvam-intro {
            display: none !important;
          }
        }
      `}</style>

      {/* suppressHydrationWarning: the inline script below mutates this
          node's className/style directly (adding "tattvam-intro-hide",
          or setting display:none) entirely outside React. On a slow
          hydration (exactly the condition this component exists to
          survive), that mutation can land before React's hydration
          pass finishes comparing this node, which otherwise logs a
          "didn't match" warning — harmless (React just keeps the DOM's
          version), but worth silencing since it's expected, not a bug. */}
      <div id="tattvam-intro" aria-hidden="true" suppressHydrationWarning>
        <img src="/tattwamlogo.png" alt="" width={1610} height={977} fetchPriority="high" />
        <p>The Essence of Real Estate</p>
        <button type="button" id="tattvam-intro-skip">
          Skip
        </button>
      </div>

      <script>{`
        (function () {
          var MIN_MS = 1300, MAX_MS = 2200;
          var el = document.getElementById('tattvam-intro');
          if (!el) return;
          try {
            if (sessionStorage.getItem('tattvam-intro-seen')) {
              el.style.display = 'none';
              return;
            }
            sessionStorage.setItem('tattvam-intro-seen', '1');
          } catch (e) {}
          var hidden = false;
          var startedAt = Date.now();
          function hide() {
            if (hidden) return;
            hidden = true;
            el.classList.add('tattvam-intro-hide');
            setTimeout(function () { el.style.display = 'none'; }, 520);
          }
          function hideAfterMinTime() {
            var elapsed = Date.now() - startedAt;
            if (elapsed >= MIN_MS) hide();
            else setTimeout(hide, MIN_MS - elapsed);
          }
          if (document.readyState === 'complete') {
            hideAfterMinTime();
          } else {
            window.addEventListener('load', hideAfterMinTime, { once: true });
          }
          setTimeout(hide, MAX_MS);
          el.addEventListener('click', hide);
          document.addEventListener('keydown', function onKey(e) {
            if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
              hide();
              document.removeEventListener('keydown', onKey);
            }
          });
        })();
      `}</script>
    </>
  );
}
