import SelectUser from '../SelectUser/SelectUser';
import styles from './Header.module.css';

function Header() {

  return (
    <>
      <h2 className={styles['header-logo']}>
        Personal Journal
      </h2>
      <SelectUser />
    </>
      
    
  );
}

export default Header;