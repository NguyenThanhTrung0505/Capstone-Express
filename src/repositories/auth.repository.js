import { db } from "../prisma/db";

const authRepository = {
    findUserById: async (id) => {
        return await db.orm.public.NguoiDung.whereUnique({ id }).first();
    },
    UserExists: async (email) => {
        return await db.orm.public.NguoiDung.whereUnique({ email }).first();
    },
    register: async (userData) => {
        return await db.orm.public.NguoiDung.create({
            email: userData.email,
            matKhau: userData.password,
            hoTen: userData.name,
            tuoi: userData.age || null,
        });
    },
};

export default authRepository;
