import ShoppingCart from '@ant-design/icons/ShoppingCartOutlined';
import styles from './index.module.scss';

const Navigation = () => {
  const navItems = [
    { id: 1, label: 'Shop' },
    { id: 2, label: 'Newstand' },
    { id: 3, label: 'Who we are' },
    { id: 4, label: 'My profile' },
  ];

  return (
    <nav className={styles.navigation}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.worldPeas}>World Peas</span>
        </div>
        
        <ul className={styles.navItems}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href="#" className={styles.navLink}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button className={styles.cartButton}>
          <ShoppingCart className={styles.cartIcon} />
          <span className={styles.basketText}>Basket (3)</span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
