export type Role = 'Admin' | 'Employee';
export type CarStatus = 'Available' | 'In Use' | 'Maintenance';
export type BookingStatus = 'Pending' | 'Approved' | 'Completed' | 'Cancelled';

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
  created_at: string;
}

export interface Car {
  id: string;
  model: string;
  plate_number: string;
  image_url: string | null;
  status: CarStatus;
  created_at: string;
}

export interface Booking {
  id: string;
  car_id: string;
  user_id: string;
  start_time: string;
  end_time: string;
  purpose: string;
  status: BookingStatus;
  created_at: string;
  cars?: Car;
  profiles?: Profile;
}

export interface AIInspection {
  id: string;
  booking_id: string;
  image_url: string;
  analysis_result: any;
  type: 'Pickup' | 'Return';
  created_at: string;
}
