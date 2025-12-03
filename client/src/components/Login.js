import { Container, Row, Col, FormGroup, Label, Input, Button } from 'reactstrap';
import Logo from '../assets/logo.png';
import { UserSchemaValidation } from '../validations/userSchemaValidation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUser } from '../features/UserSlice';
import { useDispatch, useSelector } from 'react-redux';

const Login = () => {

    let [email, setEmail] = useState('');
    let [password, setPassword] = useState('');
    const [showLogin, setShowLogin] = useState(false);

    const dispatch = useDispatch();
    const user = useSelector((state) => state.users.user);
    const isSuccess = useSelector((state) => state.users.isSuccess);
    const isError = useSelector((state) => state.users.isError);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit: submitForm,
        formState: { errors }
    } = useForm({ resolver: yupResolver(UserSchemaValidation) });

    const validate = () => {
        dispatch(getUser({ email, password }));
    };

    useEffect(() => {
        if (user && isSuccess) navigate("/ontheway");
        if (isError) navigate("/");
    }, [user, isSuccess, isError, navigate]);

    return (
        <Container fluid className="p-0">
            <Row className='div-row m-0'>
                <Col md='6' className='div-col m-0'>
                    <form className='div-form'>

                        {/* Logo */}
                        <div>
                            <img
                                alt='Logo'
                                className='img-fluid rounded mx-auto d-block'
                                src={Logo}
                            />
                        </div>

                        
                        {!showLogin && (
                            <>
                               
                                <div style={{ height: "70px" }}></div>

                                <FormGroup className='text-center mt-4'>
                                    <Button
                                        className="form-control"
                                        style={{
                                            width: "60%",            
                                            padding: "14px 0",       
                                            borderRadius: "10px",
                                            margin: "0 auto",
                                            display: "block",
                                            backgroundColor: "#444444",
                                            color: "white",
                                            border: "none"
                                        }}
                                        onClick={() => setShowLogin(true)}
                                    >
                                       <b> ENTER </b>
                                    </Button>
                                </FormGroup>

                                
                                <div style={{ height: "250px" }}></div>
                            </>
                        )}

                        
                        {showLogin && (
                            <>
                                <FormGroup>
                                    <Label>Email</Label>
                                    <input
                                        {...register('email', {
                                            value: email,
                                            onChange: (e) => setEmail(e.target.value)
                                        })}
                                        placeholder='Please Enter your Email here...'
                                        type='email'
                                        className='form-control'
                                    />
                                    <p style={{ color: 'red' }}>{errors.email?.message}</p>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Password</Label>
                                    <input
                                        {...register('password', {
                                            value: password,
                                            onChange: (e) => setPassword(e.target.value)
                                        })}
                                        placeholder='Please Enter your Password here...'
                                        type='password'
                                        className='form-control'
                                    />
                                    <p style={{ color: 'red' }}>{errors.password?.message}</p>
                                </FormGroup>

                                <FormGroup>
                                    <Input type='checkbox' />{" "}
                                    <Label>Remmber Me</Label>
                                </FormGroup>

                                <FormGroup>
                                    <Button
                                        onClick={submitForm(validate)}
                                        className='form-control'
                                        color='dark'>
                                        Sign In
                                    </Button>
                                </FormGroup>

                                <FormGroup className='text-center'>
                                    <Label>
<Link to="/forgot-password">Forget password?</Link>
</Label>
                                </FormGroup>

                                <FormGroup className='text-center'>
                                    <Label>
                                        No Account? <Link to='/register'>Sign Up Now...</Link>
                                    </Label>
                                </FormGroup>
                            </>
                        )}

                    </form>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;