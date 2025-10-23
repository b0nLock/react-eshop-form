import React from 'react'
import { useForm } from 'react-hook-form'
import { confirmSchema } from '../tools/schema'
import { zodResolver } from "@hookform/resolvers/zod";
import { fetchData } from '../tools/fetching';

const RecoveryPassword = ({setFormState, styles, email}) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: zodResolver(confirmSchema),
        defaultValues: { password: "", repeatpassword: "" },
        mode: 'all'
    })

    const onSubmit = (data) => {
        data = {
            email,
            ...data
        }
        console.log(JSON.stringify(data))
        reset()
        setFormState('signin')
        console.log(fetchData(data))
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.login__form}>
        <h2 className={styles.authform__title}>Forgot Password</h2>
        <p className={styles.authform__desc}>
            Enter your new password
        </p>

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

        <button disabled={!isValid} 
            className={`${styles.authform__submit} 
            ${!isValid && styles["authform__submit--disabled"]}`}>Reset password</button>

        <div className={styles.authform__actions}>
            <a href='#' className={styles.authform__signin} 
                onClick={() => setFormState('signin')}>Sign in</a>
            <a href='#' className={styles.authform__signin} 
                onClick={() => setFormState('signup')}>Sign Up</a>
        </div>
    </form>
  )
}

export default RecoveryPassword