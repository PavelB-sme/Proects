import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';
import type { ProductCardProps } from './ProductCard.props';
import { useDispatch } from 'react-redux';
import type { AppDispath } from '../../store/store';
import { cartActions } from '../../store/cart.slice';
import type { MouseEvent } from 'react';

function ProductCard(props: ProductCardProps) {
	const dispatch = useDispatch<AppDispath>();
	
	const add = (e: MouseEvent) => {
	e.preventDefault();
	dispatch(cartActions.add(props.id));
	};

	return (
		<Link to={`/product/${props.id}`} className={styles['link']}>
				<div className={styles['card']}>
			<div className={styles['head']} style={{backgroundImage: `url('${props.image}')`}}>
				<div className={styles['price']}>
					{props.price}&nbsp;
					<span className={styles['currency']}>₽</span>
				</div>
				<button className={styles['add-to-cart']}  onClick={add}>
					<img src="/card-button.svg" alt="добавить в корзину" className={styles['icon-bag']}/>
				</button>
				<div className={styles['rating']}>
					{props.rating}&nbsp;
					<img src="/star-icon.svg" alt="иконка звезды" className={styles['icon']}/>
				</div>
			</div>
			<div className={styles['footer']}>
				<div className={styles['title']}>{props.name}</div>
				<div className={styles['description']}>{props.description}</div>
			</div>
		</div>
		</Link>

	);
}


export default ProductCard;