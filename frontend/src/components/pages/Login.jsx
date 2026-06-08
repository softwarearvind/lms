import React, { useContext } from 'react';
import Layout from '../common/Layout';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../context/Auth';

const Login = () => {


    const navigate = useNavigate();

    const {
        handleSubmit,
        register,
        setError,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/login`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            console.log(result);

            if (!response.ok) {

                if (result.errors) {
                    Object.keys(result.errors).forEach((field) => {
                        setError(field, {
                            type: 'server',
                            message: result.errors[field][0],
                        });
                    });
                }

                alert(result.message || 'Login Failed');
                return;
            }

            // Save token & user
            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));

            // Update Context
           

            alert('Login Successful');

            // Redirect
            navigate('/dasborad');

        } catch (error) {
            console.error(error);
            alert('Server Error');
        }
    };

    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="d-flex align-items-center justify-content-center">

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div
                            className="card border-0 shadow login"
                            style={{ width: '450px' }}
                        >
                            <div className="card-body p-4">

                                <h3 className="border-bottom pb-3 mb-3">
                                    Login
                                </h3>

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
                                        })}
                                    />

                                    {errors.email && (
                                        <p className="text-danger mt-1">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Password"
                                        {...register('password', {
                                            required: 'Password is required',
                                        })}
                                    />

                                    {errors.password && (
                                        <p className="text-danger mt-1">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>

                                <div className="d-flex justify-content-between align-items-center">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Login
                                    </button>

                                    <Link
                                        to="/register"
                                        className="text-secondary"
                                    >
                                        Register Here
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

export default Login;