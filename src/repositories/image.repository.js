import { db } from "../prisma/db";

const imageRepository = {
    getImages: async (limit, offset, name) => {
        return await db.orm.public.HinhAnh.with(
            (q) => name && q.where((h) => h.tenHinh.ilike(`%${name}%`)),
        )
            .include("nguoiDung", (n) => n.select("anhDaiDien", "hoTen"))
            .limit(limit)
            .offset(offset)
            .all();
    },
    getImageById: async (id) => {
        return await db.orm.public.HinhAnh.where({ hinhId: id })
            .include("nguoiDung", (p) =>
                p.select("hoTen", "email", "anhDaiDien", "tuoi"),
            )
            .first();
    },

    getSaveImage: async (id) => {
        return await db.orm.public.NguoiDung.whereUnique({ nguoiDungId: id })
            .include("luuAnhs", (p) =>
                p
                    .select("ngayLuu")
                    .include("hinh", (h) =>
                        h
                            .select("tenHinh", "moTa", "duongDan")
                            .include("nguoiDung", (n) =>
                                n.select("anhDaiDien", "hoTen"),
                            ),
                    ),
            )
            .first();
    },

    getCheckSaveImageasync: async (userId, imageId) => {
        return await db.orm.public.LuuAnh.where({
            nguoiDungId: userId,
            hinhId: imageId,
        }).first();
    },

    getCreateImageById: async (userId) => {
        return await db.orm.public.HinhAnh.where({ nguoiDungId: userId }).all();
    },

    deleteImage: async (userId, imageId) => {
        return await db.orm.public.HinhAnh.where({
            hinhId: imageId,
            nguoiDungId: userId,
        }).deleteFirst();
    },

    uploadImage: async (userId, url, { name, description = null }) => {
        return await db.orm.public.HinhAnh.create({
            tenHinh: name,
            duongDan: url,
            moTa: description,
            nguoiDungId: userId,
        });
    },
};
export default imageRepository;
