import { HeartHandshake, Leaf, ShieldCheck, Truck } from 'lucide-react';

function AboutUs() {
  return (
    <main className="page-shell">
      <section className="content-hero">
        <p className="eyebrow">About RamStore</p>
        <h1>A fresher local-store demo with everyday grocery workflows.</h1>
        <p>
          RamStore brings vegetables, dairy, fresh cuts, and treats into a compact shopping
          experience focused on clarity, speed, and friendly local-store trust.
        </p>
      </section>

      <section className="info-grid">
        <article>
          <Leaf />
          <h2>Fresh-first catalog</h2>
          <p>Products are organized by real shopping departments with readable details and units.</p>
        </article>
        <article>
          <Truck />
          <h2>Local delivery feel</h2>
          <p>The interface is shaped around fast repeat shopping and simple checkout decisions.</p>
        </article>
        <article>
          <ShieldCheck />
          <h2>Demo-safe checkout</h2>
          <p>Orders, cart, and users stay local to the device with no production payment collection.</p>
        </article>
        <article>
          <HeartHandshake />
          <h2>Built by Sriram</h2>
          <p>A polished frontend project ready for portfolio, demo, and future backend integration.</p>
        </article>
      </section>
    </main>
  );
}

export default AboutUs;
