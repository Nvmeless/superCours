import { useContext } from "react"
import { styled } from "styled-components/native"
import { NightModeProviderContext } from "../../providers/NightModeProvider"

const StyledContainer = styled.ScrollView`

    ${({color, theme}) => {
        return `background-color: ${theme.primary};`
    }}
    ${({width}) => {
      return width ? `width: ${width};` : "";
    }}
`


const Base = ({ ...props}) => {
  const isNight = useContext(NightModeProviderContext);

  return (
    <StyledContainer color={ isNight ? "red" : "blue"}>{props.children}</StyledContainer>
  )
}

export default Base