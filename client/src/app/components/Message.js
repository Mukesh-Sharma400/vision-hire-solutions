"use client";

import styled from "styled-components";
import { PageTitle, SoftText } from "./ui";

// A whole page that only says something, such as "not found"
export const Message = ({ title, text, children }) => (
  <Wrapper>
    <PageTitle>{title}</PageTitle>
    <SoftText>{text}</SoftText>
    {children}
  </Wrapper>
);

const Wrapper = styled.main`
  min-height: 55vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  text-align: center;
`;
