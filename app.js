const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 数据库连接
const ATLAS_URI = process.env.ATLAS_URI || 'mongodb://localhost:27017/myapp';
mongoose.connect(ATLAS_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB 连接成功');
})
.catch((error) => {
  console.error('MongoDB 连接失败:', error);
});

// 导入路由
const userRoutes = require('./routes/users');
const apiRoutes = require('./routes/api');

// 使用路由
app.use('/api/users', userRoutes);
app.use('/api', apiRoutes);

// 基本路由
app.get('/', (req, res) => {
  res.json({ 
    message: 'Node.js API 服务器运行中!',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

// 健康检查路由
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: '服务器内部错误',
    error: process.env.NODE_ENV === 'production' ? {} : err.stack
  });
});

// 404 处理
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: '路由未找到',
    path: req.originalUrl
  });
});

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
  console.log(`访问地址: http://localhost:${PORT}`);
});

module.exports = app;