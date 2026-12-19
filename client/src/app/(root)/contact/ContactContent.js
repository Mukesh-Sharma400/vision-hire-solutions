"use client";

import { useState } from "react";
import styled from "styled-components";
import { useToast } from "@/app/components/Providers";
import {
  Button,
  Card,
  Columns,
  Container,
  Empty,
  Field,
  Form,
  PageTitle,
  TextArea,
} from "@/app/components/ui";
import { company } from "@/app/data/site";
import { useSave } from "@/app/lib/useSave";

const MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24866.562752799404!2d72.98647896047301!3d19.126320510200138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0ae08fd4fcb%3A0xeb29360c730e957f!2sGhansoli%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1707053510196!5m2!1sen!2sin";

export default function ContactContent() {
  const showToast = useToast();
  const { save, isSaving, fields } = useSave();
  const [isSent, setIsSent] = useState(false);

  const handleCopy = async (text, name) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${name} copied`);
    } catch {
      showToast(`Could not copy the ${name.toLowerCase()}`);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (await save("POST", "/contact", values, "Message sent")) setIsSent(true);
  };

  return (
    <Wrapper>
      <div>
        <PageTitle>Contact us</PageTitle>
        <p>
          Questions about a job, an account or hiring? Call, email or send a
          message.
        </p>
        <Ways>
          <li>
            <a href={`tel:${company.phone}`}>{company.phoneLabel}</a>
            <button
              type="button"
              onClick={() => handleCopy(company.phone, "Number")}
            >
              Copy
            </button>
          </li>
          <li>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <button
              type="button"
              onClick={() => handleCopy(company.email, "Email")}
            >
              Copy
            </button>
          </li>
        </Ways>
        <h2>Our office</h2>
        <address>
          Plot No. 12/13, Sector 5, Ghansoli,
          <br />
          Navi Mumbai, Maharashtra
        </address>
      </div>
      {isSent ? (
        <Empty
          title="Thank you, we have your message"
          text="We'll reply to the email address you gave."
        >
          <Button $kind="plain" onClick={() => setIsSent(false)}>
            Send another
          </Button>
        </Empty>
      ) : (
        <Card>
          <Form onSubmit={handleSubmit}>
            <Field
              label="Name"
              name="name"
              autoComplete="name"
              maxLength={80}
              required
              error={fields.name}
            />
            <Columns>
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
                error={fields.email}
              />
              <Field
                label="Phone (optional)"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={20}
                error={fields.phone}
              />
            </Columns>
            <Field
              as={TextArea}
              label="Message"
              name="message"
              maxLength={3000}
              required
              error={fields.message}
            />
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Sending..." : "Send message"}
            </Button>
          </Form>
        </Card>
      )}
      <iframe
        src={MAP}
        title="Map of Ghansoli, Navi Mumbai"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </Wrapper>
  );
}

const Wrapper = styled(Container)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
  align-items: start;
  gap: 40px clamp(32px, 6vw, 88px);
  padding-top: clamp(36px, 5vw, 64px);
  padding-bottom: 88px;

  h1 + p {
    max-width: 44ch;
    margin-top: 12px;
    font-size: 19px;
    color: var(--soft);
  }
  h2 {
    margin-top: 32px;
    font-size: 23px;
  }
  address {
    margin-top: 6px;
    font-style: normal;
  }
  iframe {
    grid-column: 1 / -1;
    width: 100%;
    height: 380px;
    border: 0;
    border-radius: var(--radius);
  }
`;

const Ways = styled.ul`
  margin-top: 28px;
  border-top: 1px solid var(--line);

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid var(--line);
  }
  a {
    font-size: 19px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  a:hover {
    color: var(--teal);
  }
  button {
    min-height: 44px;
    padding: 0 10px;
    font-weight: 600;
    color: var(--teal);
  }
`;
