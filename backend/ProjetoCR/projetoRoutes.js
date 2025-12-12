const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const authMiddleware = require('../authCR/authMiddleware');
const {
  criarProjeto,
  listarProjetos,
  buscarProjeto,
  atualizarProjeto,
  aprovarProjeto,
  excluirProjeto,
  uploadArquivo,
  listarArquivos,
  downloadArquivo,
  excluirArquivo,
  atualizarArquivo,
  estatisticasProjetos
} = require('./projetoController');

// Configuração do multer para upload de arquivos
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `projeto-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  // Tipos permitidos
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'text/plain',
    'text/csv',
    'application/zip',
    'application/x-rar-compressed',
    'application/json'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Tipo de arquivo não permitido'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 
  }
});

// Middleware de tratamento de erro do multer
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'Arquivo muito grande. Tamanho máximo: 50MB'
      });
    }
    return res.status(400).json({
      success: false,
      message: `Erro no upload: ${err.message}`
    });
  } else if (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
  next();
};

// Todas as rotas requerem autenticação
router.use(authMiddleware);

// Rotas de projetos
router.get('/estatisticas', estatisticasProjetos);
router.get('/', listarProjetos);
router.get('/:id', buscarProjeto);
router.post('/', criarProjeto);
router.put('/:id', atualizarProjeto);
router.patch('/:id/aprovar', aprovarProjeto);
router.delete('/:id', excluirProjeto);

// Rotas de arquivos do projeto
router.get('/:id/arquivos', listarArquivos);
router.post('/:id/arquivos', upload.single('arquivo'), handleMulterError, uploadArquivo);
router.get('/:id/arquivos/:arquivoId/download', downloadArquivo);
router.put('/:id/arquivos/:arquivoId', atualizarArquivo);
router.delete('/:id/arquivos/:arquivoId', excluirArquivo);

module.exports = router;
