import './assets/css/storeStyle.css';
import ShopItemFunc from './components/ShopItemFunc';


const item = {
  brand: 'Tiger of Sweden',
  title: 'Leonard coat',
  description: 'Minimalistic coat in cotton-blend',
  descriptionFull: "Men's minimalistic overcoat in cotton-blend. Features a stand-up collar, concealed front closure and single back vent. Slim fit with clean, straight shape. Above-knee length.",
  price: 399,
  currency: '£'
};

export default function OnlineStorePage() {
    return (
      <div className="container">
        <h2 className="title-main">Task 1. Online Store (Function Component)</h2>
        <div className="description-main">Понимаю, что заголовков первого уровня в реальности может быть только один. 
          Но я вынесу все три задания на одну страницу. 
          В задании кстати тоже семантика нарушена. 
          Заголовок второго уровня стоит выше заголовка первого. 
          Это дизайнерское решение, но симантически некорректное.
        </div>
        <div className="background-element">
        </div>
        <div className="highlight-window">
          <div className='highlight-overlay'></div>
        </div>
        <div className="window">
          <ShopItemFunc item={item} />
        </div>
      </div>
    )
}