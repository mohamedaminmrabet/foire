
import { useState } from "react";

export const useClientForm = (initialData = null) => {
  const initialFormState = {
    client: "",
    marque: "",
    pays: "",
    contact: "",
    specialite: "",
    targetPrix: "",
    volume: "",
    collection: "",
    accessoires: "Nous",
    moq: "",
    sampling: "",
    production: "",
    quantite: "",
    demande: ""
  };

  const [form, setForm] = useState(initialData || initialFormState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null); // Clear error on change
  };

  const resetForm = () => {
    setForm(initialFormState);
    setError(null);
  };

  const setFormData = (data) => {
    setForm(data);
  };

  return {
    form,
    setForm: setFormData,
    handleChange,
    resetForm,
    loading,
    setLoading,
    error,
    setError,
    isValid: () => {
      // Validation simple
      return form.client.trim() !== "" && 
             form.marque.trim() !== "" && 
             form.contact.trim() !== "";
    }
  };
};