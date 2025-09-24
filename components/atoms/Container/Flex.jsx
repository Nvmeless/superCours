import { styled } from "styled-components/native";

const StyledContainer = styled.View`
    ${({theme}) => {
        return `background-color: ${theme.primary};`
    }}
    display: flex;
    flex-direction: row;
    justify-content: space-around;

`

 const Flex = (props) => {
  return (
    <StyledContainer {...props}></StyledContainer>
  )
}


export default Flex;