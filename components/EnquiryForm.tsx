"use client";
import { useState } from "react";

// TODO: connect to email before launch. Nothing is sent or stored yet, and the visitor is told so.
export default function EnquiryForm() {
  const [note, setNote] = useState("");
  return (
    <form className="card form" onSubmit={(e) => { e.preventDefault(); setNote("This form is not connected yet, so nothing was sent. Please call or email the office."); }}>
      <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
      <label>Company<input type="text" name="company" autoComplete="organization" /></label>
      <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      <label>How can we help?<textarea name="message" rows={3} required /></label>
      <label className="consent"><input type="checkbox" name="consent" required />I agree that the firm may use these details to answer my enquiry.</label>
      <button type="submit" className="button">Send enquiry</button>
      <p className="small" aria-live="polite">{note}</p>
    </form>
  );
}
