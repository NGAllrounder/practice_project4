import styled from "styled-components";
import { useState, useEffect } from "react";
import SearchResults from "./components/searchResults/searchResults";

export const BASE_URL = 
import.meta.env.VITE_BACKEND_URL || "https://practice-project4.onrender.com";

const App = () => {
  const [cart, setCart] = useState([]);
  const [data, setData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBtn, setSelectedBtn] = useState("all");

  useEffect(() => {
    const FetchFoodData = async () => {
      setLoading(true);
      try {
        const response = await fetch(BASE_URL);
        const json = await response.json();
        setData(json);
        setFilteredData(json);
        console.log(json);
        setLoading(false);
      } catch (err) {
        setError("unable to fetch data");
        setLoading(false);
      }
    };
    FetchFoodData();
  }, []);

const addToCart = (item) => {
  setCart([...cart, item]);
};

const total = cart.reduce((sum, item) => sum + item.price, 0);

  const searchFood = (e) => {
    const searchValue = e.target.value;
    if (searchValue === "") {
      setFilteredData(data);
    } else {
      const filtered = data.filter((item) =>
        item.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredData(filtered);
    }
  };

  const filterFood = (type) => {
    if (type === "all") {
      setFilteredData(data);
      setSelectedBtn("all");
      return;
    }

    const filter = data.filter((item) =>
      item.type.toLowerCase().includes(type.toLowerCase())
    );
    setFilteredData(filter);
    setSelectedBtn(type);
  };

  const filterBtns = [
    {
      name: "All",
      type: "all",
    },
    {
      name: "Breakfast",
      type: "breakfast",
    },
    {
      name: "Lunch",
      type: "lunch",
    },
    {
      name: "Dinner",
      type: "dinner",
    },
  ];

  if (error) return <div>{error}</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <Container>
      <TopContainer>
        <div className="logo">
          <img src="/Foody Zone.svg" alt="Logo" />
        </div>

        <div className="search">
          <input type="text" onChange={searchFood} placeholder="Search Food..." />
        </div>
      </TopContainer>

      <FilterContainer>
        {filterBtns.map((value) => (
          <Button
            $isSelected={selectedBtn === value.type}
            key={value.name}
            onClick={() => filterFood(value.type)}
          >
            {value.name}
          </Button>
        ))}
      </FilterContainer>
      <div style={{ padding: "12px 16px", marginBottom: "16px", border: "1px solid gray", borderRadius: "8px" }}>
  <strong>Cart ({cart.length}) — Total: ${total.toFixed(2)}</strong>
  {cart.map((item, idx) => (
    <div key={idx}>{item.name} (${item.price})</div>
  ))}
</div>

<SearchResults data={filteredData} addToCart={addToCart} />

    </Container>
  );
};

export default App;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const TopContainer = styled.section`
  min-height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search {
    input {
      background-color: transparent;
      border: 1px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
    }
  }
`;

const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-bottom: 30px;
`;

export const Button = styled.button`
  background: ${({ $isSelected }) => ($isSelected ? "#f22f2f" : "#ff4343")};
  outline: ${({ $isSelected }) => ($isSelected ? "1px solid white" : "none")};
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
  cursor: pointer;

  &:hover {
    background: #f22f2f;
  }
`;