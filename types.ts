
export enum ArtisanType {
  Handloom = 'Handloom',
  Handicraft = 'Handicraft'
}

export interface Artisan {
  id: string;
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  address: string;
  state: string;
  district: string;
  aadhaarId: string;
  skillCraftType: string;
  photo?: string; // base64 encoded image
  trainingCertification?: string;
  registrationType: ArtisanType;
}
