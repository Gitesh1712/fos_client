import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../../components/AppIcon';

import LoginHeader from './components/LoginHeader';
import SecurityBadges from './components/SecurityBadges';
import LoginForm from './components/LoginForm';

const baseURL = import.meta.env.VITE_API_URL;



const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 1. Removed role and country from initial state
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const mockCredentials = [
    {
      email: "nick.fury@shield.com",
      password: "Admin@2025",
      role: "admin",
      country: "India",
      name: "Nick Fury"
    },
    {
      email: "captain.marvel@shield.com",
      password: "Manager@India2025",
      role: "manager",
      country: "India",
      name: "Captain Marvel"
    },
    {
      email: "captain.america@shield.com",
      password: "Manager@USA2025",
      role: "manager",
      country: "America",
      name: "Captain America"
    },
    {
      email: "thanos@shield.com",
      password: "Team@India2025",
      role: "team_member",
      country: "India",
      name: "Thanos"
    },
    {
      email: "thor@shield.com",
      password: "Team@India2025",
      role: "team_member",
      country: "India",
      name: "Thor"
    },
    {
      email: "travis@shield.com",
      password: "Team@USA2025",
      role: "team_member",
      country: "America",
      name: "Travis"
    }
  ];

  // Removed roleOptions and countryOptions arrays as they are no longer needed for input

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    const storedCountry = localStorage.getItem('userCountry');
    
    if (storedRole && storedCountry) {
      navigate('/restaurant-list', { replace: true });
    }
  }, [navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'Password is required';
    } 
    // You can keep the length check if you want strict validation on frontend
    else if (formData?.password?.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    // 2. Removed validation for role and country

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
    
    if (loginError) {
      setLoginError('');
    }
  };

  // const handleSubmit = async (e) => {
  //   e?.preventDefault();
  //   setLoginError('');

  //   if (!validateForm()) {
  //     return;
  //   }

  //   setIsLoading(true);

  //   setTimeout(() => {
  //     // 3. Update Logic: Find user based ONLY on email and password
  //     const user = mockCredentials?.find(
  //       cred => 
  //         cred?.email?.toLowerCase() === formData?.email?.toLowerCase() &&
  //         cred?.password === formData?.password
  //     );

  //     if (user) {
  //       // 4. Auto-detect Role and Country from the found user object
  //       localStorage.setItem('userRole', user?.role);
  //       localStorage.setItem('userCountry', user?.country);
  //       localStorage.setItem('userName', user?.name);
  //       localStorage.setItem('userEmail', user?.email);

  //       const from = location?.state?.from?.pathname || '/restaurant-list';
  //       navigate(from, { replace: true });
  //     } else {
  //       setLoginError('Invalid credentials. Please check your email and password.');
  //     }

  //     setIsLoading(false);
  //   }, 1500);
  // };
  const handleSubmit = async (e) => {
  e?.preventDefault();
  setLoginError('');

  if (!validateForm()) {
    return;
  }

  setIsLoading(true);

  try {
    const response = await fetch(`${baseURL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password
      })
    });

    // Convert response to JS object
    const data = await response.json();

    // Check success code
    if (response.ok && data?.code === "1000") {
      // ✅ Save token in sessionStorage
      sessionStorage.setItem('authToken', data.token);
      sessionStorage.setItem('userName', data.username);
      sessionStorage.setItem('userEmail', formData.email);

      // Redirect after login
      const from = location?.state?.from?.pathname || '/restaurant-list';
      navigate(from, { replace: true });

    } else {
      setLoginError(data?.message || 'Login failed');
    }

  } catch (error) {
    console.error('Login error:', error);
    setLoginError('Unable to login. Please try again later.');
  } finally {
    setIsLoading(false);
  }
};


  const handleForgotPassword = () => {
    alert('Password recovery functionality will be available soon. Please contact your administrator.');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <LoginHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12 lg:py-16">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-xl shadow-xl p-6 md:p-8 lg:p-10">
            <div className="text-center mb-6 md:mb-8">
              <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }}>
                <Icon name="Shield" size={32} color="#FFFFFF" className="md:w-10 md:h-10 lg:w-12 lg:h-12" />
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Welcome Back
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Sign in to access FoodHub RBAC
              </p>
            </div>

            {/* 5. Removed roleOptions and countryOptions props */}
            <LoginForm
              formData={formData}
              errors={errors}
              loginError={loginError}
              isLoading={isLoading}
              showPassword={showPassword}
              onInputChange={handleInputChange}
              onTogglePassword={() => setShowPassword(!showPassword)}
              onSubmit={handleSubmit}
              onForgotPassword={handleForgotPassword}
            />

            <SecurityBadges />

            <div className="mt-6 pt-6 border-t border-border">
              <div className="bg-muted rounded-lg p-4">
                <p className="text-xs md:text-sm font-caption font-medium text-foreground mb-3">
                  Demo Credentials:
                </p>
                <div className="space-y-2 text-xs md:text-sm font-mono">
                  <div className="flex flex-col gap-1">
                    <span className="text-muted-foreground">Admin:</span>
                    <span className="text-foreground">nick.fury@shield.com / Admin@2025</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-muted-foreground">Manager (India):</span>
                    <span className="text-foreground">captain.marvel@shield.com / Manager@India2025</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-muted-foreground">Team Member (India):</span>
                    <span className="text-foreground">thanos@shield.com / Team@India2025</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs md:text-sm text-muted-foreground mt-6">
            Protected by enterprise-grade security
          </p>
        </div>
      </main>
      <footer className="py-4 md:py-6 text-center text-xs md:text-sm text-muted-foreground border-t border-border">
        <p>&copy; {new Date()?.getFullYear()} FoodHub RBAC. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Login;