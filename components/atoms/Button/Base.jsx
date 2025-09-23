import styled from 'styled-components/native'


const StyledButton = styled.Pressable``

const Base = ({callback, ...props}) => {
    
  return (
    <StyledButton onPress={callback} {...props}></StyledButton>
  )
}

export default Base