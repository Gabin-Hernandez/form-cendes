'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { calculateCalificaCadena, getAvailablePrograms, getAvailableFormats } from '@/lib/business-logic';

const FormContext = createContext(null);

export function FormProvider({ children }) {
    const [formData, setFormData] = useState({
        // Variables principales
        ubicacion: '',
        alumnos: '',
        niveles: [],
        calificaCadena: false,
        programa: '',
        formato: '',
        fecha: '',

        // Datos de registro
        nombre: '',
        cargo: '',
        escuela: '',
        telefono: '',
        email: '',
        medioContacto: '',
        preferenciaContacto: '',
        horarioContacto: '',
        comentarios: '',
        aceptoPrivacidad: false
    });

    const [currentStep, setCurrentStep] = useState(0);
    const [showCadenaModal, setShowCadenaModal] = useState(false);

    // Actualizar un campo del formulario
    const updateField = useCallback((field, value) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value };

            // Calcular automáticamente calificaCadena cuando cambian ubicacion o alumnos
            if (field === 'ubicacion' || field === 'alumnos') {
                updated.calificaCadena = calculateCalificaCadena(
                    field === 'ubicacion' ? value : prev.ubicacion,
                    field === 'alumnos' ? value : prev.alumnos
                );
            }

            return updated;
        });
    }, []);

    // Actualizar múltiples campos
    const updateFields = useCallback((fields) => {
        setFormData(prev => ({ ...prev, ...fields }));
    }, []);

    // Navegación
    const nextStep = useCallback(() => {
        setCurrentStep(prev => prev + 1);
    }, []);

    const prevStep = useCallback(() => {
        setCurrentStep(prev => Math.max(0, prev - 1));
    }, []);

    const goToStep = useCallback((step) => {
        setCurrentStep(step);
    }, []);

    // Obtener programas disponibles
    const availablePrograms = getAvailablePrograms(formData.niveles);

    // Obtener formatos disponibles
    const availableFormats = getAvailableFormats(formData.ubicacion, formData.calificaCadena);

    // Reset form
    const resetForm = useCallback(() => {
        setFormData({
            ubicacion: '',
            alumnos: '',
            niveles: [],
            calificaCadena: false,
            programa: '',
            formato: '',
            fecha: '',
            nombre: '',
            cargo: '',
            escuela: '',
            telefono: '',
            email: '',
            medioContacto: '',
            preferenciaContacto: '',
            horarioContacto: '',
            comentarios: '',
            aceptoPrivacidad: false
        });
        setCurrentStep(0);
    }, []);

    const value = {
        formData,
        updateField,
        updateFields,
        currentStep,
        nextStep,
        prevStep,
        goToStep,
        availablePrograms,
        availableFormats,
        showCadenaModal,
        setShowCadenaModal,
        resetForm
    };

    return (
        <FormContext.Provider value={value}>
            {children}
        </FormContext.Provider>
    );
}

export function useFormContext() {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error('useFormContext must be used within FormProvider');
    }
    return context;
}
