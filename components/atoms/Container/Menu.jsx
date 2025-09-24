import { styled } from "styled-components/native";

const StyledContainer = styled.View`
    ${({theme}) => {
        return `background-color: ${theme.primary};`
    }}
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    width:100vw;

`

 const Menu = (props) => {
  return (
    <StyledContainer {...props}></StyledContainer>
  )
}


export default Menu;