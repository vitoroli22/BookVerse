// Sessões no banco: cookie HTTP-only + token aleatório armazenado apenas como hash.
const crypto = require('crypto');
const pool = require('../db');
const { production } = require('../config');
const COOKIE = 'bookverse_session';
const DAY = 24 * 60 * 60 * 1000;
const DAYS = 7;
const tokenHash = value => crypto.createHash('sha256').update(value).digest('hex');
function cookieValue(req, name) {
    const entry = (req.headers.cookie || '').split(';').map(x => x.trim())
        .find(x => x.startsWith(name + '='));
    return entry ? entry.slice(name.length + 1) : null;
}
function cookieOptions(maxAge) {
    return { httpOnly: true, sameSite: 'lax', secure: production,
        path: '/', maxAge };
}
async function createSession(res, id) {
    const token = crypto.randomBytes(32).toString('hex');
    await pool.query(`INSERT INTO sessoes (id_usuario, token_hash, expira_em)
        VALUES ($1, $2, NOW() + INTERVAL '7 days')`, [id, tokenHash(token)]);
    res.cookie(COOKIE, token, cookieOptions(DAY * DAYS));
}
async function readSession(req, res, next) {
    try {
        const token = cookieValue(req, COOKIE);
        if (!token || !/^[a-f0-9]{64}$/.test(token)) return next();
        const { rows } = await pool.query(`SELECT u.id_usuario, u.nome, u.email,
            u.foto_perfil FROM sessoes s JOIN usuarios u ON u.id_usuario=s.id_usuario
            WHERE s.token_hash=$1 AND s.expira_em>NOW()`, [tokenHash(token)]);
        if (rows.length) req.usuario = rows[0];
        next();
    } catch (err) { next(err); }
}
function requireAuth(req, res, next) {
    if (!req.usuario) return res.status(401).json({ erro: 'Faça login para continuar.' });
    next();
}
async function destroySession(req, res) {
    const token = cookieValue(req, COOKIE);
    if (token) await pool.query('DELETE FROM sessoes WHERE token_hash=$1', [tokenHash(token)]);
    res.clearCookie(COOKIE, { httpOnly: true, sameSite: 'lax', secure: production, path: '/' });
}
module.exports = { readSession, requireAuth, createSession, destroySession };
