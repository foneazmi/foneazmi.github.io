import { Routes, Route } from 'react-router-dom';
import Terminal from '@/pages/Terminal';
import NtpPage from '@/pages/NtpPage';

export const AppRouter = () => {
  return (
    <Routes>
      {/* NTP is a standalone tool route with its own look */}
      <Route path="ntp" element={<NtpPage />} />

      {/* The terminal is the whole site — every path boots into it */}
      <Route path="*" element={<Terminal />} />
    </Routes>
  );
};
