import React from 'react';
import {Routes,Route} from 'react-router-dom';
import {AppProvider} from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import Property from './pages/Property';
import Auth from './pages/Auth';
import Saved from './pages/Saved';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
export default function App(){return <AppProvider><Layout><Routes><Route path="/" element={<Home/>}/><Route path="/search" element={<Search/>}/><Route path="/property/:id" element={<Property/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/saved" element={<Saved/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="*" element={<NotFound/>}/></Routes></Layout></AppProvider>}