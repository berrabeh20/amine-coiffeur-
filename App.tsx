
import React, { useState, useEffect } from 'react';
import { AppScreen, UserRole, UserAccount, Workshop, Appointment } from './types';
import { db } from './storage';
import SplashScreen from './screens/SplashScreen';
import RoleSelectionScreen from './screens/RoleSelectionScreen';
import AuthScreen from './screens/AuthScreen';
import UserHomeScreen from './screens/UserHomeScreen';
import BarberHomeScreen from './screens/BarberHomeScreen';
import BarberProfileScreen from './screens/BarberProfileScreen';
import WorkshopDetailsScreen from './screens/WorkshopDetailsScreen';
import BookingScreen from './screens/BookingScreen';
import RatingScreen from './screens/RatingScreen';
import CreateWorkshopScreen from './screens/CreateWorkshopScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<UserAccount | null>(null);
  const [appointmentToRate, setAppointmentToRate] = useState<Appointment | null>(null);

  const navigate = (screen: AppScreen) => setCurrentScreen(screen);

  const handleRoleSelection = (role: UserRole) => {
    if (role === UserRole.CUSTOMER) navigate(AppScreen.USER_AUTH);
    else navigate(AppScreen.BARBER_AUTH);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    navigate(AppScreen.ROLE_SELECTION);
  };

  const onAuthSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    if (user.role === UserRole.CUSTOMER) navigate(AppScreen.USER_HOME);
    else navigate(AppScreen.BARBER_HOME);
  };

  const refreshUser = () => {
    if (!currentUser) return;
    const users = db.getUsers();
    const updated = users.find(u => u.id === currentUser.id);
    if (updated) setCurrentUser(updated);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.SPLASH:
        return <SplashScreen onNext={() => navigate(AppScreen.ROLE_SELECTION)} />;
      case AppScreen.ROLE_SELECTION:
        return <RoleSelectionScreen onSelectRole={handleRoleSelection} />;
      case AppScreen.USER_AUTH:
        return <AuthScreen role={UserRole.CUSTOMER} onAuthSuccess={onAuthSuccess} onBack={() => navigate(AppScreen.ROLE_SELECTION)} />;
      case AppScreen.BARBER_AUTH:
        return <AuthScreen role={UserRole.BARBER} onAuthSuccess={onAuthSuccess} onBack={() => navigate(AppScreen.ROLE_SELECTION)} />;
      case AppScreen.USER_HOME:
        return (
          <UserHomeScreen 
            currentUser={currentUser} 
            onLogout={handleLogout} 
            onSelectBarber={(barber) => { setSelectedBarber(barber); navigate(AppScreen.BOOKING); }} 
            onSelectWorkshop={(ws) => { setSelectedWorkshop(ws); navigate(AppScreen.WORKSHOP_DETAILS); }} 
            onRateAppointment={(app) => { setAppointmentToRate(app); navigate(AppScreen.RATING); }}
          />
        );
      case AppScreen.BARBER_HOME:
        return <BarberHomeScreen onLogout={handleLogout} onSelectWorkshop={(ws) => { setSelectedWorkshop(ws); navigate(AppScreen.WORKSHOP_DETAILS); }} onGoToProfile={() => navigate(AppScreen.BARBER_PROFILE)} />;
      case AppScreen.BARBER_PROFILE:
        return <BarberProfileScreen user={currentUser} onUserUpdate={refreshUser} onLogout={handleLogout} onBack={() => navigate(AppScreen.BARBER_HOME)} onCreateWorkshop={() => navigate(AppScreen.CREATE_WORKSHOP)} />;
      case AppScreen.CREATE_WORKSHOP:
        return <CreateWorkshopScreen currentUser={currentUser!} onWorkshopCreated={() => { refreshUser(); navigate(AppScreen.BARBER_PROFILE); }} onBack={() => navigate(AppScreen.BARBER_PROFILE)} />;
      case AppScreen.WORKSHOP_DETAILS:
        return <WorkshopDetailsScreen workshop={selectedWorkshop} currentUser={currentUser} onBack={() => navigate(currentUser?.role === UserRole.BARBER ? AppScreen.BARBER_HOME : AppScreen.USER_HOME)} onSelectBarber={(barber) => { setSelectedBarber(barber); navigate(AppScreen.BOOKING); }} />;
      case AppScreen.BOOKING:
        return <BookingScreen barber={selectedBarber} currentUser={currentUser} onBookingConfirmed={() => navigate(AppScreen.USER_HOME)} onBack={() => navigate(AppScreen.USER_HOME)} />;
      case AppScreen.RATING:
        return <RatingScreen appointment={appointmentToRate} onRatingFinished={() => { setAppointmentToRate(null); navigate(AppScreen.USER_HOME); }} />;
      default:
        return <SplashScreen onNext={() => navigate(AppScreen.ROLE_SELECTION)} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-black shadow-2xl overflow-hidden flex flex-col">
      {renderScreen()}
    </div>
  );
};

export default App;
