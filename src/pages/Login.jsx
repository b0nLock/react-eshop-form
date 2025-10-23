import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from '../tools/schema.js'
import { fetchData } from '../tools/fetching.js';

const Login = ({setFormState, styles }) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" },
        mode: 'all'
    })

    const onSubmit = (data) => {
        console.log(JSON.stringify(data))
        reset()
        console.log(fetchData(data))
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.login__form}>
        <h2 className={styles.authform__title}>Sign in</h2>

        <label className={styles["authform__input--name"]}>Email:</label>
        <input placeholder='Email' className={`${styles.authform__input} ${errors.email 
            && styles["authform__input--incorrect"]}`}
            {...register("email", { required: "Email is required" })}
        />
        
        {errors?.email && <p className={styles.authform__error}>{errors?.email?.message}</p>}

        <label className={styles["authform__input--name"]}>Password:</label>
        <input placeholder='Password' type='password' 
            className={`${styles.authform__input} ${errors.password 
            && styles["authform__input--incorrect"]}`}
            {...register("password", { required: "Password is required" })}
        />

        {errors?.password && <p className={styles.authform__error}>{errors?.password?.message}</p>}

        <button disabled={!isValid} 
            className={`${styles.authform__submit} 
            ${!isValid && styles["authform__submit--disabled"]}`}>Log In</button>

        <div className={styles.authform__actions}>
            <a href='#' className={styles.authform__signup} 
                onClick={() => setFormState('signup')}>Create account</a>
            <p>Or</p>
            <a href='#' onClick={() => setFormState('forgot')}>Forgot password?</a>
        </div>
    </form>
  )
}

export default Login