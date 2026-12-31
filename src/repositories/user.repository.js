import { db } from "../prisma/db";

const userRepository = {
    updateMe: async (userId, updateData) => {
        return await db.orm.public.NguoiDung.whereUnique({
            nguoiDungId: userId,
        }).updateFirst({
            email: updateData.email,
            hoTen: updateData.name,
            tuoi: updateData.age,
        });
    },

    updateAvatar: async (userId, avatarUrl) => {
        return await db.orm.public.NguoiDung.whereUnique({
            nguoiDungId: userId,
        }).updateFirst({
            anhDaiDien: avatarUrl,
        });
    },
};

export default userRepository;
