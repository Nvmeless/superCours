import { Doggo } from '@/components/pages/Doggo';
import { Home } from '@/components/pages/Home';
import { NightModeProvider } from '@/components/providers/NightModeProvider';
import { store } from "@/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from 'react';
import { Provider } from "react-redux";
import { ThemeProvider } from 'styled-components/native';
export default function HomeScreen() {
  const [nightMode, setNightMode] = useState(false)
  const [content, setContent] = useState('dogito')
  
  const queryClient = new QueryClient();

  const dayTheme ={
        primary:"blue",
        secondary:"white",
  }  
  const nightTheme ={
 
        primary:"white",
        secondary:"blue",
      
  }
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
    <Provider store={store}>
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
    </Provider>
  );
}

