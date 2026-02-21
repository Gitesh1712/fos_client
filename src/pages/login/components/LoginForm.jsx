import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
// Removed Select import as it is no longer used

const LoginForm = ({
  formData,
  errors,
  loginError,
  isLoading,
  showPassword,
  // Removed roleOptions and countryOptions props
  onInputChange,
  onTogglePassword,
  onSubmit,
  onForgotPassword
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4 md:space-y-5">
      {loginError && (
        <div className="bg-error/10 border border-error/20 rounded-lg p-3 md:p-4 flex items-start gap-3">
          <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
          <p className="text-sm md:text-base text-error flex-1">
            {loginError}
          </p>
        </div>
      )}
      
      <Input
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        value={formData?.email}
        onChange={(e) => onInputChange('email', e?.target?.value)}
        error={errors?.email}
        required
        disabled={isLoading}
      />
      
      <div className="relative">
        <Input
          type={showPassword ? 'text' : 'password'}
          label="Password"
          placeholder="Enter your password"
          value={formData?.password}
          onChange={(e) => onInputChange('password', e?.target?.value)}
          error={errors?.password}
          required
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-3 top-[38px] text-muted-foreground hover:text-foreground transition-colors"
          disabled={isLoading}
        >
          <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
        </button>
      </div>

      {/* Removed Role and Country Select components here */}

      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        disabled={isLoading}
        iconName="LogIn"
        iconPosition="right"
      >
        {isLoading ? 'Signing In...' : 'Sign In'}
      </Button>

      <div className="text-center">
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-sm md:text-base text-primary hover:text-primary/80 font-medium transition-colors"
          disabled={isLoading}
        >
          Forgot Password?
        </button>
      </div>
    </form>
  );
};

export default LoginForm;