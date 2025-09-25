# Node.js API Backend

这是一个用于部署到 Railway 的 Node.js API 后端项目。

## 功能特性

- Express.js 框架
- MongoDB 数据库连接 (Mongoose)
- 用户管理 API (CRUD 操作)
- CORS 支持
- 环境变量配置
- 错误处理
- 健康检查端点

## API 端点

### 系统端点
- `GET /` - 根路径，返回服务器状态
- `GET /health` - 健康检查
- `GET /api/info` - API 信息
- `GET /api/test` - API 测试

### 用户管理端点
- `GET /api/users` - 获取所有用户
- `GET /api/users/:id` - 获取单个用户
- `POST /api/users` - 创建新用户
- `PUT /api/users/:id` - 更新用户
- `DELETE /api/users/:id` - 删除用户

## 本地开发

1. 安装依赖：
```bash
npm install
```

2. 设置环境变量：
复制 `.env` 文件并配置你的 MongoDB 连接字符串。

3. 启动开发服务器：
```bash
npm run dev
```

4. 启动生产服务器：
```bash
npm start
```

## 部署到 Railway

1. 确保所有文件都已提交到 Git
2. 推送到 GitHub
3. 在 Railway 中连接 GitHub 仓库
4. 设置环境变量 `ATLAS_URI`
5. Railway 会自动部署

## 环境变量

- `ATLAS_URI` - MongoDB 连接字符串
- `PORT` - 服务器端口 (Railway 自动设置)
- `NODE_ENV` - 环境模式