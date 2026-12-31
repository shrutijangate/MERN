import CounterV1 from './components/CounterV1';
import Product from './components/Product';

function App(){
  return<>
  <main className="container">
    <h1 className = "text-danger">Hello,react!</h1>
    <p className = "text-primary">this is my second application.</p>
    <hr/>
    <Product id={1} name = "iphone 17" price={1200.00}>
      <div>Best seller</div>
      <div>sale</div>
    </Product>
    <Product id={2} name="mac book pro" price={2300.00}>
      <div>-----------</div>
    </Product>
    <hr/>
    <CounterV1/>
    <hr/>
  </main>
  </>
}

export default App