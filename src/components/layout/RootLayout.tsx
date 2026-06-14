import styled from 'styled-components'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Toasts } from '../feedback/Toasts'

export function RootLayout() {
  return (
    <Shell>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Toasts />
    </Shell>
  )
}

const Shell = styled.div`
  min-height: 100svh;
  display: flex;
  flex-direction: column;
`

const Main = styled.main`
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
`
