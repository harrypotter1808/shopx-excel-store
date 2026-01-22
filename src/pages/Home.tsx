import ProductList from "../components/ProductList";

const Home = () => {
  return (
    <main>
      <section className="hero" id="about">
        <div className="hero-content">
          <p className="eyebrow">Modern essentials</p>
          <h1>Design-led products for everyday living.</h1>
          <p className="muted">
            Thoughtfully curated apparel, accessories, and tech with clean design,
            quality materials, and planet-friendly packaging.
          </p>
          <div className="hero-actions">
            <a className="primary" href="#products">
              Shop now
            </a>
            <a className="ghost" href="#products">
              View collection
            </a>
          </div>
        </div>
        <div className="hero-card">
          <p>Free shipping over $100 Â· 30-day returns</p>
          <p className="muted">Secure checkout Â· Trusted by 50k+ customers</p>
        </div>
      </section>
      <ProductList />
    </main>
  );
};

export default Home;
