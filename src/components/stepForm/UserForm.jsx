'use client'
import React, { useState } from 'react'
import userJson from "@/lib/jsonFiles/userData.json"
import PersonalInfo from './PersonalInfo'
import Address from './Address'
import Preference from './Preference'
import SummaryForm from './SummaryForm'


const UserForm = () => {

    const [data, setData] = useState(userJson)
    const [steps, setSteps] = useState({
        step1: false,
        step2: false,
        step3: false,
        step4: false,
    })

    console.log('userJson', data)

    console.log('seeStep', steps)

    const handleBack = () => {
        setSteps((prev) => ({ ...prev, step4: false }));
    }

    return (
        <div className='flex flex-col justify-center'>

            {
                !steps?.step1 ?
                    <PersonalInfo
                        data={data?.personalInfo}
                        setSteps={setSteps}
                        setData={setData}
                    />
                    :
                    !steps?.step2 ?
                        <Address
                            data={data?.addressDetails}
                            setSteps={setSteps}
                            setData={setData}
                        />
                        :
                        !steps.step3 ?

                            <Preference
                                data={data?.preference}
                                setSteps={setSteps}
                                setData={setData}
                            />
                            :
                            !steps.step4 ?
                                <SummaryForm
                                    data={data}
                                    setSteps={setSteps}

                                />
                                : <div>
                                    "Submitted Form Filled"


                                    <button className='bg-blue-500 p-2 rounded' onClick={handleBack}>Back</button>

                                </div>
            }

        </div>
    )
}

export default UserForm