import styled, { css, keyframes } from 'styled-components'

const flash = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(250, 204, 21, 0.75); }
  100% { box-shadow: 0 0 0 16px rgba(250, 204, 21, 0); }
`

export const TicketStub = styled.li<{ $highlight?: boolean }>`
  position: relative;
  display: flex;
  align-items: stretch;
  gap: 0.9rem;
  padding: 0.8rem 0.9rem;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-left: 5px solid #e11d48;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.03));
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(250, 204, 21, 0.5);
    border-left-color: #e11d48;
  }

  ${(p) =>
    p.$highlight &&
    css`
      border-color: #facc15;
      border-left-color: #facc15;
      animation: ${flash} 1.1s ease-out 2;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`

export const Perforation = styled.div`
  align-self: stretch;
  border-left: 2px dashed rgba(255, 255, 255, 0.25);
`
