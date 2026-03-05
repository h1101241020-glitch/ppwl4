import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(openapi())
  .post("/request", ({ body }) => {
    return {
      message: "Success",
      data: body
    };
  }, {
    body: t.Object({
      name: t.String({ minLength: 3 }),
      email: t.String({ format: "email" }),
      age: t.Number({ minimum: 18 })
    })
  })
  // --- KODE PRAKTIKUM 2 DIMULAI DI SINI ---

  // 1. Endpoint dengan validasi PARAMS (Path)
  .get("/user/:id", ({ params }) => {
    return {
      message: "User ditemukan",
      userId: params.id
    };
  }, {
    params: t.Object({
      // t.Numeric otomatis mengubah string di URL menjadi angka
      id: t.Numeric() 
    })
  })

  // 2. Endpoint dengan validasi QUERY
  .get("/search", ({ query }) => {
    return {
      message: "Hasil pencarian",
      keyword: query.keyword,
      page: query.page
    };
  }, {
    query: t.Object({
      keyword: t.String({ minLength: 3 }), // Keyword minimal 3 huruf
      page: t.Optional(t.Numeric())        // Page opsional (boleh tidak diisi), tapi kalau diisi wajib angka
    })
  })


// --- KODE PRAKTIKUM 3: VALIDASI RESPONSE ---
  
  .get("/stats", () => {
    // Ini adalah data yang akan dikirim server ke user
    return {
      total: 100,
      active: 50
    };
  }, {
    // Ini adalah penjaga gerbang (validasi) untuk output-nya
    response: t.Object({
      total: t.Number(),
      active: t.Number()
    })
  })

  // --- KODE PRAKTIKUM 3 SELESAI ---
 // --- KODE PRAKTIKUM 5: beforeHandle ---

  .get("/admin", () => {
    // Jika token benar, data ini yang akan dikembalikan (masuk ke handler)
    return {
      stats: 99
    };
  }, {
    // Middleware berjalan sebelum handler utama
    beforeHandle({ headers, set }) {
      // Mengecek apakah header Authorization isinya "Bearer 123"
      if (headers.authorization !== "Bearer 123") {
        set.status = 401; // Status Unauthorized
        return {
          success: false,
          message: "Unauthorized"
        };
      }
    }
  })

  // --- KODE PRAKTIKUM 5 SELESAI ---
  // --- KODE PRAKTIKUM 6: afterHandle ---

  .get("/product", () => {
    // Return awal murni hanya mengambil/menyediakan data saja
    return { id: 1, name: "Laptop" };
  }, {
    // afterHandle akan mencegat data di atas sebelum dikirim ke user
    afterHandle({ response }) {
      // Kita bungkus/format ulang datanya sesuai permintaan modul
      return {
        success: true,
        Message: "data tersedia",
        data: response
      };
    }
  })

  // --- KODE PRAKTIKUM 6 SELESAI ---
  // --- KODE PRAKTIKUM 7: onError (Custom Validation Error) ---

  // 1. Taruh onError DI ATAS agar bisa memantau error dari route di bawahnya
  .onError(({ code, set }) => {
    // Jika tipe error-nya adalah gagal validasi
    if (code === "VALIDATION") {
      set.status = 400; // Ubah status HTTP jadi 400
      
      return {
        success: false,
        error: "Validation Error"
      };
    }
  })

  // 2. Route endpoint POST /login ditaruh DI BAWAH onError
  .post("/login", ({ body }) => {
    return {
      message: "Login berhasil",
      email: body.email
    };
  }, {
    body: t.Object({
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 8 }) 
    })
  })

  // --- KODE PRAKTIKUM 7 SELESAI ---
  .listen(3000);

console.log(`Elysia is running at ${app.server?.hostname}:${app.server?.port}`);