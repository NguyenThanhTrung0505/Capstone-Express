import { db } from "../prisma/db";

const commentRepository = {
    getByIdImage: async (id) => {
        return await db.orm.public.HinhAnh.where({ hinhId: id })
            .include("binhLuans", (p) =>
                p
                    .select("noiDung", "ngayBinhLuan")
                    .include("nguoiDung", (n) =>
                        n.select("hoTen", "anhDaiDien"),
                    ),
            )
            .all();
    },

    createComment: async (userId, imageId, comment) => {
        const now = new Date();
        return await db.orm.public.BinhLuan.create({
            nguoiDungId: userId,
            hinhId: imageId,
            ngayBinhLuan: now,
            noiDung: comment,
        });
    },
};

export default commentRepository;
