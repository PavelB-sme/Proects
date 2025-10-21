import { useLoaderData, useNavigate } from "react-router-dom";
import type { Product } from "../../interfaces/product.interface";
import styles from './Product.module.css';
import Button from "../../components/Button/Button";
import { cartActions } from "../../store/cart.slice";
import { useDispatch } from "react-redux";
import type { AppDispath } from "../../store/store";

export function Product() {
  const product = useLoaderData() as Product;
  const dispatch = useDispatch<AppDispath>();
  const navigate = useNavigate();
  const add = () => {
    dispatch(cartActions.add(product.id));
    };

  return (<>
    <div className={styles.headers}>
      <img src="/back-icon.svg" alt="кнопка назад" className={styles['icon-back']} onClick={() => navigate('/')}/>
      <div className={styles.name}>{product.name}</div>
      <Button appereance="small" className={styles.cart} onClick={add}>
        <img src="/card-button.svg" alt="добавить в корзину" className={styles['icon-bag']}/>
        В корзину</Button>
    </div>
    <div className={styles.main}>
      <div className={styles.image} style={{backgroundImage: `url('${product.image}')`}}></div> 
      <div className={styles.information}>
        <div className={styles.price}>Цена <div>{product.price}&nbsp;<span>₽</span></div></div>
        <div className={styles['rating']}>Рейтинг
          <div className={styles['rating-number']}>
            {product.rating}&nbsp;
            <img src="/star-icon.svg" alt="иконка звезды" className={styles['icon-star']}/>
          </div>
					
				</div>
        <div className={styles.compound}>Состав: 
          <div className={styles.ingredients}>     
            {product.ingredients.map((ingredient, index) => (
      <div key={index} className={styles.ingredient}>• {ingredient}</div>
    ))}
    </div>
        </div>
      </div>
    </div>
    
  </>
    


  
  );
};