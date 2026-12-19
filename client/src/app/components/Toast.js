import styled from "styled-components";

export default function Toast({ message }) {
  return <Wrapper>{message}</Wrapper>;
}

const Wrapper = styled.div`
  width: max-content;
  max-width: calc(100vw - 32px);
  padding: 13px 20px;
  font-weight: 600;
  color: white;
  background: var(--ink);
  border-left: 5px solid var(--marigold);
  border-radius: var(--radius-small);
  box-shadow: 0 10px 30px rgba(16, 35, 31, 0.25);
`;
