"use client";

import Image from "next/image";
import styled from "styled-components";
import { useState } from "react";
import { useToast } from "@/app/components/Providers";
import { Field, TextArea } from "@/app/components/ui";
import { company } from "@/app/data/site";
import { api } from "@/app/lib/api";

import flag from "../../../../public/assets/india.png";

export default function ContactContent() {
  const showToast = useToast();
  const [fields, setFields] = useState({});
  const [isSending, setIsSending] = useState(false);

  const handleCopy = async (text, name) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${name} copied`);
    } catch {
      showToast(`Could not copy the ${name.toLowerCase()}`);
    }
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setFields({});
    try {
      await api("/contact", {
        method: "POST",
        body: Object.fromEntries(new FormData(form)),
      });
      form.reset();
      showToast("Thank you! We will get back to you soon.");
    } catch (error) {
      setFields(error.fields ?? {});
      showToast(error.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <DisplayWrapper>
        <ContentWrapper>
          <LeftSide>
            <HeadingWrapper>
              <Heading data-aos="fade-up">Contact Us</Heading>
              <Description data-aos="fade-up" data-aos-delay="100">
                We’re here to help—get in touch with us today.
              </Description>
            </HeadingWrapper>
            <AddressCard data-aos="fade-up">
              <AddressHeading>Headquarter office</AddressHeading>
              <AddressDescription>
                Plot No. 12/13,
                <br />
                Sector 5,
                <br />
                Ghansoli,
                <br />
                Navi Mumbai, Maharashtra.
              </AddressDescription>
              <FlagImage src={flag} alt="India" quality={100} />
            </AddressCard>
            <CallEmailCard data-aos="fade-up">
              <CallEmailIcon>
                <i className="bi bi-telephone-fill"></i>
              </CallEmailIcon>
              <CallEmailData>
                <CallEmailDataHeading>
                  <a href={`tel:${company.phone}`}>{company.phoneLabel}</a>
                </CallEmailDataHeading>
                <CallEmailDataDescription>Call us</CallEmailDataDescription>
              </CallEmailData>
              <CopyBtn
                type="button"
                title="Copy number"
                aria-label="Copy number"
                onClick={() => handleCopy(company.phone, "Number")}
              >
                <i className="bi bi-copy"></i>
              </CopyBtn>
            </CallEmailCard>
            <CallEmailCard data-aos="fade-up">
              <CallEmailIcon>
                <i className="bi bi-envelope-fill"></i>
              </CallEmailIcon>
              <CallEmailData>
                <CallEmailDataHeading>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </CallEmailDataHeading>
                <CallEmailDataDescription>
                  Send your email
                </CallEmailDataDescription>
              </CallEmailData>
              <CopyBtn
                type="button"
                title="Copy email"
                aria-label="Copy email"
                onClick={() => handleCopy(company.email, "Email")}
              >
                <i className="bi bi-copy"></i>
              </CopyBtn>
            </CallEmailCard>
          </LeftSide>
          <ContactForm onSubmit={handleSendMessage} data-aos="fade-up">
            <Field
              label="Full Name"
              name="name"
              autoComplete="name"
              maxLength={80}
              required
              error={fields.name}
            />
            <EmailPhoneWrapper>
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
                error={fields.email}
              />
              <Field
                label="Phone Number (optional)"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={20}
                error={fields.phone}
              />
            </EmailPhoneWrapper>
            <Field
              as={TextArea}
              label="Message"
              name="message"
              maxLength={3000}
              required
              error={fields.message}
            />
            <Button type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send Message"}
            </Button>
          </ContactForm>
        </ContentWrapper>
        <GoogleMaps
          title="Map of Ghansoli, Navi Mumbai"
          data-aos="fade-up"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24866.562752799404!2d72.98647896047301!3d19.126320510200138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0ae08fd4fcb%3A0xeb29360c730e957f!2sGhansoli%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1707053510196!5m2!1sen!2sin"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></GoogleMaps>
      </DisplayWrapper>
    </>
  );
}

const DisplayWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin: 0 0 4rem;
`;

const ContentWrapper = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const LeftSide = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const HeadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const Heading = styled.h2`
  font-size: 60px;
  line-height: 60px;
  font-weight: 900;
  letter-spacing: 1px;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));

  @media (max-width: 500px) {
    font-size: 50px;
  }
  @media (max-width: 320px) {
    font-size: 45px;
  }
`;

const Description = styled.p`
  font-size: 15px;
  text-align: center;
  color: #8083a3;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));

  @media (max-width: 500px) {
    font-size: 13px;
  }
`;

const AddressCard = styled.div`
  position: relative;
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 1rem;
  border-radius: 20px;
  background-color: rgba(230, 230, 240);
`;

const AddressHeading = styled.h2`
  font-size: 20px;
  font-weight: 700;
`;

const AddressDescription = styled.p`
  font-size: 15px;

  @media (max-width: 500px) {
    font-size: 13px;
  }
`;

const FlagImage = styled(Image)`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
`;

const CallEmailCard = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 20px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
    rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
`;

const CallEmailIcon = styled.div`
  width: 50px;
  height: 50px;
  min-width: 50px;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 23px;
  color: white;
  background-color: black;
  border-radius: 50%;

  @media (max-width: 375px) {
    width: 45px;
    height: 45px;
    min-width: 45px;
    min-height: 45px;
    font-size: 20px;
  }

  @media (max-width: 320px) {
    display: none;
  }
`;

const CallEmailData = styled.div``;

const CallEmailDataHeading = styled.p`
  font-size: 16px;
  font-weight: 900;
  margin-bottom: 10px;

  @media (max-width: 375px) {
    font-size: 14px;
  }
`;

const CallEmailDataDescription = styled.p`
  font-size: 14px;

  @media (max-width: 375px) {
    font-size: 12px;
  }
`;

const CopyBtn = styled.button`
  width: 50px;
  height: 50px;
  min-width: 50px;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 23px;
  color: black;
  background-color: #f5f5fa;
  border-radius: 10px;
  margin-left: auto;
  cursor: pointer;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
    rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;

  &:hover {
    background-color: rgba(230, 230, 240);
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
    transition: all 0.3s ease-in-out !important;
  }

  @media (max-width: 375px) {
    width: 45px;
    height: 45px;
    min-width: 45px;
    min-height: 45px;
    font-size: 20px;
  }
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2rem;
  border-radius: 20px;
  background-color: white;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
    rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;

  @media (max-width: 375px) {
    padding: 1rem;
  }
`;

const EmailPhoneWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  width: 100%;
  height: 50px;
  font-size: 20px;
  font-weight: 600;
  color: white;
  background-color: #6598f3;
  border-radius: 10px;

  @media (max-width: 375px) {
    font-size: 18px;
  }
`;

const GoogleMaps = styled.iframe`
  width: 100%;
  height: 100%;
  min-height: 400px;
  border-radius: 20px;
`;
