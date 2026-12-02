// Perfil, nome, senha e foto de perfil (JPG/PNG até 5 MB).
const express=require('express');
const multer=require('multer');
const bcrypt=require('bcryptjs');
const crypto=require('crypto');
const fs=require('fs/promises');
const path=require('path');
const pool=require('../../db');
const {requireAuth}=require('../../middleware/auth');
const {usuarioPublico}=require('../../utils/response');
const router=express.Router();
router.use(requireAuth);
router.patch('/me',async(req,res,next)=>{
    try {
        const nome=String(req.body.nome||'').trim();
        if(nome.length<2||nome.length>150)return res.status(400).json({erro:'Nome inválido.'});
        const {rows}=await pool.query(`UPDATE usuarios SET nome=$1 WHERE id_usuario=$2
            RETURNING id_usuario,nome,email,foto_perfil`,[nome,req.usuario.id_usuario]);
        res.json({usuario:usuarioPublico(rows[0])});
    }catch(err){next(err);}
});
router.patch('/senha',async(req,res,next)=>{
    try {
        const atual=String(req.body.senhaAtual||''),nova=String(req.body.novaSenha||'');
        if(nova.length<6||!/[A-Za-z]/.test(nova)||!/\d/.test(nova)||!/[^A-Za-z0-9]/.test(nova))
            return res.status(400).json({erro:'Nova senha precisa de letra, número e especial; mínimo 6 caracteres.'});
        const {rows}=await pool.query('SELECT senha FROM usuarios WHERE id_usuario=$1',[req.usuario.id_usuario]);
        if(!rows.length||!await bcrypt.compare(atual,rows[0].senha))
            return res.status(401).json({erro:'Senha atual incorreta.'});
        const hash=await bcrypt.hash(nova,12);
        await pool.query('UPDATE usuarios SET senha=$1 WHERE id_usuario=$2',[hash,req.usuario.id_usuario]);
        res.json({mensagem:'Senha alterada.'});
    }catch(err){next(err);}
});
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024}});
router.post('/foto',upload.single('foto'),async(req,res,next)=>{
    try {
        const file=req.file;
        if(!file)return res.status(400).json({erro:'Envie o arquivo no campo foto.'});
        const b=file.buffer;
        const jpg=b.length>3&&b[0]===0xff&&b[1]===0xd8&&b[2]===0xff;
        const png=b.length>8&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
        if(!jpg&&!png)return res.status(400).json({erro:'A imagem deve ser JPG ou PNG.'});
        const name='avatar_'+crypto.randomBytes(16).toString('hex')+(png?'.png':'.jpg');
        const dir=path.join(__dirname,'../../public/img/avatar/uploads');
        await fs.mkdir(dir,{recursive:true});
        await fs.writeFile(path.join(dir,name),b);
        const url='/img/avatar/uploads/'+name;
        try {
            const {rows}=await pool.query(`UPDATE usuarios SET foto_perfil=$1
                WHERE id_usuario=$2 RETURNING id_usuario,nome,email,foto_perfil`,
                [url,req.usuario.id_usuario]);
            res.json({usuario:usuarioPublico(rows[0])});
        } catch(err){await fs.unlink(path.join(dir,name)).catch(()=>{});throw err;}
    }catch(err){next(err);}
});
module.exports=router;
