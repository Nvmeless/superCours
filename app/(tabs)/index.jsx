import { Button, Container, Typography } from '@/components/atoms';
import { Card } from '@/components/molecules';
import { NightModeProvider } from '@/components/providers/NightModeProvider';
import { useState } from 'react';
export default function HomeScreen() {

  const [nightMode, setNightMode] = useState(false)
  return (
    <NightModeProvider value={nightMode}>
      <Container.Base color="blue">
        <Button.Base callback={() => {setNightMode(!nightMode)}}><Typography.Title>{nightMode ? "night" : "day"}</Typography.Title></Button.Base>
        <Card.Title color="green">Super App</Card.Title>
      </Container.Base>
      </NightModeProvider>
  );
}

