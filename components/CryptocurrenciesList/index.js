import './index.css'
import CryptocurrencyItem from '../CryptocurrencyItem'

const CryptocurrenciesList = () => (
  <div>
    <h1>Cryptocurrency Tracker</h1>
    <img
      src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
      alt="cryptocurrency"
    />
    <div className="table_container">
      <div className="table_header">
        <li>Coin Type</li>
        <li>USD</li>
        <li>EURO</li>
      </div>
      <div>
        <CryptocurrencyItem />
      </div>
    </div>
  </div>
)

export default CryptocurrenciesList
