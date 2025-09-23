import styled from 'styled-components/native'


const StyledTitle = styled.Text`
font-size:50px`

const Title = (props) => {
  return (
    <StyledTitle>{props.children}</StyledTitle>
  )
}

export default Title