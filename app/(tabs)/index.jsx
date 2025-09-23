import { Button, Container, Typography } from '@/components/atoms';
import { Card } from '@/components/molecules';
import { NightModeProvider } from '@/components/providers/NightModeProvider';
import { useState } from 'react';
import { ThemeProvider } from 'styled-components/native';
export default function HomeScreen() {
  const dayTheme ={
 
        primary:"blue",
        secondary:"white",
      
  }

  const nightTheme ={
 
        primary:"white",
        secondary:"blue",
      
  }
  const [nightMode, setNightMode] = useState(false)
  return (
    
    <NightModeProvider value={{
      changeNight : (isNight) => {setNightMode(isNight)},
      isNight: nightMode
    }}>
    <ThemeProvider theme={
     nightMode ? dayTheme : nightTheme
    }>
        <Container.Base color="blue">
          <Button.Base ><Typography.Title>{nightMode ? "night" : "day"}</Typography.Title></Button.Base>
          <Card.Title color="green">Super App</Card.Title>
        </Container.Base>
      </ThemeProvider>
    </NightModeProvider>
  );
}

