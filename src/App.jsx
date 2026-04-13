import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UserList from './UserList'
import UserDetails from './UserDetails'
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </BrowserRouter>
  )
} 