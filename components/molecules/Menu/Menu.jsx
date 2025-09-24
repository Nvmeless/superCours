import { Button, Container } from '../../atoms'
const Menu = ({menu}) => {


  return (
  <Container.Menu>

    {
        menu?.tabs.map((x, i) => {
            return (    <Button.Menu callback={() => { menu.callback(x.value)}}>{x.name}</Button.Menu>)
        })
    }

  </Container.Menu>
  )
}

export default Menu