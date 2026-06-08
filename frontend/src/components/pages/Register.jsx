import React from 'react';
import Layout from '../common/Layout';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';

const Register = () => {
    const {
        handleSubmit,
        register,
        setError,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/register`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                if (result.errors) {
                    Object.keys(result.errors).forEach((field) => {
                        setError(field, {
                            type: 'server',
                            message: result.errors[field][0],
                        });
                    });
                }
                return;
            }

            console.log('Registration Success:', result);

            alert('Registration Successful!');

        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="d-flex align-items-center justify-content-center">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div
                            className="card border-0 shadow register"
                            style={{ width: '450px' }}
                        >
                            <div className="card-body p-4">
                                <h3 className="border-bottom pb-3 mb-3">
                                    Register
                                </h3>

                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Name"
                                        {...register('name', {
                                            required: 'Name is required',
                                        })}
                                    />
                                    {errors.name && (
                                        <p className="text-danger mt-1">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Email"
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: {
                                                value:
                                                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message:
                                                    'Enter a valid email address',
                                            },
                                        })}
                                    />
                                    {errors.email && (
                                        <p className="text-danger mt-1">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Password"
                                        {...register('password', {
                                            required:
                                                'Password is required',
                                            minLength: {
                                                value: 8,
                                                message:
                                                    'Password must be at least 8 characters',
                                            },
                                        })}
                                    />
                                    {errors.password && (
                                        <p className="text-danger mt-1">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                    >
                                        Register
                                    </button>
                                </div>

                                <div className="d-flex justify-content-center py-3">
                                    Already have an account? &nbsp;
                                    <Link
                                        className="text-secondary"
                                        to="/login"
                                    >
                                        Login
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default Register;