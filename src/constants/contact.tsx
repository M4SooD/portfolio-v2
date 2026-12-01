import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { ReactNode } from 'react';

export interface ContactInfoItem {
  icon: ReactNode;
  title: string;
  description: string;
}

export const info: ContactInfoItem[] = [
  {
    icon: <FaPhoneAlt />,
    title: 'Phone',
    description: '+98 916 823 8775',
  },
  {
    icon: <FaEnvelope />,
    title: 'Email',
    description: 'Masoud.Mousavi.dev@gmail.com',
  },
  {
    icon: <FaMapMarkerAlt />,
    title: 'Location',
    description: 'Tehran, Iran · Remote-ready',
  },
];
