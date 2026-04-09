import React, { useState } from 'react';
import styled from 'styled-components';
import { useTasks } from '../hooks/useTasks';

const Page = styled.div`
  min-height: 100vh;
  background: #f8f5f2;
  display: flex;
  flex-direction: column;
`;

/* 🔥 HEADER */
const Header = styled.div`
  width: 100%;
  padding: 28px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Brand = styled.div`
  font-size: 16px;
  letter-spacing: 6px;
  font-weight: 500;
  color: #1f1f1f;
`;

const Logout = styled.button`
  border: none;
  background: none;
  font-size: 13px;
  color: #a8a29e;
  cursor: pointer;

  &:hover {
    color: #1f1f1f;
  }
`;

/* 🔥 MAIN CENTER */
const Center = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

/* 🔥 HERO TEXT */
const Title = styled.h1`
  font-size: 64px;
  font-weight: 400;
  font-family: "Playfair Display", serif;
  color: #1f1f1f;
  margin-bottom: 12px;
  text-align: center;
`;

const Sub = styled.p`
  color: #9c958f;
  margin-bottom: 60px;
  text-align: center;
`;

/* 🔥 INPUT AREA */
const InputWrap = styled.div`
  width: 500px;
  max-width: 90%;
`;

const Input = styled.input`
  width: 100%;
  padding: 18px 0;
  border: none;
  border-bottom: 1px solid #e7e2dc;
  background: transparent;
  font-size: 16px;
  text-align: center;

  &::placeholder {
    color: #b8b2ac;
  }

  &:focus {
    outline: none;
    border-color: #1f1f1f;
  }
`;

/* 🔥 TASK LIST */
const Tasks = styled.div`
  width: 500px;
  max-width: 90%;
  margin-top: 40px;
`;

const Task = styled.div`
  padding: 14px 0;
  border-bottom: 1px solid #f0ebe6;
  display: flex;
  justify-content: space-between;

  transition: all 0.2s ease;

  &:hover {
    transform: translateX(4px);
  }
`;

const Text = styled.span`
  color: #2c2c2c;
`;

const Delete = styled.span`
  font-size: 12px;
  color: #b8b2ac;
  cursor: pointer;

  &:hover {
    color: #1f1f1f;
  }
`;

const Dashboard = () => {
  const { tasks, addTask, deleteTask } = useTasks();
  const [text, setText] = useState('');

  const logout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text);
    setText('');
  };

  return (
    <Page>

      {/* 🔥 HEADER */}
      <Header>
        <Brand>TASKIE</Brand>
        <Logout onClick={logout}>Logout</Logout>
      </Header>

      {/* 🔥 CENTER */}
      <Center>
        <Title>Hello, lovely user</Title>
        <Sub>Design your day with clarity and intention.</Sub>

        <InputWrap>
          <Input
            placeholder="Write something meaningful..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
        </InputWrap>

        <Tasks>
          {tasks.map((task) => (
            <Task key={task._id}>
              <Text>{task.text}</Text>
              <Delete onClick={() => deleteTask(task._id)}>
                remove
              </Delete>
            </Task>
          ))}
        </Tasks>
      </Center>

    </Page>
  );
};

export default Dashboard;