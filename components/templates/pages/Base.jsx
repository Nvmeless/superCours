import { Button, Container, Typography } from '../../atoms'
import { Card, Menu } from "../../molecules"
const Base = ({callback = () => {},menu, title, data}) => {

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

  return (
        <Container.Base color="blue">
          <Button.Base callback={callback} ><Typography.Title>Changer le theme</Typography.Title></Button.Base>
          <Menu.Menu menu={menu}></Menu.Menu>
          <Card.Title color="green">{title}</Card.Title>
          {displayData(data.message).map((x) => {
            return <Card.Dog img={x}></Card.Dog>
          })}
        </Container.Base>
  )
}

export default Base