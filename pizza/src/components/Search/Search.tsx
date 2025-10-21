import { forwardRef } from 'react';
import styles from './Search.module.css';
import cn from 'classnames';
import type { SearchProps } from './Search.props';

const Search = forwardRef<HTMLInputElement, SearchProps>( function Search({ className, isValid = true, ...props }, ref) {

	return (
		<div className={styles['input-wrapper']}>
			<input {...props} ref={ref} className={cn(styles['input'], className, styles['input'], {
				[styles['invalid']]: !isValid
			})} {...props}/>
			<img src="/search.svg" alt="иконка лупы" className={styles['icon']}/>
		</div>

	);
});

export default Search;