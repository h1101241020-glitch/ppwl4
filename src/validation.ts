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
  // --- KODE PRAKTIKUM 4: MIDDLEWARE ---

  // 1. Global Middleware (onRequest)
  // Ini akan mencetak pesan di terminal setiap kali ada request masuk
  .onRequest(({ request }) => {
    console.log(`[${new Date().toLocaleString()}] Ada request masuk ke: ${request.url}`);
  })

  // 2. Local Middleware (beforeHandle)
  // Hanya berlaku untuk rute tertentu
  .get("/admin", () => {
    return { message: "Selamat datang di Dashboard Admin" };
  }, {
    beforeHandle: ({ query, set }) => {
      // Simulasi cek kunci (token)
      if (query.token !== "rahasia123") {
        set.status = 401; // Unauthorized
        return { message: "Maaf, akses ditolak! Token salah." };
      }
    }
  })

  // --- KODE PRAKTIKUM 4 SELESAI ---
  .listen(3000);

console.log(`Elysia is running at ${app.server?.hostname}:${app.server?.port}`);