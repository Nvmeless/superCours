import { addPotidog, removePotidogPartiTroto } from '@/store'
import { useDispatch, useSelector } from 'react-redux'
import { Button, Container, Typography } from '../../atoms'
import { Card, Menu } from "../../molecules"
const Dual = ({callback = () => {},menu, title, data}) => {

  const displayData= ( datas = null) => {
    if(datas !== null){

    if(datas.constructor === Array){
      return datas
    }
    else {
      return [datas];
    }
  }
  return []
  }

  const dispatch = useDispatch();
  const store = useSelector( (state ) => {
    return state.potidogSlice;
  })
  return (
    <Container.Base>
      <Button.Base callback={callback} ><Typography.Title>Changer le theme</Typography.Title></Button.Base>
          <Menu.Menu menu={menu}></Menu.Menu>
        <Container.Flex color="blue">
          <Container.Base width={"30vw"}>
            <Card.Title color="green">{title}</Card.Title>
            {displayData(data?.message).map((x) => {
              return <Card.Dog callback={() => {dispatch(addPotidog({src:x}))}} imgStyle={
                {maxWidth:"30vw"}
              }  img={x}></Card.Dog>
            })}
          </Container.Base>
          <Container.Base width={"70vw"}>
                   {displayData(store).map((x) => {
              return <Card.Dog callback={() => {dispatch(removePotidogPartiTroto({id:x.id}))}}
              imgStyle={
                {maxWidth:"30vw"}
              }  img={x.src}></Card.Dog>
            })}
          </Container.Base>
        </Container.Flex>
        </Container.Base>
  )
}

export default Dual