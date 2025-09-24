import { useId } from 'react';
import { Button, Container } from '../../atoms';
const Menu = ({menu}) => {
    const componentId = useId();

  return (
  <Container.Menu>

    {
        menu?.tabs.map((x, i) => {
            return (    <Button.Menu key={componentId + i} callback={() => { menu.callback(x.value)}}>{x.name}</Button.Menu>)
        })
    }

  </Container.Menu>
  )
}

export default Menu