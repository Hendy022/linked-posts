import { Button, Input, Select, SelectItem } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { sendRegisterData } from '../Services/authServices.js';
import { Link, useNavigate } from 'react-router-dom';
import { schema } from '../Schema/registerSchema.js';


export default function Register() {

    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState(null);

    const { handleSubmit, register, formState: { errors , touchedFields } } = useForm({
        defaultValues: {
            name: '',
            email: '',
            password: '',
            rePassword: '',
            dateOfBirth: '',
            gender: ''
        },
        resolver: zodResolver(schema),
        mode: 'onBlur',
        reValidateMode: 'onBlur'
    })

    const navigate = useNavigate();

    async function signUp(userData) {
        setLoading(true);

        const response = await sendRegisterData(userData)

        if (response.message ) {
            navigate('/login');
        }else{
            setApiError(response.error)
        }
        setLoading(false)
        
    }

    return <>

        <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
            <h1 className='text-2xl text-center mb-4'>Register Now</h1>

            <form onSubmit={handleSubmit(signUp)} className='flex flex-col gap-4 '>




                <Input isInvalid={Boolean(errors.name && touchedFields.name )} errorMessage={errors.name?.message} variant='bordered' label="Name" {...register('name')} type="text" />
                {/* {errors.name && <p>{errors.name?.message}</p>} */}


                <Input isInvalid={Boolean(errors.email && touchedFields.email)} errorMessage={errors.email?.message} variant='bordered' label="Email" {...register('email')} type="email" />


                <Input isInvalid={Boolean(errors.password && touchedFields.password)} errorMessage={errors.password?.message} variant='bordered' label="Password" {...register('password')} type="password" />


                <Input isInvalid={Boolean(errors.rePassword&& touchedFields.rePassword)} errorMessage={errors.rePassword?.message} variant='bordered' label="RePassword" {...register('rePassword')} type="password" />


                <div className="flex gap-3">

                    <Input isInvalid={Boolean(errors.dateOfBirth && touchedFields.dateOfBirth)} errorMessage={errors.dateOfBirth?.message} variant='bordered' label="DateOfBirth" {...register('dateOfBirth')} type="date" />
                    <Select isInvalid={Boolean(errors.gender && touchedFields.gender)} errorMessage={errors.gender?.message} variant='bordered' label="Select your Gender" {...register('gender')} >

                        <SelectItem key={'male'}>Male</SelectItem>
                        <SelectItem key={'female'}>feMale</SelectItem>

                    </Select>
                </div>
                <Button isLoading={loading} type='submit'>Register</Button>
                        <div> If you have account please, <Link to={'/login'} className='text-blue-600'>Sign In </Link>  </div>
                {apiError && <span className='text-center text-red-500'> {apiError} </span> }
            </form>
        </div>

    </>
}
