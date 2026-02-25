export type Role = 'USER' | 'ADMIN1' | 'SUPERADMIN' | 'CUSTOMER_SUPPORT';

export interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
    orgId?: number;
}
