import { createContext } from "react";




const NightModeProviderContext = createContext(true);


const NightModeProvider = (props) => {
    return <NightModeProviderContext.Provider {...props}></NightModeProviderContext.Provider>
}


export { NightModeProvider, NightModeProviderContext };
