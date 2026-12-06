"use client";

import { useState } from "react";
import styles from "../home.module.css";

/**
 * Local UI-only form. There is no real submission backend yet.
 * When a real submit succeeds, call `trackInquirySuccess()` from
 * `lib/tracking` with non-PII metadata only (never name/email/message).
 * Do not treat contact clicks as leads.
 */
export function Inquiry() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit">Get in touch</button>
      {sent ? (
        <p className={styles.formNote} role="status">
          Thank you. We look forward to learning more about your project.
        </p>
      ) : null}
    </form>
  );
}
