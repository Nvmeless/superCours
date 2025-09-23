import { useContext } from "react"
import { styled } from "styled-components/native"
import { NightModeProviderContext } from "../../providers/NightModeProvider"

const StyledContainer = styled.View`

    ${({color, theme}) => {
        return `background-color: ${theme.primary};`
    }}
`


const Base = ({ ...props}) => {
  const isNight = useContext(NightModeProviderContext);

  return (
    <StyledContainer color={ isNight ? "red" : "blue"}>{props.children}</StyledContainer>
  )
}

export default Base