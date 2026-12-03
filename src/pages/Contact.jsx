import { useState } from "react";
import { Link } from "react-router-dom";
import { storeContact } from "../data/contact.js";
import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(storeContact.address)}`;

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container py-5">
          <p className="contact-eyebrow">SAY HEY, WE’RE REAL PEOPLE</p>
          <h1>Let’s talk<br /><em>good stuff.</em></h1>
          <p>Need a hand with a size, a product, or finding the store? Reach out and we’ll point you in the right direction.</p>
          <span className="contact-hero-mark" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="container contact-content py-5 py-lg-6">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-5">
            <p className="contact-eyebrow">COME SAY HELLO</p>
            <h2 className="contact-section-title">The home<br /><em>base.</em></h2>
            <div className="contact-detail-list mt-4">
              <article className="contact-detail">
                <span className="contact-detail-index">01 / VISIT</span>
                <p>{storeContact.address}</p>
                <a href={mapUrl} target="_blank" rel="noreferrer">Get directions ↗</a>
              </article>
              <article className="contact-detail">
                <span className="contact-detail-index">02 / HOURS</span>
                <p>{storeContact.hours}</p>
              </article>
              <article className="contact-detail">
                <span className="contact-detail-index">03 / EMAIL OR CALL</span>
                <p><a href={`mailto:${storeContact.email}`}>{storeContact.email}</a><br /><a href={`tel:+639218314986`}>{storeContact.phone}</a></p>
              </article>
            </div>
            <p className="contact-source-note">Store details are listed on the official website. Check there for updates before visiting.</p>
            <a className="contact-source-link" href="https://realjokesclothing.com/pages/rjc-main-office-and-store" target="_blank" rel="noreferrer">Official main office listing ↗</a>
          </div>

          <div className="col-lg-6 offset-lg-1">
            <section className="contact-form-panel" aria-labelledby="contact-form-heading">
              <p className="contact-eyebrow">SEND A LITTLE NOTE</p>
              <h2 id="contact-form-heading">What’s on your mind?</h2>
              {submitted ? (
                <div className="contact-form-success" role="status">
                  <span aria-hidden="true">✳</span>
                  <h3>Message noted.</h3>
                  <p>This demo form doesn’t send or store messages. Email the team directly at <a href={`mailto:${storeContact.email}`}>{storeContact.email}</a>.</p>
                  <button className="btn btn-link px-0" type="button" onClick={() => setSubmitted(false)}>Write another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="contact-name">Your name</label>
                    <input className="form-control" id="contact-name" name="name" autoComplete="name" placeholder="What should we call you?" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="contact-email">Email address</label>
                    <input className="form-control" id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </div>
                  <div className="mb-4">
                    <label className="form-label" htmlFor="contact-message">Your message</label>
                    <textarea className="form-control" id="contact-message" name="message" rows="5" placeholder="Tell us what you need…" required />
                  </div>
                  <button className="btn btn-dark rounded-pill px-4 py-2" type="submit">Send your message <span aria-hidden="true">↗</span></button>
                  <p className="contact-form-note">Frontend demo only. Your message will not be sent or saved.</p>
                </form>
              )}
            </section>
          </div>
        </div>
      </section>

      <section className="contact-bottom-cta">
        <div className="container d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 py-4">
          <p className="mb-0">Still browsing? Your next favorite fit is a click away.</p>
          <Link className="btn btn-outline-dark rounded-pill" to="/shop">Back to the shop <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

export default Contact;
