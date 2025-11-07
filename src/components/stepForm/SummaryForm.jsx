import React from 'react'

const SummaryForm = ({data, setSteps}) => {

    console.log('submittedFullData', data)

    const handleSubmit = () => {
        setSteps((prev) => ({ ...prev, step4: true }));
    }

    const handleBack = () => {
        setSteps((prev) => ({ ...prev, step3: false }));
    }



  return (
    <div>

    Submitted data

 <ul>
                {data?.personalInfo.data?.map((el) => {
                    return (
                        <li key={el.userId}>
                            <label>{el?.title}:</label>
                            <input
                                className='border m-2'
                                type={el.type}
                                value={el.value}
                                placeholder={el.placeholder}
                                required={el.required === 'true'}
                                readOnly
                            />
                        </li>
                    )
                })}
            </ul>

            <ul>
                {
                    data?.addressDetails?.data?.map((el, index) => {
                        return (
                            <li key={index}>
                                <label>{el?.title}:</label>
                                <input
                                    className='border m-2'
                                    type={el.type}
                                    value={el.value}
                                    placeholder={el.placeholder}
                                    required={el.required === 'true'}
                                    readOnly
                                />
                            </li>
                        )
                    })
                }
            </ul>

             <ul>
                {
                    data?.preference?.data?.map((el, index) => {
                        return (
                            <li key={index}>
                                <label>{el?.title}:</label>
                                <input
                                    className='border m-2'
                                    type={el.type}
                                    value={el.value}
                                    placeholder={el.placeholder}
                                    required={el.required === 'true'}
                                    readOnly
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

export default SummaryForm