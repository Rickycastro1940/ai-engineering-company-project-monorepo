import { useRef, useState, type FormEvent } from "react";
import {
  buildQuoteRequest,
  emptyContact,
  mailtoHref,
  validateContact,
  type ContactDraft,
} from "../quoteMessage";

const fields: { key: keyof ContactDraft; label: string; placeholder: string; multiline?: boolean }[] = [
  { key: "name", label: "Name", placeholder: "Name" },
  { key: "phone", label: "Phone", placeholder: "Phone" },
  { key: "email", label: "Email", placeholder: "Email" },
  { key: "address", label: "Address", placeholder: "Address" },
  { key: "message", label: "Message", placeholder: "Message", multiline: true },
];

export function ContactForm() {
  const [draft, setDraft] = useState<ContactDraft>(emptyContact);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactDraft, string>>>({});
  const [ready, setReady] = useState("");
  const [notice, setNotice] = useState("");
  const requestText = useRef<HTMLPreElement>(null);

  function update(key: keyof ContactDraft, value: string) {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setReady("");
    setNotice("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validateContact(draft);
    setErrors(next);
    setNotice("");
    if (Object.keys(next).length > 0) {
      setReady("");
      return;
    }
    setReady(buildQuoteRequest(draft));
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(ready);
      setNotice("Quote request copied.");
    } catch {
      const node = requestText.current;
      const selection = window.getSelection();
      if (node && selection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
        setNotice("Could not copy automatically. The request is selected so you can copy it.");
        return;
      }
      setNotice("Could not copy automatically. Select the request text and copy it.");
    }
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <h2>Get a free quote!</h2>
      {fields.map((field) => (
        <label key={field.key}>
          <span className="sr-only">
            {field.label} *
          </span>
          {field.multiline ? (
            <textarea
              name={field.key}
              required
              rows={5}
              placeholder={field.placeholder}
              value={draft[field.key]}
              aria-invalid={errors[field.key] ? true : undefined}
              onChange={(event) => update(field.key, event.target.value)}
            />
          ) : (
            <input
              name={field.key}
              type={field.key === "email" ? "email" : "text"}
              required
              autoComplete={field.key === "email" ? "email" : field.key === "name" ? "name" : "on"}
              placeholder={field.placeholder}
              value={draft[field.key]}
              aria-invalid={errors[field.key] ? true : undefined}
              onChange={(event) => update(field.key, event.target.value)}
            />
          )}
          {errors[field.key] ? <small role="alert">{errors[field.key]}</small> : null}
        </label>
      ))}
      <button type="submit">Submit</button>
      {ready ? (
        <div className="quote-result">
          <p>Your email app sends this. Nothing is stored on this site.</p>
          <pre ref={requestText}>{ready}</pre>
          <div className="result-actions">
            <a href={mailtoHref(ready)}>Open email draft</a>
            <button type="button" onClick={() => void copyRequest()}>
              Copy request
            </button>
          </div>
          {notice ? <p role="status">{notice}</p> : null}
        </div>
      ) : null}
    </form>
  );
}
