import { Button, Container, Typography } from "@/components/atoms";
const Dog = ({callback,img, name, ...props}) => {

    
    const defaultDogImg = "https://cdn.doyou.com/wp/2017/01/dog-meme-11.jpg";
  return (
    <Container.Base {...props}>
        <Button.Base callback={callback}>
        <Typography.Title>{name ?? ""}</Typography.Title>
        <img 
        style={
            props.imgStyle ??{}
        }
         src={img ?? defaultDogImg}></img>
    </Button.Base>
    </Container.Base>
  )
}

export default Dog