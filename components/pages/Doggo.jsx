import { useQuery } from '@tanstack/react-query';
import axios from "axios";
import { useEffect, useState } from 'react';
import { Template } from '../templates';
export const Doggo = (props) => {

  //https://dog.ceo/api/breeds/image/random
  const [loaded, setLoaded] = useState(false)
  const [message, setMessage] =useState(null);
  const getRandomDogo = async () => {
      const options = {
      method: 'GET',
      url: 'https://dog.ceo/api/breed/dachshund/images',
    };

    try {
      const { data } = await axios.request(options);
      setMessage(data)
      
      return data;
    } catch (error) {
      return error;
    }
    } 
  const query = useQuery({
    queryKey:["randomDoggo"],
    queryFn: getRandomDogo
  })
  useEffect(() => {
    if(query?.status === "success"){
      setLoaded(true)
    }
    return () => {
      setLoaded(false)
    }
  }, [query, query?.status])

  return (
<>
    {
      loaded ? 
      (<Template.Dual callback={getRandomDogo} title={"Potis chien tro boubou"} data={message} {...props}></Template.Dual>)
      :
(<Template.Base title={"Attention, petit chien mignon imminent"} data={query} {...props}></Template.Base>)
    }
    </>
  )
}

