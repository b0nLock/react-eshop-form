
import './App.css'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Recovery from './pages/Recovery'
import { useState } from 'react'
import styles from './Login.module.css'
import Logo from "./assets/logo.png"


function App() {

  const [formState, setFormState] = useState('signin');

  return (
    <div className={styles.login}>
      <h1 className={styles.login__title}>
          Welcome to <span className={styles["login__title--name"]}>E’Shop</span>!</h1>
      <div className={styles.login__menu}>
          <div className={styles["login__menu--image"]}>
              <img src={Logo} alt="logo" />
          </div>
          {formState === 'signin' && <Login styles={styles} setFormState={setFormState} />}
          {formState === 'signup' && <Signup styles={styles} setFormState={setFormState} />}
          {formState === 'forgot' && <Recovery styles={styles} setFormState={setFormState} />}
      </div>
  </div>
  )
}

export default App
