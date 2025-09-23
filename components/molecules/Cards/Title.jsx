import { Container, Typography } from '../../atoms'

const Title = ({children, color}) => {
  return (
    <Container.Base color={color}><Typography.Title>{children}</Typography.Title></Container.Base>
  )
}

export default Title