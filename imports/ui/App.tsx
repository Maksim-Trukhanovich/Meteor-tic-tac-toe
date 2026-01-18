import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home/Home';
import { Login } from './pages/Login/Login';
import { Register } from './pages/Register/Register';
import { Room } from './pages/Room/Room';
import { ProtectedRoute } from './shared/ProtectedRoute/ProtectedRoute';
import { Layout } from './shared/Layout/Layout';
import { ROUTES } from '/imports/constants/routes.constants';

export const App = () => (
  <div>
    <Routes>
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route
        path={ROUTES.HOME}
        element={
          <ProtectedRoute>
            <Layout>
              <Home />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ROOM}
        element={
          <ProtectedRoute>
            <Layout>
              <Room />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  </div>
);
