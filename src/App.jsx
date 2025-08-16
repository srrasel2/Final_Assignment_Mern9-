import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from 'react';
import HomePage from "./pages/HomePage";
import NewsPage from "./pages/NewsPage";
import ContactPage from "./pages/ContactPage";
import SingleNewsDetailsPage from "./pages/SingleNewsDetailsPage";
import LoginAndRegisterPages from "./pages/LoginAndRegisterPages";
import UserDashboardProfilePage from "./pages/UserDashboardProfilePage";
import Error from "./pages/Error";


const App = () => { 

   
    return (     

        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />}>Home Page</Route>
                <Route path="/NewsPage" element={<NewsPage />}>News Page</Route>
                <Route path="/SingleNewsDetailsPage" element={<SingleNewsDetailsPage />}>Single News Details Page</Route>
                <Route path="/LoginAndRegisterPages" element={<LoginAndRegisterPages />}>Login And Register Pages</Route>
                <Route path="/UserDashboardProfilePage" element={<UserDashboardProfilePage />}>Contact Us</Route>
                <Route path="/contact" element={<ContactPage />}>Contact Us</Route>

                <Route path="*" element={<Error />}>Contact Us</Route>
            </Routes>
        </BrowserRouter>
    )
};

export default App;
