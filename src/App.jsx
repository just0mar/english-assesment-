import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import LandingPage from './pages/LandingPage'
import LearningHubPage from './pages/LearningHubPage'
import AssessmentRegistrationPage from './pages/AssessmentRegistrationPage'
import AssessmentQuestionPage from './pages/AssessmentQuestionPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="learning-hub" element={<LearningHubPage />} />
          <Route path="assessment/register" element={<AssessmentRegistrationPage />} />
          <Route path="assessment/question" element={<AssessmentQuestionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
