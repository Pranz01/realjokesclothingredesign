import { Link } from "react-router-dom";
import { brandPeople, brandValues } from "../data/brand.js";
import { products } from "../data/products.js";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container about-hero-grid py-5 py-lg-6">
          <div className="about-hero-copy">
            <p className="about-eyebrow">THE STORY BEHIND THE NAME</p>
            <h1>A little humor.<br /><em>A lot of character.</em></h1>
            <p>Real Jokes Clothing is Filipino streetwear for people who like their everyday fits with a little personality.</p>
          </div>
          <figure className="about-hero-image mb-0">
            <img src={products[0].image} alt={products[0].imageAlt} />
            <figcaption>Real Jokes Clothing / Everyday streetwear</figcaption>
          </figure>
        </div>
      </section>

      <section className="container about-origin py-5 py-lg-6">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <p className="about-eyebrow">WHERE IT COMES FROM</p>
            <h2>Clothes with<br /><em>a point of view.</em></h2>
          </div>
          <div className="col-lg-7 offset-lg-1 about-origin-copy">
            <p>Real Jokes Clothing is owned by Joseph Martin Cagasan, known to FlipTop fans as Sinio. The brand takes its name from the playful humor associated with his work as a Filipino battle emcee and brings that easygoing spirit into everyday clothing.</p>
            <p>The collection spans graphic T-shirts, hoodies, headwear, and more. Real Jokes also lists its main office and store in Dau, Mabalacat City, Pampanga, with partner stores and resellers serving customers in other places.</p>
            <div className="about-location-note"><span aria-hidden="true">✳</span><p><strong>Home base</strong><br />Dau, Mabalacat City, Pampanga</p></div>
          </div>
        </div>
      </section>

      <section className="about-people-section py-5 py-lg-6">
        <div className="container">
          <div className="mb-4 mb-lg-5">
            <p className="about-eyebrow">THE PEOPLE BEHIND THE LABEL</p>
            <h2 className="about-section-title">Meet the <em>people.</em></h2>
          </div>
          <div className="row g-3">
            {brandPeople.map((person) => (
              <div className="col-md-6" key={person.name}>
                <article className="about-person-card h-100">
                  <div className="about-person-avatar" aria-hidden="true">{person.initials}</div>
                  <div>
                    <p className="about-person-role">{person.role}</p>
                    <h3>{person.name}</h3>
                    {person.knownAs && <p className="about-known-as">Known as {person.knownAs}</p>}
                    <p className="about-person-description">{person.description}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <p className="about-attribution">Roles are described from information published on the official Real Jokes Clothing website.</p>
        </div>
      </section>

      <section className="container about-values py-5 py-lg-6">
        <p className="about-eyebrow">THE RJC ENERGY</p>
        <h2 className="about-section-title">Good humor. <em>Better fits.</em></h2>
        <div className="row g-4 mt-3">
          {brandValues.map((value) => (
            <div className="col-md-4" key={value.number}>
              <article className="about-value-card h-100">
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </div>
          ))}
        </div>
        <div className="about-sources mt-5 pt-3">
          <span>BACKGROUND SOURCES</span>
          <a href="https://realjokesclothing.com/" target="_blank" rel="noreferrer">Real Jokes Clothing ↗</a>
          <a href="https://www.fliptop.com.ph/emcees/sinio" target="_blank" rel="noreferrer">FlipTop / Sinio ↗</a>
        </div>
      </section>

      <section className="about-cta py-5">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div><p className="about-eyebrow">NOW YOU KNOW THE STORY</p><h2>Find a fit that<br /><em>feels like you.</em></h2></div>
          <Link className="btn btn-dark btn-lg rounded-pill" to="/shop">Explore the collection <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

export default About;
