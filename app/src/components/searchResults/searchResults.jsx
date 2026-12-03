import styled from "styled-components";
import { Button, Container } from "../../App.jsx";

const BASE_URL = "https://practice-project4.onrender.com";
const SearchResults = ({data, addToCart}) => {
  return (
     <FoodCardsContainer>
      <Container>
        <FoodCards>
          {     
            data?.map((food) => 
              {
                const {name, image, text, price} = food;
                 return <FoodCard key={name}>

                  <div className="food-image">
                    <img src={BASE_URL + image} alt={name}/>

                  </div>
                  <div className="food-info">
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                  <Button onClick={() => addToCart(food)}>${price.toFixed(2)}</Button>
                 </FoodCard>

              })
          }
        </FoodCards>
        </Container>
    </FoodCardsContainer>

  )
}

export default SearchResults

const FoodCardsContainer = styled.section `
height: calc(100vh - 200px);
background-image: url('/bg.png');
background-size: cover;
`;

const FoodCards = styled.section `
display: flex;
flex-wrap: wrap;
row-gap: 32px;
column-gap: 20px;
justify-content: center; 
align-items: center;
padding-top: 80px;

`;

const FoodCard = styled.div`
width: 340px;
height: 167px;
border: 0.66px solid;
border: 0.66px solid;

border-image-source: radial-gradient(80.69% 208.78% at 108.28% 112.58%, #EABFFF 0%, rgba(135, 38, 183, 0) 100%) /* war uses a rotation that is not supported by CSS and may not behave as expected */,
radial-gradient(80.38% 222.5% at -13.75% -12.36%, #98F9FF 0%, rgba(255, 255, 255, 0) 100%) /* warning: gradient uses a is not supported by CSS and may not behave as expected */;
box-sizing: border-box;
  width: 340px;
  height: 167px;
  border: 0.66px solid rgba(255, 255, 255, 0.25);
  border-radius: 19.45px;
  background:
    radial-gradient(
      90.16% 143.01% at 15.32% 21.04%,
      rgba(165, 239, 255, 0.2) 0%,
      rgba(110, 191, 244, 0.0447917) 77.08%,
      rgba(70, 144, 212, 0) 100%
    );
  background-blend-mode: overlay, normal;
  backdrop-filter: blur(13.18px);
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 14px;
  display: flex;
  padding: 8px;

  .food-info{
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items:end;
  h3{
  margin-top: 8px;
  font-size: 16px;
  font-weight: 500;
  }

  p{
  margin-top: 4px;
  font-size: 12px;
  }
  
  button{
  font-size: 12px;
  }
}
`;
