import { z } from 'zod';

export const CreateClienteSchema = z.object({
  nombre: z.string().min(1, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  telefono: z.string().regex(/^\d{4}-\d{4}$/, 'Formato: 0000-0000').optional(),
  estado: z.enum(['Activo', 'Inactivo']).optional().default('Activo'),
});

export type CreateClienteDto = z.infer<typeof CreateClienteSchema>;

export const UpdateClienteSchema = z.object({
  nombre: z.string().min(1).optional(),
  email: z.string().email().optional(),
  telefono: z.string().regex(/^\d{4}-\d{4}$/, 'Formato: 0000-0000').optional(),
  estado: z.enum(['Activo', 'Inactivo']).optional(),
});

export type UpdateClienteDto = z.infer<typeof UpdateClienteSchema>;