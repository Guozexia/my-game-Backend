const express = require('express');
const router = express.Router();

// API 信息路由
router.get('/info', (req, res) => {
  res.json({
    name: 'Node.js API Backend',
    version: '1.0.0',
    description: '用于部署的 Node.js API 后端',
    endpoints: {
      users: {
        'GET /api/users': '获取所有用户',
        'GET /api/users/:id': '获取单个用户',
        'POST /api/users': '创建新用户',
        'PUT /api/users/:id': '更新用户',
        'DELETE /api/users/:id': '删除用户'
      },
      system: {
        'GET /': '根路径',
        'GET /health': '健康检查',
        'GET /api/info': 'API 信息'
      }
    }
  });
});

// 测试路由
router.get('/test', (req, res) => {
  res.json({
    message: 'API 测试成功!',
    timestamp: new Date().toISOString(),
    server: 'Node.js + Express',
    database: 'MongoDB'
  });
});

module.exports = router;