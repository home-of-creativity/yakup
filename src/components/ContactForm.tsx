"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/Icon";
import { copy, site, whatsappHref } from "@/content/ar";

type Fields = {
  name: string;
  phone: string;
  interest: string;
  message: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  interest: copy.formInterests[0],
  message: "",
};

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function isSyrianPhone(value: string) {
  const digits = digitsOnly(value);
  if (digits.startsWith("963")) return /^9639\d{8}$/.test(digits);
  return /^09\d{8}$/.test(digits);
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setError("");
    setSent(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = fields.name.trim();
    const phone = fields.phone.trim();
    const message = fields.message.trim();

    if (name.length < 2) {
      setError(copy.formErrorName);
      return;
    }
    if (!isSyrianPhone(phone)) {
      setError(copy.formErrorPhone);
      return;
    }
    if (message.length < 8) {
      setError(copy.formErrorMessage);
      return;
    }

    const text = [
      copy.formWhatsappLead,
      `${copy.formName}: ${name}`,
      `${copy.formPhone}: ${phone}`,
      `${copy.formInterest}: ${fields.interest}`,
      `${copy.formMessage}: ${message}`,
    ].join("\n");

    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const describedBy = error ? "contact-form-error" : undefined;

  return (
    <form className="ct-form rv s1" onSubmit={onSubmit} noValidate>
      <label>
        {copy.formName}
        <input
          name="name"
          type="text"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          required
          aria-invalid={error === copy.formErrorName}
          aria-describedby={describedBy}
        />
      </label>
      <label>
        {copy.formPhone}
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder={site.phones.primary}
          value={fields.phone}
          onChange={(event) => update("phone", event.target.value)}
          required
          aria-invalid={error === copy.formErrorPhone}
          aria-describedby={describedBy}
        />
      </label>
      <label className="full">
        {copy.formInterest}
        <select name="interest" value={fields.interest} onChange={(event) => update("interest", event.target.value)}>
          {copy.formInterests.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="full">
        {copy.formMessage}
        <textarea
          name="message"
          rows={4}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          required
          aria-invalid={error === copy.formErrorMessage}
          aria-describedby={describedBy}
        />
      </label>
      {error ? (
        <p className="ct-msg err" id="contact-form-error" role="alert">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="ct-msg ok" role="status">
          {copy.formSent}
        </p>
      ) : null}
      <button className="btn btn-ink" type="submit">
        <Icon name="chat" />
        {copy.formSubmit}
      </button>
      <small>{copy.formHint}</small>
    </form>
  );
}
