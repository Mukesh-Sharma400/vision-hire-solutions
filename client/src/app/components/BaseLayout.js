"use client";

import styled from "styled-components";
import Footer from "./Footer";
import Header from "./Header";

export default function BaseLayout({ children }) {
  return (
    <Wrapper>
      <SkipLink href="#content">Skip to content</SkipLink>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  > main {
    flex: 1;
  }
`;

// Appears when reached with the keyboard
const SkipLink = styled.a`
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 20;
  padding: 10px 16px;
  color: white;
  background: var(--ink);
  border-radius: var(--radius-small);

  &:not(:focus) {
    transform: translateY(-200%);
  }
`;
