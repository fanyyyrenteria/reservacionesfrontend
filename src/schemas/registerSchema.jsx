import { z } from "zod";

export const registerSchema = z.object({
    nombre: z
    .string('Nombre requerido')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre no puede tener más de 50 carácteres'),

    telefono: z
    .string('Teléfono requerido')
    .min(10, 'El teléfono debe tener al menos 10 dígitos')
    .max(15, 'El teléfono no puede tener más de 15 dígitos'),

    email: z.string().email({
        message: "Formato de email inválido"
    }),
    
    password: z
    .string('Contraseña requerida')
    .min(6, 'El password debe tener al menos 6 caracteres')
    .max(20, 'Password demaciado largo'),

    confirm: z
    .string('Confirma la contraseña')
    .min(6, 'La confirmación debe tener al menos 6 caracteres')
    .max(20, 'La confirmacion demaciado largo')
})
.refine( (data)=> data.password === data.confirm, {
    message: 'Las contraseñas no coinciden',
    path: ["confirm"]
});