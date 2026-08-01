const PastebinAPI = require('pastebin-js');
const pastebin = new PastebinAPI('EMWTMkQAVfJa9kM-MRUrxd5Oku1U7pgL');
const { makeid } = require('./id');
const express = require('express');
const fs = require('fs');
let router = express.Router();
const pino = require('pino');
const {
    default: MESH_Tech,
    useMultiFileAuthState,
    delay,
    makeCacheableSignalKeyStore,
    Browsers
} = require('@whiskeysockets/baileys');

function removeFile(FilePath) {
    if (!fs.existsSync(FilePath)) return false;
    fs.rmSync(FilePath, { recursive: true, force: true });
}

router.get('/', async (req, res) => {
    const id = makeid();
    let num = req.query.number;

    async function MESH_MD_PAIR_CODE() {
        const { state, saveCreds } = await useMultiFileAuthState('./temp/' + id);
        try {
            let Pair_Code_By_MESH = MESH_Tech({
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'fatal' }).child({ level: 'fatal' })),
                },
                printQRInTerminal: false,
                logger: pino({ level: 'fatal' }).child({ level: 'fatal' }),
                browser: Browsers.macOS('Chrome')
            });

            if (!Pair_Code_By_MESH.authState.creds.registered) {
                await delay(1500);
                num = num.replace(/[^0-9]/g, '');
                const code = await Pair_Code_By_MESH.requestPairingCode(num);
                if (!res.headersSent) {
                    await res.send({ code });
                }
            }

            Pair_Code_By_MESH.ev.on('creds.update', saveCreds);
            Pair_Code_By_MESH.ev.on('connection.update', async (s) => {
                const { connection, lastDisconnect } = s;
                if (connection === 'open') {
                    await delay(5000);
                    let data = fs.readFileSync(__dirname + `/temp/${id}/creds.json`);
                    await delay(800);
                    let b64data = Buffer.from(data).toString('base64');
                    let session = await Pair_Code_By_MESH.sendMessage(Pair_Code_By_MESH.user.id, { text: 'MESH-MD~' + b64data });

                    let MESH_MD_TEXT = `
╔════════════════════◇
║『 SESSION CONNECTED』
║ ✨ MESH-MD 🔷
║ ✨ MESH OFFICIAL 🔷
╚════════════════════╝

---

╔════════════════════◇
║『 YOU'VE CHOSEN MESH-MD 』
║ -Set the session ID in your bot's env vars:
║ - SESSION_ID:
╚════════════════════╝
╔════════════════════◇
║ 『••• _V𝗶𝘀𝗶𝘁 𝗙𝗼𝗿_H𝗲𝗹𝗽 •••』
║❍ 𝐎𝐰𝐧𝐞𝐫: 254746844168
║❍ 𝐆𝐢𝐭𝐡𝐮𝐛: mesh057
║❍ 𝐖𝐚𝐆𝗿𝐨𝐮𝐩: https://chat.whatsapp.com/DM1JxxnOJFp0vsTHpej89M?s=cl&p=a&ilr=4
║❍ 𝐖𝐚𝐂𝐡𝐚𝐧𝐧𝐞𝐥: https://whatsapp.com/channel/0029VbDeTrNEKyZ9GlUude2R
║❍ 𝐘𝐨𝐮𝐭𝐮𝐛𝐞: https://youtube.com/@frankingmesh6695?si=blNCOA2W5rJ5zYPd
║❍ 𝐈𝐧𝐬𝐭𝐚𝐠𝐫𝐚𝐦: https://www.instagram.com/mesh.official254?igsh=ZWV0NDBuYXIybjM2
║
║ ☬ ☬ ☬ ☬
╚═════════════════════╝
𒂀 Enjoy MESH-MD

---

Don't Forget To Give Star⭐ To My Repo
______________________________`;

                    await Pair_Code_By_MESH.sendMessage(Pair_Code_By_MESH.user.id, { text: MESH_MD_TEXT }, { quoted: session });

                    await delay(100);
                    await Pair_Code_By_MESH.ws.close();
                    return await removeFile('./temp/' + id);
                } else if (connection === 'close' && lastDisconnect && lastDisconnect.error && lastDisconnect.error.output.statusCode != 401) {
                    await delay(10000);
                    MESH_MD_PAIR_CODE();
                }
            });
        } catch (err) {
            console.log('Service restarted');
            await removeFile('./temp/' + id);
            if (!res.headersSent) {
                await res.send({ code: 'Service Currently Unavailable' });
            }
        }
    }

    return await MESH_MD_PAIR_CODE();
});

module.exports = router;
