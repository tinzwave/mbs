"use client";
import { useActionState } from "react";
import { Arrow } from "./icons";
import { register } from "@/app/real-estate-class/actions";
import { EXPERIENCE, FORMATS, HEARD_FROM, type RegisterState } from "@/lib/registration";

export default function RegisterForm() {
  const [state, action, pending] = useActionState<RegisterState, FormData>(register, {});
  const v = state.fields ?? {};

  if (state.ok) {
    return (
      <div className="regdone" role="status">
        <p className="eyebrow">Registration received</p>
        <h3>Thank you. You&apos;re on the list.</h3>
        <p>Our team will contact you by phone or email with the class dates and next steps. If you gave a valid email address, a copy of your registration is on its way.</p>
      </div>
    );
  }

  return (
    <form className="regform" action={action} noValidate={false}>
      <div className="hp" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>

      <div className="two">
        <div><label htmlFor="full_name">Full name <b>*</b></label>
          <input id="full_name" name="full_name" autoComplete="name" required minLength={2} maxLength={120} defaultValue={v.full_name} /></div>
        <div><label htmlFor="email">Email address <b>*</b></label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} defaultValue={v.email} /></div>
      </div>
      <div className="two">
        <div><label htmlFor="phone">Phone / WhatsApp number <b>*</b></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={40} placeholder="0803 000 0000" defaultValue={v.phone} /></div>
        <div><label htmlFor="location">City / State <b>*</b></label>
          <input id="location" name="location" autoComplete="address-level2" required maxLength={120} placeholder="Port Harcourt, Rivers" defaultValue={v.location} /></div>
      </div>
      <div className="two">
        <div><label htmlFor="occupation">Occupation</label>
          <input id="occupation" name="occupation" maxLength={120} defaultValue={v.occupation} /></div>
        <div><label htmlFor="heard_from">How did you hear about us?</label>
          <select id="heard_from" name="heard_from" defaultValue={v.heard_from ?? ""}>
            <option value="">Choose one</option>
            {HEARD_FROM.map((o) => <option key={o}>{o}</option>)}
          </select></div>
      </div>

      <fieldset>
        <legend>Your experience with real estate <b>*</b></legend>
        <div className="choices">
          {EXPERIENCE.map((o, i) => (
            <label key={o}><input type="radio" name="experience" value={o} required defaultChecked={v.experience ? v.experience === o : i === 0} /><span>{o}</span></label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Which class suits you? <b>*</b></legend>
        <div className="choices">
          {FORMATS.map((o) => (
            <label key={o}><input type="radio" name="class_format" value={o} required defaultChecked={v.class_format === o} /><span>{o}</span></label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="goals">What would you like to learn? <span className="opt">(optional)</span></label>
      <textarea id="goals" name="goals" rows={4} maxLength={2000} defaultValue={v.goals} placeholder="For example: how to buy land safely, how to start as a realtor, property investment…" />

      {state.error && <p className="formerr" role="alert">{state.error}</p>}
      <button className="btn" type="submit" disabled={pending}>{pending ? "Sending…" : <>Register for the class <Arrow /></>}</button>
      <p className="fine2">We only use your details to contact you about the class.</p>
    </form>
  );
}
