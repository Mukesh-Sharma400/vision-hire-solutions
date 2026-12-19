"use client";

import styled from "styled-components";
import { LinkButton } from "@/app/components/ui";

export default function Ready() {
  return (
    <DisplayWrapper>
      <LeftSide>
        <Heading>Ready for your next step?</Heading>
        <Description>
          Find opportunities that match your skills and goals, or reach the
          people your company is looking for.
        </Description>
      </LeftSide>
      <Actions data-aos="fade-up">
        <LinkButton href="/register">Find a job</LinkButton>
        <LinkButton href="/register?role=company" $light>
          Post a job
        </LinkButton>
      </Actions>
    </DisplayWrapper>
  );
}

const DisplayWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-image: url("/assets/gradient-background.jpg");
  background-size: cover;
  background-position: center;
  border-radius: 20px;
  padding: 3rem 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
  }
`;

const LeftSide = styled.div`
  width: 50%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Heading = styled.h3`
  font-size: 35px;
  font-weight: 700;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));

  @media (max-width: 320px) {
    font-size: 30px;
  }
`;

const Description = styled.p`
  font-size: 16px;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));

  @media (max-width: 500px) {
    font-size: 15px;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
`;
