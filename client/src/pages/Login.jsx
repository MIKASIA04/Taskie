import React, { useState } from 'react';
import styled from 'styled-components';
import API from '../api/client';

const Page = styled.div`
  height: 100vh;
  background: #f8f5f2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

/* 🔥 BRAND HERO */
const Brand = styled.h1`
  font-size: 48px;
  letter-spacing: 8px;
  margin-bottom: 80px;
  font-weight: 500;
  color: #1f1f1f;
`;

/* 🔥 FORM */
const Box = styled.div`
  width: 320px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 0;
  margin-bottom: 30px;
  border: none;
  border-bottom: 1px solid #e7e2dc;
  background: transparent;

  &:focus {
    outline: none;
    border-color: #1f1f1f;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 14px;
  margin-top: 10px;
  border: none;
  background: #1f1f1f;
  color: #fff;
  letter-spacing: 2px;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`;

const Login = ({ setAuth }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setAuth(true);
    } catch {
      alert('Login failed');
    }
  };

  return (
    <Page>

      <Brand>TASKIE</Brand>

      <Box>
        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button onClick={handleLogin}>
          CONTINUE
        </Button>
      </Box>

    </Page>
  );
};

export default Login;