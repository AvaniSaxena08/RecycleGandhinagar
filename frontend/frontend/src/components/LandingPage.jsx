import { useState } from "react";
import "./LandingPage.css";

export default function LandingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Pickup scheduled successfully!");
  };

  return (
    <div className="page">

      {/* HERO */}
      <section className="hero">
        <h1>Recycle Right, Gandhinagar ♻️</h1>
        <p>
          Free doorstep waste collection to make recycling effortless,
          responsible, and part of everyday city life.
        </p>
        <a href="#signup" className="hero-btn">
          Schedule Free Pickup
        </a>
      </section>

      {/* PAIN POINTS */}
      <section className="section">
        <h2>Why Recycling Often Fails</h2>
        <div className="cards">
          <div className="card">No clear incentive to recycle</div>
          <div className="card">Feels like extra effort at home</div>
          <div className="card">Free services feel optional</div>
          <div className="card">Seen as outdated and uncool</div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="section light">
        <h2>What Makes This Initiative Different</h2>
        <div className="cards">
          <div className="card accent">🚪 Doorstep Pickup</div>
          <div className="card accent">₹ Zero Cost</div>
          <div className="card accent">🏙️ Built for Gandhinagar</div>
          <div className="card accent">♻️ Simple Segregation</div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section">
        <h2>How It Works</h2>
        <div className="steps">
          <span>1️⃣ Sign up</span>
          <span>2️⃣ Segregate waste</span>
          <span>3️⃣ We collect it</span>
        </div>
      </section>

      {/* SIGNUP */}
      <section id="signup" className="signup-section">
        <h2>Join the Movement</h2>
        <p>Small action today. Cleaner Gandhinagar tomorrow.</p>

        <form className="form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />
          <textarea
            name="address"
            placeholder="Complete Address"
            onChange={handleChange}
            required
          />
          <button type="submit">Schedule My Free Pickup</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer>
        An initiative by the Municipal Corporation of Gandhinagar
      </footer>

    </div>
  );
}
