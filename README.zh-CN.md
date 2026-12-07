# GoldenCat · 午夜便利店

GoldenCat是一个可以自托管的中文聊天和互动短剧 Agent。基于 [HKUDS/nanobot](https://github.com/HKUDS/nanobot)，保留对话、WebUI 和模型设置能力。试试：「开一局，背景是凌晨三点的便利店」。

## 用 Docker Compose 启动

先安装 Git 和 Docker Compose。普通 AutoDL 容器不支持在容器内再运行 Docker；那种环境请使用仓库内的 Python 安装路径。

```bash
git clone https://github.com/babayeyllll/nightcat.git
cd nightcat
docker compose up -d --build
```

1. 运行 `docker compose logs nanobot-gateway`，在第一次启动的日志里找 WebUI 密码。不要公开日志或密码。第二次启动不会重新打印密码。
2. 打开 [http://127.0.0.1:8765/](http://127.0.0.1:8765/)，登录后在 **Settings → Models** 配置你自己的模型提供商、模型和 API Key。使用云模型不需要 GPU。
3. 新建对话，输入「开一局」。

默认只监听宿主机的回环地址，不直接对公网发布管理页。部署在远程服务器时，用 SSH 隧道访问。配置和记录保存在GoldenCat专用 Docker 卷中；停止服务用 `docker compose down`（不要加 `-v`，加了会删除卷）。安装时不需要使用作者的密钥，也不要把自己的密钥或配置提交到 GitHub。

## 不使用 Docker

用 Python 3.11+ 和 Node.js（建议与 Dockerfile 的 Node 24 一致）。在本仓库内创建虚拟环境，激活后安装当前源码：

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install .
nanobot --home ~/.nightcat webui
```

使用独立的 `~/.nightcat`，避免改动你已有的 nanobot 实例。这个首版只面向自行部署和自管的用户；原 WebUI 仍然是管理界面，不是可公开的访客聊天站。

首页的三个开场按钮只填入输入框，不会直接发送。升级后如要给已有实例换人设，可手动更新工作区的 `SOUL.md`。仓库地址、实例目录和数据卷沿用旧版。

## 改什么

- `nanobot/templates/SOUL.md`：新工作区的默认角色和玩法。已创建的工作区仍使用自己的 `SOUL.md`。
- `webui/`：网页标题、图标、欢迎语和暖黄色主题点缀。改完后重新构建即可。
- `docker-compose.yml`：端口和数据卷。新建的 Docker 实例默认关闭 Shell 工具。

保留上游 [MIT 许可](LICENSE) 和 [第三方许可声明](THIRD_PARTY_NOTICES.md)。
