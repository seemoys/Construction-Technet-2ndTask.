import { useState } from "react"
import SideBar from "./component/SideBar/SideBar"
import SideBarSand from "./component/SideBarSand/SideBarSand"
import ProductCard from "./component/ProductCard/ProductCard";
import sampleProducts from "./Data/MyData"; 
import './App.css'

function App() {

  const [selectedSand, setSelectedSand] = useState("Manufacture Sand");
  const [sortOrder, setSortOrder] = useState("asc");
  const [searchTerm, setSearchTerm] = useState("");

  const handleSandClick = (sandType) => {
    setSelectedSand(sandType);
  } 

  let filterProducts = selectedSand ? sampleProducts.filter((products) => products.title === selectedSand) : selectedSand;

  if (searchTerm) {
    filterProducts = filterProducts.filter((product)=> 
      product.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) 
        
    );
  }

  filterProducts.sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.company.localeCompare(b.company);
    } else {
      return b.company.localeCompare(a.company);
    }
  });

  return (
    <>
      <div style={{display:"flex"}}>
        <SideBar />
        <SideBarSand onSandClick={handleSandClick} />
        <div className="container">
          <div className="sort-search">
          <div className="sort">
            <select className="sort-select" onChange={(e)=>setSortOrder(e.target.value)} value={sortOrder}>
              <option value="asc">Sort A-Z or a-z</option>
              <option value="desc">Sort Z-A or z-a</option>
             </select>
          </div>
          <div className="search">
              <input type="text" placeholder="Search Company Name here!!!" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
          </div>
        </div>
        <div className="products">
          {filterProducts.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        </div>
        
      </div>
    </>
  )
}

export default App
