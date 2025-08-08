import {z} from 'zod';
import {FamilyProfile} from '../enums/family-profile';

export const createUserSchema = z.object({
  name: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres'),
  email: z.email('E-mail inválido'),
  password: z.string().min(8, 'A senha deve ter pelo menos 8 caracteres'),
  bornDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data de nascimento inválida, deve ser no formato YYYY-MM-DD'),
  familyProfile: z.enum(FamilyProfile)
}).required();


export type SignUpDTO = z.infer<typeof createUserSchema>;