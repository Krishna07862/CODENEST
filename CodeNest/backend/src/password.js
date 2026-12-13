// Password hashing with scrypt, which is built into Node
const crypto = require("crypto");
const { promisify } = require("util");

const scrypt = promisify(crypto.scrypt);
const OPTIONS = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

async function hashPassword(password) {
    const salt = crypto.randomBytes(16);
    const key = await scrypt(password, salt, 64, OPTIONS);
    return `${salt.toString("hex")}:${key.toString("hex")}`;
}

async function checkPassword(password, stored) {
    const [salt, key] = stored.split(":");
    const actual = await scrypt(password, Buffer.from(salt, "hex"), 64, OPTIONS);
    return crypto.timingSafeEqual(actual, Buffer.from(key, "hex"));
}

module.exports = { hashPassword, checkPassword };
