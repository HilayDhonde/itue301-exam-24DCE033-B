import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import LoginPage from "./pages/LoginPage";
import BookParcelPage from "./pages/BookParcelPage";
import MyParcelsPage from "./pages/MyParcelsPage";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

const AgentPanel = lazy(() => import("./pages/AgentPanel"));

const App = () => {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/book"
          element={
            <ProtectedRoute>
              <BookParcelPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-parcels"
          element={
            <ProtectedRoute>
              <MyParcelsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/agent"
          element={
            <ProtectedRoute requiredRole="agent">
              <Suspense fallback={<h3>Loading agent tools...</h3>}>
                <AgentPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
