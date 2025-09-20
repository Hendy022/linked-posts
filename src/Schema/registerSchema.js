
import * as zod from 'zod'


export const schema = zod.object({
    name: zod.string().nonempty('Name Is Required')
        .min(3, 'Name Must Be At Least 3 Characters')
        .max(20, 'Name Must Be At Most 20 Character'),

    email: zod.string().nonempty('Email Is Required')
        .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Email is InValid'),

    password: zod.string().nonempty('Password Is Required')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/, 'Password is InValid'),

    rePassword: zod.string().nonempty('RePassword Is Required'),

    dateOfBirth: zod.coerce.date('Date is required').refine((value) => {
        const userAge = value.getFullYear();
        const now = new Date().getFullYear();
        const diff = now - userAge;

        return diff >= 18
    }, 'age less than 18'),

    gender: zod.string().nonempty('Gender Is Required'),

}).refine((data) => data.password === data.rePassword, { path: ['rePassword'], message: 'password and rePassword dont match' });
