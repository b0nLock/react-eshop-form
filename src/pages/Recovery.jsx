import React, { useState } from 'react'
import RecoveryEmail from '../components/RecoveryEmail';
import RecoveryPassword from '../components/RecoveryPassword';

const Recovery = ({setFormState, styles}) => {

    const [recoveryStage, setRecoveryStage] = useState(1)
    const [email, setEmail] = useState('')

  return (
    <>
        {recoveryStage == 1 ? 
            <RecoveryEmail setEmail={setEmail} 
                setFormState={setFormState} setRecoveryStage={setRecoveryStage} styles={styles} /> 
            :
            <RecoveryPassword setFormState={setFormState} email={email}
                styles={styles} />
        }
    </>
  )
}

export default Recovery