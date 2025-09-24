export interface Teacher {
  id: string;
  name: string;
  subject: string;
  domain: string;
  email: string;
  password: string;
  websiteUrl: string;
  platformUrl: string;
  parentUrl: string;
  registrationDate: string;
  subscriptionExpiry: string;
  status: 'active' | 'inactive' | 'expired';
  customLogo?: string;
  useCustomTypography: boolean;
  typographyImage?: string;
}
