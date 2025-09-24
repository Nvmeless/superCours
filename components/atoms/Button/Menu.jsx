import { NightModeProviderContext } from '@/components/providers/NightModeProvider'
import { useContext } from 'react'
import styled from 'styled-components/native'


const StyledButton = styled.Pressable`
height:100%;
padding:10px 60px;
background-color:red;
`

const Menu = ({callback, ...props}) => {
    const nightContext = useContext(NightModeProviderContext);

  return (
    <StyledButton onPress={callback} {...props}></StyledButton>
  )
}

export default Menu