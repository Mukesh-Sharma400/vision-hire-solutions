"use client";

import styled from "styled-components";
import { FeatherEye } from "./Logo";
import { Container, PageTitle, SoftText } from "./ui";

// A whole page that only says something, such as "not found"
export const Message = ({ title, text, children }) => (
  <Wrapper>
    <FeatherEye width="72" height="72" />
    <PageTitle>{title}</PageTitle>
    <SoftText>{text}</SoftText>
    {children}
  </Wrapper>
);

const Wrapper = styled(Container)`
  min-height: 65vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  text-align: center;
`;
