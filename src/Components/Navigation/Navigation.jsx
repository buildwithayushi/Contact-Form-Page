import styles from './Navigation.module.css';
import '../../App.css'

const Navigation = () =>{
  return (
    <nav className={`${styles.navigation} container`} >
      <div className="logo">
        <img src="/images/Frame 2 1.png" alt="" />
      </div>
      <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact</li>
        </ul>
    </nav>
  )
}
export default Navigation;