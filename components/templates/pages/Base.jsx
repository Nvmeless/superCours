import { Button, Container, Typography } from '../../atoms'
import { Card, Menu } from "../../molecules"
const Base = ({menu, title, data}) => {

  const displayData= ( datas) => {
    if(data !== null){

    if(data.constructor === Array){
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
          <Button.Base ><Typography.Title>Changer le theme</Typography.Title></Button.Base>
          <Menu.Menu menu={menu}></Menu.Menu>
          <Card.Title color="green">{title}</Card.Title>
          {displayData(data).map((x) => {
            return <img   src={x.message}></img>
          })}
        </Container.Base>
  )
}

export default Base