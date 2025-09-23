import { Text } from "react-native"
import { styled } from "styled-components/native"

const StyledContainer = styled.View`

    ${({color}) => {
        return `background-color: blue;`
    }}
`


const Super = ({title, ...props}) => {
  return (
    <StyledContainer {...props}><Text>{title ?? props?.default}</Text></StyledContainer>
  )
}

export default Super