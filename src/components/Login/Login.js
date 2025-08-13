import { useState, useCallback } from "react";

const Login = ({ onNavigate }) => {

    // Estados para manejar los datos del formulario
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        clave: "",
        confirmarClave: "",
        genero: ""
    });
    // Estado para los intereses seleccionados (array)
    const [intereses, setIntereses] = useState([]);
    // Estado para la aceptación de términos
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    // Estado para almacenar errores de validación
    const [errors, setErrors] = useState({});
    // Estado para rastrear qué campos han sido tocados (interactuados)
    const [touched, setTouched] = useState({});
    

    // Función para validar todo el formulario
    const validateForm = (data, interests, terms) => {
        const newErrors = {};

        // Validación campo por campo
        if (!data.nombre.trim()) newErrors.nombre = "El nombre es obligatorio";

        if (!data.email.trim()) {
            newErrors.email = "El email es obligatorio";
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            newErrors.email = "Email inválido";
        }

        if (!data.clave) {
            newErrors.clave = "La contraseña es obligatoria";
        } else if (data.clave.length < 6) {
            newErrors.clave = "Mínimo 6 caracteres";
        }

        if (!data.confirmarClave) {
            newErrors.confirmarClave = "Debes confirmar la contraseña";
        } else if (data.clave !== data.confirmarClave) {
            newErrors.confirmarClave = "Las contraseñas no coinciden";
        }

        if (!data.genero) newErrors.genero = "Selecciona un género";
        if (!terms) newErrors.acceptedTerms = "Debes aceptar los términos y condiciones";

        return newErrors;
    };

    // Validación en tiempo real por campo individual
    const validateField = useCallback((field, value) => {
        const fieldErrors = {};

        switch (field) {
            case 'nombre':
                if (!value.trim()) fieldErrors.nombre = "El nombre es obligatorio";
                break;
            case 'email':
                if (!value.trim()) {
                    fieldErrors.email = "El email es obligatorio";
                } else if (!/\S+@\S+\.\S+/.test(value)) {
                    fieldErrors.email = "Email inválido";
                }
                break;
            case 'clave':
                if (!value) {
                    fieldErrors.clave = "La contraseña es obligatoria";
                } else if (value.length < 6) {
                    fieldErrors.clave = "Mínimo 6 caracteres";
                }
                break;
            case 'confirmarClave':
                if (!value) {
                    fieldErrors.confirmarClave = "Debes confirmar la contraseña";
                } else if (formData.clave !== value) {
                    fieldErrors.confirmarClave = "Las contraseñas no coinciden";
                }
                break;
            case 'genero':
                if (!value) fieldErrors.genero = "Selecciona un género";
                break;
                default:
         console.error(`Unhandled field: ${field}`);
    // You could also throw an error: throw new Error(`Unhandled field: ${field}`);
    break;
        }

        return fieldErrors;
    }, [formData.clave]); // Dependencia para comparación de contraseñas

    // Maneja cambios en campos de texto/select
    const handleInputChange = useCallback((field, value) => {
        // Actualiza el estado del formulario
        setFormData(prev => ({ ...prev, [field]: value }));

        // Validación en tiempo real solo si el campo fue tocado previamente
        if (touched[field]) {
            const fieldErrors = validateField(field, value);
            setErrors(prev => ({
                ...prev,
                [field]: fieldErrors[field] || undefined
            }));
        }
    }, [touched, validateField]);

    // Maneja el evento blur (cuando el campo pierde el foco)
    const handleBlur = useCallback((field) => {
        // Marca el campo como tocado
        setTouched(prev => ({ ...prev, [field]: true }));
        
        // Ejecuta validación para el campo
        const fieldErrors = validateField(field, formData[field]);
        setErrors(prev => ({
            ...prev,
            [field]: fieldErrors[field] || undefined
        }));
    }, [formData, validateField]);

    // Maneja cambios en los checkboxes de intereses
    const handleInterestChange = useCallback((interes) => {
        setIntereses(prev =>
            prev.includes(interes)
                ? prev.filter(i => i !== interes) // Remueve si ya está seleccionado
                : [...prev, interes] // Agrega si no está seleccionado
        );
    }, []);

    // Maneja cambios en el checkbox de términos
    const handleTermsChange = useCallback((checked) => {
        setAcceptedTerms(checked);
        // Validación en tiempo real si ya fue tocado
        if (touched.acceptedTerms) {
            setErrors(prev => ({
                ...prev,
                acceptedTerms: checked ? undefined : "Debes aceptar los términos y condiciones"
            }));
        }
    }, [touched.acceptedTerms]);

    // Maneja el envío del formulario
    const handleSubmit = (e) => {
        e.preventDefault();

        // Marcar todos los campos como tocados para mostrar errores
        const allFields = ['nombre', 'email', 'clave', 'confirmarClave', 'genero', 'acceptedTerms'];
        const newTouched = {};
        allFields.forEach(field => { newTouched[field] = true; });
        setTouched(newTouched);

        // Validación completa del formulario
        const newErrors = validateForm(formData, intereses, acceptedTerms);
        setErrors(newErrors);

        // Si no hay errores, proceder con envío
        if (Object.keys(newErrors).length === 0) {
            console.log("Formulario enviado correctamente", {
                ...formData,
                intereses,
                acceptedTerms
            });
            // Aquí iría la lógica de envío al servidor
        }
    };

    // Lista de intereses disponibles
    const interesesDisponibles = ['Deportes', 'Música', 'Tecnología', 'Arte', 'Viajes', 'Lectura'];

    return (
        <> 
        
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 py-12 px-4 relative overflow-hidden">
            {/* Elementos decorativos de fondo */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-purple-300/20 to-pink-300/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-indigo-300/20 to-blue-300/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-violet-300/10 to-purple-300/10 rounded-full blur-2xl"></div>

            {/* Contenedor principal del formulario */}
            <div className="max-w-lg mx-auto relative z-10">
                {/* Cabecera */}
                <div className="text-center mb-10">
                    <div className="inline-block p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-lg mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
                        Registro de Usuario
                    </h1>
                    <p className="text-gray-600 text-lg">Crea tu cuenta para acceder a todas las funcionalidades</p>
                </div>

                {/* Formulario */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 overflow-hidden p-8 relative"
                    noValidate
                >
                    {/* Campo: Nombre completo */}
                    <div className="mb-6 group">
                        <label htmlFor="nombre" className="block text-sm font-semibold text-gray-700 mb-3 transition-colors group-focus-within:text-purple-600">
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Nombre completo *
                            </span>
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                value={formData.nombre}
                                onChange={(e) => handleInputChange('nombre', e.target.value)}
                                onBlur={() => handleBlur('nombre')}
                                className={`w-full px-4 py-4 rounded-2xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 ${errors.nombre
                                        ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                                        : 'border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 hover:border-gray-300'
                                    } focus:outline-none focus:bg-white/80 text-gray-700 placeholder-gray-400`}
                                placeholder="Ingresa tu nombre completo"
                                aria-required="true"
                                aria-describedby={errors.nombre ? "nombre-error" : undefined}
                            />
                        </div>
                        {/* Mensaje de error para nombre */}
                        {errors.nombre && (
                            <p id="nombre-error" className="mt-2 text-sm text-red-500 flex items-center gap-1 animate-pulse" role="alert">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.nombre}
                            </p>
                        )}
                    </div>

                    {/* Campo: Email */}
                    <div className="mb-6 group">
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3 transition-colors group-focus-within:text-purple-600">
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg>
                                Correo electrónico *
                            </span>
                        </label>
                        <div className="relative">
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                onBlur={() => handleBlur('email')}
                                className={`w-full px-4 py-4 rounded-2xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 ${errors.email
                                        ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                                        : 'border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 hover:border-gray-300'
                                    } focus:outline-none focus:bg-white/80 text-gray-700 placeholder-gray-400`}
                                placeholder="tu@email.com"
                                aria-required="true"
                                aria-describedby={errors.email ? "email-error" : undefined}
                            />
                        </div>
                        {/* Mensaje de error para email */}
                        {errors.email && (
                            <p id="email-error" className="mt-2 text-sm text-red-500 flex items-center gap-1 animate-pulse" role="alert">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Campos: Contraseña y Confirmación */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        {/* Contraseña */}
                        <div className="group">
                            <label htmlFor="clave" className="block text-sm font-semibold text-gray-700 mb-3 transition-colors group-focus-within:text-purple-600">
                                <span className="flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    Contraseña *
                                </span>
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    id="clave"
                                    name="clave"
                                    value={formData.clave}
                                    onChange={(e) => handleInputChange('clave', e.target.value)}
                                    onBlur={() => handleBlur('clave')}
                                    className={`w-full px-4 py-4 rounded-2xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 ${errors.clave
                                            ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                                            : 'border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 hover:border-gray-300'
                                        } focus:outline-none focus:bg-white/80 text-gray-700 placeholder-gray-400`}
                                    placeholder="••••••••"
                                    aria-required="true"
                                    aria-describedby={errors.clave ? "clave-error" : undefined}
                                />
                            </div>
                            {/* Mensaje de error para contraseña */}
                            {errors.clave && (
                                <p id="clave-error" className="mt-2 text-sm text-red-500 flex items-center gap-1 animate-pulse" role="alert">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                    {errors.clave}
                                </p>
                            )}
                        </div>

                        {/* Confirmación de contraseña */}
                        <div className="group">
                            <label htmlFor="confirmarClave" className="block text-sm font-semibold text-gray-700 mb-3 transition-colors group-focus-within:text-purple-600">
                                <span className="flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Confirmar Contraseña *
                                </span>
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    id="confirmarClave"
                                    name="confirmarClave"
                                    value={formData.confirmarClave}
                                    onChange={(e) => handleInputChange('confirmarClave', e.target.value)}
                                    onBlur={() => handleBlur('confirmarClave')}
                                    className={`w-full px-4 py-4 rounded-2xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 ${errors.confirmarClave
                                            ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                                            : 'border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 hover:border-gray-300'
                                        } focus:outline-none focus:bg-white/80 text-gray-700 placeholder-gray-400`}
                                    placeholder="••••••••"
                                    aria-required="true"
                                    aria-describedby={errors.confirmarClave ? "confirmar-clave-error" : undefined}
                                />
                            </div>
                            {/* Mensaje de error para confirmación */}
                            {errors.confirmarClave && (
                                <p id="confirmar-clave-error" className="mt-2 text-sm text-red-500 flex items-center gap-1 animate-pulse" role="alert">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                    {errors.confirmarClave}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Campo: Género (select) */}
                    <div className="mb-6 group">
                        <label htmlFor="genero" className="block text-sm font-semibold text-gray-700 mb-3 transition-colors group-focus-within:text-purple-600">
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                                Género *
                            </span>
                        </label>
                        <div className="relative">
                            <select
                                id="genero"
                                name="genero"
                                value={formData.genero}
                                onChange={(e) => handleInputChange('genero', e.target.value)}
                                onBlur={() => handleBlur('genero')}
                                className={`w-full px-4 py-4 rounded-2xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 ${errors.genero
                                        ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                                        : 'border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 hover:border-gray-300'
                                    } focus:outline-none focus:bg-white/80 text-gray-700 appearance-none cursor-pointer`}
                                aria-required="true"
                                aria-describedby={errors.genero ? "genero-error" : undefined}
                            >
                                <option value="">Selecciona tu género</option>
                                <option value="Masculino">Masculino</option>
                                <option value="Femenino">Femenino</option>
                                <option value="No binario">No binario</option>
                                <option value="Prefiero no decir">Prefiero no decir</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                        {/* Mensaje de error para género */}
                        {errors.genero && (
                            <p id="genero-error" className="mt-2 text-sm text-red-500 flex items-center gap-1 animate-pulse" role="alert">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.genero}
                            </p>
                        )}
                    </div>

                    {/* Sección: Intereses (checkboxes) */}
                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-gray-700 mb-4">
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                Intereses (opcional)
                            </span>
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            {interesesDisponibles.map(interes => (
                                <div key={interes} className="group">
                                    <label
                                        htmlFor={`interes-${interes}`}
                                        className={`flex items-center p-3 rounded-xl border-2 transition-all duration-300 cursor-pointer ${intereses.includes(interes)
                                                ? 'border-purple-400 bg-purple-50/50 text-purple-700'
                                                : 'border-gray-200 bg-white/30 hover:border-purple-200 hover:bg-purple-50/30'
                                            }`}
                                    >
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                id={`interes-${interes}`}
                                                checked={intereses.includes(interes)}
                                                onChange={() => handleInterestChange(interes)}
                                                className="sr-only"
                                            />
                                            {/* Estilo personalizado del checkbox */}
                                            <div className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${intereses.includes(interes)
                                                    ? 'border-purple-500 bg-purple-500'
                                                    : 'border-gray-300 bg-white'
                                                }`}>
                                                {intereses.includes(interes) && (
                                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </div>
                                        </div>
                                        <span className="ml-3 text-sm font-medium">{interes}</span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Checkbox: Términos y condiciones */}
                    <div className="mb-6">
                        <label
                            htmlFor="terminos"
                            className={`flex items-start p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${acceptedTerms
                                    ? 'border-purple-400 bg-purple-50/50'
                                    : 'border-gray-200 bg-white/30 hover:border-purple-200 hover:bg-purple-50/30'
                                }`}
                        >
                            <div className="flex items-center h-5 mt-0.5">
                                <input
                                    type="checkbox"
                                    id="terminos"
                                    checked={acceptedTerms}
                                    onChange={(e) => {
                                        handleTermsChange(e.target.checked);
                                        // Marcar como tocado si es la primera interacción
                                        if (!touched.acceptedTerms) {
                                            setTouched(prev => ({ ...prev, acceptedTerms: true }));
                                        }
                                    }}
                                    className="sr-only"
                                    aria-required="true"
                                    aria-describedby={errors.acceptedTerms ? "terminos-error" : undefined}
                                />
                                {/* Estilo personalizado del checkbox */}
                                <div className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${acceptedTerms
                                        ? 'border-purple-500 bg-purple-500'
                                        : 'border-gray-300 bg-white'
                                    }`}>
                                    {acceptedTerms && (
                                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                            </div>
                            <div className="ml-4 text-sm">
                                <span className="font-semibold text-gray-700 flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                    Acepto los términos y condiciones *
                                </span>
                                <p className="text-gray-600 mt-1 leading-relaxed">
                                    Al crear una cuenta, aceptas nuestras políticas de privacidad y términos de uso.
                                </p>
                            </div>
                        </label>
                        {/* Mensaje de error para términos */}
                        {errors.acceptedTerms && (
                            <p id="terminos-error" className="mt-3 text-sm text-red-500 flex items-center gap-1 animate-pulse" role="alert">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.acceptedTerms}
                            </p>
                        )}
                    </div>

                    {/* Botón de envío */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-300 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] group relative overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                            Registrar cuenta
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>

                    {/* Enlace a inicio de sesión */}
                 <div className="mt-8 text-center">
                    <p className="text-sm text-gray-600">
                        ¿Ya tienes una cuenta?
                        <button 
                            onClick={() => onNavigate && onNavigate('LoginForm')}
                            className="font-semibold text-purple-600 hover:text-purple-500 ml-1 transition-colors duration-200 hover:underline bg-transparent border-none cursor-pointer"
                        >
                            Inicia sesión
                        </button>
                    </p>
                </div>
                </form>

                {/* Pie de página */}
                <div className="mt-10 text-center">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1"></div>
                        <span className="text-xs text-gray-500 font-medium">Seguro y Confiable</span>
                        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1"></div>
                    </div>
                    <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2z" clipRule="evenodd" />
                        </svg>
                        © 2025 MiApp. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </div>
       
        </>
     
        
    );
    
};

export default Login;
