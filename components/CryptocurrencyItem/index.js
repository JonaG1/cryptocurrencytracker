import {Component} from 'react'
import {TailSpin} from 'react-loader-spinner'


class CryptocurrencyItem extends Component {
  state = {currencyData: [], isLoading: true}

 

  componentDidMount() {
    this.getCurrencyItem()
  }

  getCurrencyItem = async () => {
    const response = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await response.json()
    const updatedData = data.map(each => ({
      id: each.id,
      currencyName: each.currency_name,
      usdValue: each.usd_value,
      euroValue: each.euro_value,
      currencyLogo: each.currency_logo,
    }))
    this.setState({
      currencyData: updatedData,
      isLoading: false,
    })
  }

  render() {
    const {currencyData, isLoading} = this.state

    if (isLoading) {
      return (
        <div data-testid="loader" className="loader_container">
          <TailSpin height="80"
        width="80"
        color="#4fa94d"
        ariaLabel="tail-spin-loading" />
        </div>
      )
    }

    return (
      <div>
        {currencyData.map(each => (
          <div className="currency_item" key={each.id}>
            <p>
              <img
                src={each.currencyLogo}
                className="currency_image"
                alt="currency_logo"
              />
              {each.currencyName}
            </p>
            <p className="money">{each.usdValue} </p>
            <p className="money">{each.euroValue} </p>
          </div>
        ))}
      </div>
    )
  }
}

export default CryptocurrencyItem
