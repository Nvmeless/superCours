import { NightModeProviderContext } from '@/components/providers/NightModeProvider'
import { useContext } from 'react'
import styled from 'styled-components/native'


const StyledButton = styled.Pressable``

const Base = ({callback, ...props}) => {
    const nightContext = useContext(NightModeProviderContext);

  return (
    <StyledButton onPress={() => {nightContext.changeNight(!nightContext.isNight)}} {...props}></StyledButton>
  )
}

export default Base