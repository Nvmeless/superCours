import { Button, Container, Typography } from '../../atoms'
import { Card, Menu } from "../../molecules"
const Base = ({menu, title}) => {
  return (
        <Container.Base color="blue">
          <Button.Base ><Typography.Title>{"night"}</Typography.Title></Button.Base>
          <Menu.Menu menu={menu}></Menu.Menu>
          <Card.Title color="green">{title}</Card.Title>
        </Container.Base>
  )
}

export default Base