import * as React from "react"
import { Link } from "gatsby"
import styled from "styled-components"

const StyledHeader = styled.header`
      margin: 0 auto;
      padding: var(--space-4) var(--size-gutter);
      display: flex;
      alignItems: center;
      justifyContent: space-between;
    background: ${props => props.theme.header.backgroundColor}
    `

 const StyledLink = styled(Link)`
  font-size: var(--fotn-sm)
  text-decoration: none: 
  color: ${props => props.theme.header.color}
`

  const   Header = ({ siteTitle }) => (
    <StyledHeader>
      <StyledLink to="/">
      {siteTitle}
      </StyledLink>
    </StyledHeader>
  )

export default Header
