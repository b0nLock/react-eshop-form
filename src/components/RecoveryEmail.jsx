import React from 'react'
import { useForm } from 'react-hook-form'
import { recoverySchema } from '../tools/schema'
import { zodResolver } from "@hookform/resolvers/zod";
import { fetchData } from '../tools/fetching';

const RecoveryEmail = ({setFormState, styles, setRecoveryStage, setEmail}) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: zodResolver(recoverySchema),
        defaultValues: { email: "" },
        mode: 'all'
    })

    const onSubmit = (data) => {
        // console.log(JSON.stringify(data))
        reset()
        setEmail(data.email)
        console.log(data.email)
        setRecoveryStage(2)
        console.log(fetchData(data))
    }
    
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.login__form}>
        <h2 className={styles.authform__title}>Forgot Password</h2>
        <p className={styles.authform__desc}>
            Enter the email address associated with your account and follow the 
            following instructions to reset your password
        </p>

        <label className={styles["authform__input--name"]}>Email:</label>
        <input placeholder='Email' className={`${styles.authform__input} ${errors.email 
            && styles["authform__input--incorrect"]}`}
            {...register("email", { required: "Email is required" })}
        />
        
        {errors?.email && <p className={styles.authform__error}>{errors?.email?.message}</p>}

        <button disabled={!isValid}
            className={`${styles.authform__submit} 
            ${!isValid && styles["authform__submit--disabled"]}`}>Next</button>

        <div className={styles.authform__actions}>
            <a href='#' className={styles.authform__signin} 
                onClick={() => setFormState('signin')}>Sign in</a>
            <a href='#' className={styles.authform__signin} 
                onClick={() => setFormState('signup')}>Sign Up</a>
        </div>
    </form>
  )
}

export default RecoveryEmail