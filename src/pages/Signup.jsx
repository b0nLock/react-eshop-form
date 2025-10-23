import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema } from '../tools/schema.js'
import { fetchData } from '../tools/fetching.js';

const Signup = ({setFormState, styles}) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: { username: "", name: "", city: "", email: "",
            password: "", repeatpassword: ""
        },
        mode: 'all'
    })

    const onSubmit = (data) => {
        console.log(JSON.stringify(data))
        reset()
        setFormState('signin')
        console.log(fetchData(data))
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.login__form}>
        <h2 className={styles.authform__title}>Create Account</h2>

        <label className={styles["authform__input--name"]}>First Name:</label>
        <input placeholder='First Name' className={`${styles.authform__input} ${errors.username 
            && styles["authform__input--incorrect"]}`}
            {...register("username", { required: "First name is required" })}
        />
        
        {errors?.username && <p className={styles.authform__error}>{errors?.username?.message}</p>}

        <label className={styles["authform__input--name"]}>Last Name:</label>
        <input placeholder='Last Name' className={`${styles.authform__input} ${errors.name 
            && styles["authform__input--incorrect"]}`}
            {...register("name")}
        />

        {errors?.name && <p className={styles.authform__error}>{errors?.name?.message}</p>}

        <label className={styles["authform__input--name"]}>Username:</label>
        <input placeholder='Username' className={`${styles.authform__input} ${errors.city 
            && styles["authform__input--incorrect"]}`}
            {...register("city")}
        />
        
        {errors?.city && <p className={styles.authform__error}>{errors?.city?.message}</p>}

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

        <label className={styles["authform__input--name"]}>Repeat Password:</label>
        <input placeholder='Repeat Password' type='password' 
            className={`${styles.authform__input} ${errors.repeatpassword 
            && styles["authform__input--incorrect"]}`}
            {...register("repeatpassword", { required: "Password is required" })}
        />

        {errors?.repeatpassword && 
        <p className={styles.authform__error}>{errors?.repeatpassword?.message}</p>}

        <div className={styles.authform__actions}>
            <a href='#' onClick={() => setFormState('signin')} 
                className={styles.authform__signin}>Sign in</a>
            <button disabled={!isValid} 
            className={`${styles.authform__submit} 
            ${!isValid && styles["authform__submit--disabled"]}`}>Sign Up</button>
        </div>
    </form>
  )
}

export default Signup