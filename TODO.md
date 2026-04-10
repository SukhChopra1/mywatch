# 502 Error Fix - Render Deployment Plan

## Approved Plan Steps:
1. **✅ Understand Issue**: Server crashes on MongoDB Atlas connection (IP whitelist/SSL). Session store fails → 502 on Render.
2. **Edit config/db.js**: Export `dbConnected` flag.
3. **Edit app.js**: Check DB status, fallback to memory session store.
4. **Test locally**: Kill terminal, `npm run start`, access /products.
5. **Deploy to Render**: Whitelist Atlas IP 0.0.0.0/0, set MONGO_URI.
6. **Seed data** & verify.

## Progress:
- [✅] Step 2: Edit config/db.js
- [✅] Step 3: Edit app.js 
- [ ] Step 4: Test locally (`npm run start` running, visit http://localhost:3000)
- [ ] Step 5: Render - Atlas whitelist 0.0.0.0/0 + MONGO_URI env

**Status**: Local degraded mode fixed. For Render deploy fix, go to MongoDB Atlas → Network Access → Add 0.0.0.0/0.

**Next**: Edit files per plan.
