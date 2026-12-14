"use client";

import { useState, type FormEvent } from "react";

export default function InquiryForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "This preview is not connected to an inquiry service. Your information was not sent or stored.",
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input autoComplete="name" name="name" placeholder="Your name" required />
      </label>
      <div className="inquiry-form__row">
        <label>
          Mobile number
          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            pattern="(?:\+?88)?01[3-9][0-9]{8}"
            placeholder="01XXXXXXXXX"
            required
            title="Enter a valid Bangladesh mobile number."
          />
        </label>
        <label>
          Email address <span className="optional">(optional)</span>
          <input
            autoComplete="email"
            name="email"
            placeholder="you@example.com"
            type="email"
          />
        </label>
      </div>
      <label>
        Interested project
        <select name="project" defaultValue="" required>
          <option value="">Choose a project</option>
          <option>Mangrove Eco Resort</option>
          <option>The Deck</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label>
        Package of interest
        <select name="package" defaultValue="">
          <option value="">Choose a package</option>
          {packages.map((name) => <option key={name}>{name}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <div className="inquiry-form__row">
        <label>
          Number of units
          <select name="units" defaultValue="1">
            {[1, 3, 5, 10].map((units) => (
              <option key={units} value={units}>{units} unit{units > 1 ? "s" : ""}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred contact method
          <select name="contactMethod" defaultValue="Phone">
            <option>Phone</option>
            <option>Email</option>
          </select>
        </label>
      </div>
      <button className="button button--primary inquiry-form__submit" type="submit">
        Request information <span aria-hidden="true">↗</span>
      </button>
      <p className="inquiry-form__notice" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}

const packages = ["Bronze", "Silver", "Gold", "Platinum"];
