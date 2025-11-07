'use client '
import React, { useState, useEffect } from 'react';

const Preference = ({ data, setSteps, setData }) => {

    const [userData, setUserData] = useState(data);

    useEffect(() => {
        setUserData(data);
    }, [data]);


    const handleChange = (idToUpdate, text) => {
        const updatedData = { ...userData };

        updatedData.data = updatedData.data.map((item) => {
            if (item.userId === idToUpdate) {
                return { ...item, value: text };
            }
            return item;
        });

        setUserData(updatedData);
        setData((prev) => ({...prev, preference:  updatedData }))

    };

      const handleSubmit = () => {
        console.log('Submitting data:', userData.data);
         const allRequiredFilled = userData.data.every(item => {
            const isRequired = Boolean(item.required === 'true');
            if (isRequired) {
                return item.value.trim() !== '';
            }
            return true;
        });
        if (allRequiredFilled) {
            console.log('Submitting data:', userData.data);
            setSteps((prev) => ({ ...prev, step3: true }));
            console.log('userDataaaaaaa', userData);
        } else {
            alert('Please fill in all required details before proceeding.');
        }
    }

    const handleBack = () => {
        setSteps((prev) => ({ ...prev, step2: false }));
    }


    return (
        <div>
            <h2 className='text-2xl'>{userData?.title}</h2>

            <ul>
                {
                    userData?.data?.map((el, index) => {
                        return (
                            <li key={index}>
                                <label>{el?.title}:</label>
                                <input
                                    className='border m-2'
                                    type={el.type}
                                    value={el.value}
                                    placeholder={el.placeholder}
                                    required={el.required === 'true'}
                                    onChange={(e) => handleChange(el?.userId, e.target.value)}
                                />
                            </li>
                        )
                    })
                }
            </ul>


            <button className='bg-blue-500 p-2 rounded' onClick={handleBack}>Back</button>

            <button className='bg-blue-500 p-2 rounded' onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default Preference;
