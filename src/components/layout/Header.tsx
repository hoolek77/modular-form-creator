import styled from 'styled-components'
import { Link, NavLink } from 'react-router-dom'

export function Header() {
  return (
    <Wrapper>
      <Inner>
        <Brand to="/resources">
          <Logo aria-hidden>RM</Logo>
          <span>Resources Manager</span>
        </Brand>
        <Nav>
          <NavItem to="/resources" end>
            Resources
          </NavItem>
        </Nav>
      </Inner>
    </Wrapper>
  )
}

const Wrapper = styled.header`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 10;
`

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.typography.heading};
  font-weight: 600;
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.inkStrong};
  text-decoration: none;
`

const Logo = styled.span`
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 700;
`

const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
`

const NavItem = styled(NavLink)`
  color: ${({ theme }) => theme.colors.inkMuted};
  text-decoration: none;
  font-size: 0.95rem;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radii.sm};

  &.active {
    color: ${({ theme }) => theme.colors.inkStrong};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
`
