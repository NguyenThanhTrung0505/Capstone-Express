import { db } from "../prisma/db";

const userRepository = {
    updateMe: async (userId, updateData) => {
        return await db.orm.public.NguoiDung.whereUnique({
            id: userId,
        }).updateFirst({
            email: updateData.email,
            hoTen: updateData.name,
            tuoi: updateData.age,
        });
    },
};

export default userRepository;
