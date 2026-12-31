const Product = ({id,name,price,childern})=>{
    const divStyle = {border:"2px solid bolck",display:"inline-block",margin:"8px",padding:"8px"}
    return <div style={divStyle}>
        <h4>{name}</h4>
        <p style ={{fontWeight:"bold"}}>id:{id}</p>
        <p>price: rs. {price}/-</p>
        <div>
            {childern}
        </div>
    </div>
}

export default Product