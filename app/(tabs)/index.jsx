import { Doggo } from '@/components/pages/Doggo';
import { Home } from '@/components/pages/Home';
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
const [content, setContent] = useState('dogito')
  const menu = {
    callback: setContent,
    tabs:  [{
      name: "Home",
      value: "home"
    },
     {
      name: "Doggos",
      value: "dogito",
    }]
  }
   
  

const displayContent = () => {
    switch (content) {
      case "dogito":
        return <Doggo menu={menu}></Doggo>
      default:
        return <Home menu={menu}></Home>
    }
}

  return (
    
    <NightModeProvider value={{
      changeNight : (isNight) => {setNightMode(isNight)},
      isNight: nightMode
    }}>
    <ThemeProvider theme={
     nightMode ? dayTheme : nightTheme
    }>
      {displayContent()}
      
      </ThemeProvider>
    </NightModeProvider>
  );
}

