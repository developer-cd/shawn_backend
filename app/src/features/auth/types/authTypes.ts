export interface LoginRequest {
    email: string;
    password: string;
    rememberMe?: boolean;
  }
  
  export interface SignupRequest {
    email: string;
    password: string;
    name?: string;
    // Legacy fields for backward compatibility
    user?: {
      name: string;
      email: string;
      password: string;
    };
    organization?: {
      name: string;
      logo?: string;
    };
    payment_intent_id?: string;
    subscription_data?: {
      planId?: string;
      planName?: string;
      isAnnual?: boolean;
      customer_id?: string;
      subscription_id?: string;
      subscription_status?: string;
    };
  }
  
  export interface User {
    id: number;
    email: string;
    name: string;
    role: string;
    organization_id: number;
    first_name?: string;
    last_name?: string;
    phone_no?: string;
    country?: string;
    created_at?: string;
    updated_at?: string;
  }

  export interface AuthResponse {
    user: User;
    token: string;
    accessToken?: string;
    refreshToken?: string;
    message?: string;
  }
  
  export interface ErrorResponse {
    status: number | string;
    message: string;
    data: any;
  }

  export interface RefreshTokenRequest {
    refreshToken: string;
  }

  export interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
  }

  export interface OTPRequest {
    email: string;
  }

  export interface OTPVerifyRequest {
    email: string;
    code: string;
  }

  export interface OTPResponse {
    message: string;
    success?: boolean;
  }