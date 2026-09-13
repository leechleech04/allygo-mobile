export type VerificationPurpose =
  | "SIGN_UP"
  | "FIND_LOGIN_ID"
  | "RESET_PASSWORD"
  | "WITHDRAW_ACCOUNT";

export interface PhoneVerificationSent {
  verificationId: number;
  expiresAt: string;
  expiresIn: number;
  resendAvailableIn: number;
  maskedPhoneNumber: string;
}

export interface PhoneVerificationConfirmed {
  verificationId: number;
  phoneNumber: string;
  purpose: VerificationPurpose;
  verified: boolean;
  verifiedAt: string;
  verificationToken: string;
  tokenExpiresIn: number;
}

export interface AuthSessionPayload {
  userId: number;
  travelerProfileId: number;
  loginId: string;
  name: string;
  nickname: string;
  nationalityCode: string;
  defaultLanguageCode: string;
  accountStatus: string;
  roleType: string;
  currentUiMode?: string;
  onboardingCompleted: boolean;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: number;
  refreshTokenExpiresIn: number;
}

export type AuthTokenPayload = Pick<
  AuthSessionPayload,
  | "accessToken"
  | "refreshToken"
  | "accessTokenExpiresIn"
  | "refreshTokenExpiresIn"
>;

export interface SignUpDraft {
  loginId: string;
  password: string;
  passwordConfirm: string;
  name: string;
  nickname: string;
  nationalityCode: string;
  phoneNumber: string;
  safetyAgreed: boolean;
}

export interface StoredSession {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt?: number;
  refreshTokenExpiresAt?: number;
  user: Omit<
    AuthSessionPayload,
    "accessToken" | "refreshToken" | "accessTokenExpiresIn" | "refreshTokenExpiresIn"
  >;
}
