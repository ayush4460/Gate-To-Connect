import { useState } from 'react';
import { FormType } from '@/types';

export function useModal() {
  const [activeForm, setActiveForm] = useState<FormType>(null);

  const openForm = (formType: FormType) => {
    setActiveForm(formType);
  };

  const closeForm = () => {
    setActiveForm(null);
  };

  const isOpen = activeForm !== null;

  return {
    activeForm,
    isOpen,
    openForm,
    closeForm,
  };
}