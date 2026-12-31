"use client";
import { useState } from "react";
import Image from "next/image";
import { offices, partners } from "@/lib/site";
import { businesses, topics } from "@/lib/meet";

export default function MeetPartner() {
  const [b, setB] = useState(0);
  const [t, setT] = useState(0);
  const topic = topics[t];
  const person = topic.who === null ? null : partners[topic.who];
  const calls = topic.who === null ? offices : [offices[topic.who === 3 ? 1 : 0]];
  const mail = `mailto:${calls[0].email}?subject=${encodeURIComponent(`Meeting about ${topic.name}`)}&body=${encodeURIComponent(`We run a ${businesses[b].name} and would like to talk about ${topic.name}.\n\nCompany:\nPhone:\nGood time to call:\n`)}`;

  return (
    <div className="wrap meet">
      <div className="meet-text">
        <h1>Sit down with a partner</h1>
        <p className="lead">Dalwadi &amp; Associates are Cost Accountants in Ahmedabad and Vadodara. Tell us a little about your business and see who you would meet.</p>
        <p className="sentence">
          We run a{" "}
          <select aria-label="Your business" value={b} onChange={(e) => setB(Number(e.target.value))}>
            {businesses.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}
          </select>{" "}
          and want to talk about{" "}
          <select aria-label="What you want to talk about" value={t} onChange={(e) => setT(Number(e.target.value))}>
            {topics.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}
          </select>
        </p>
      </div>

      <div className="meet-card">
        <div className="faces" role="group" aria-label="The partners">
          {partners.map((p, i) => (
            <button key={p.name} type="button" className={person ? (topic.who === i ? "chosen" : "") : "equal"} aria-pressed={topic.who === i}
              aria-label={p.name} onClick={() => { if (topic.who !== i) setT(topics.findIndex((x) => x.who === i)); }}>
              <Image src={p.photo} alt="" priority />
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <div key={t} className="meet-who">
            <h2>{person ? person.name : "Any of our four partners"}</h2>
            <p className="meet-role">{person ? `${person.role}. ${person.qualification}` : "Ahmedabad and Vadodara"}</p>
            <p>{topic.start}</p>
            <h3>Bring to the first meeting</h3>
            <ul>{[businesses[b].bring, ...topic.bring].map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        <p className="actions">
          {calls.map((o) => <a key={o.city} className="button" href={`tel:${o.tel}`}>{person ? "Call" : o.city} {o.phone}</a>)}
          {person && <a className="button outline" href={mail}>Email for a meeting</a>}
        </p>
      </div>
    </div>
  );
}
