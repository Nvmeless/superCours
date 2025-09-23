import { useContext } from "react"
import { styled } from "styled-components/native"
import { NightModeProviderContext } from "../../providers/NightModeProvider"

const StyledContainer = styled.View`

    ${({color}) => {
        return `background-color: ${color};`
    }}
`


const Base = ({ ...props}) => {
  const isNight = useContext(NightModeProviderContext);

  return (
    <StyledContainer color={ isNight ? "red" : "blue"}>{props.children}</StyledContainer>
  )
}

export default Base