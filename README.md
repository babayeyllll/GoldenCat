<p align="center">
  <img src="webui/public/brand/nanobot_mark.svg" width="112" height="112" alt="GoldenCat 金猫图标">
</p>

# GoldenCat · 占卜店

一间可以自己部署的中文占卜游戏小店。金猫负责主持，玩家选牌、取签或选星座。**只供娱乐，不做现实预测。**

| 玩法 | 怎么玩 |
| --- | --- |
| **塔罗三选一** | 从 A、B、C 三张盖牌中选一张。翻牌后得到牌意和一个自我观察问题。 |
| **抽今日签** | 从 1 到 9 选一个数字，或说「替我抽」，拿到一支原创签和一个轻松的今日小挑战。 |
| **星座小游戏** | 只说星座，不用填生日。得到一个趣味角色、一件幸运道具和一个反套路任务。 |

首页按钮只把开场提示填进输入框，不会直接发送。你可以改完再发。

## Docker 部署

需要 Git、Docker Compose 和一个可用的模型 API Key。用云端模型不需要 GPU。

```bash
git clone https://github.com/babayeyllll/GoldenCat.git
cd GoldenCat
docker compose up -d --build
```

1. 首次启动后运行 `docker compose logs nanobot-gateway`，从日志查看生成的 WebUI 登录密码。
2. 打开 [http://127.0.0.1:8765/](http://127.0.0.1:8765/)，登录后在 **Settings → Models** 添加你自己的模型提供商和 API Key。
3. 新建对话，点击「塔罗三选一」，发送开场，再选 **A、B 或 C**。

管理页默认只绑定部署主机的回环地址。装在远程服务器时，用 SSH 隧道访问，不要把管理页或登录链接公开。配置和会话保存在专用 Docker 数据卷里；停止服务用 `docker compose down`，保留数据时不要加 `-v`。

## 不用 Docker：从源码运行

适用于普通 AutoDL 容器等不支持容器内 Docker 的环境。准备 **Python 3.11+** 和 **Node.js 24 / npm**（用于构建 WebUI），在仓库目录运行：

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install .
nanobot --home ~/.nightcat webui --no-open
```

沿用 `~/.nightcat` 是为了兼容已有 GoldenCat 实例。按终端输出打开本地登录链接；远程实例先用 SSH 转发。模型 Key 在网页填写，不提交到 GitHub。

## 已部署？原地升级

在**原来的仓库目录**运行，保留现有 Compose 项目名和数据卷：

```bash
git remote set-url origin https://github.com/babayeyllll/GoldenCat.git
git pull --ff-only
docker compose up -d --build
```

已有工作区的 `SOUL.md` 不会被覆盖。如果界面更新了、角色还在说旧台词，用仓库里的[占卜店模板](nanobot/templates/SOUL.md)更新该实例的 `SOUL.md`，然后新开一个对话。先备份自己写过的人设。

## 二次开发

- [店主人设与玩法](nanobot/templates/SOUL.md)
- [首页活动和提示词](webui/src/components/thread/GoldenCatWelcome.tsx)
- [部署配置](docker-compose.yml)

项目基于 [HKUDS/nanobot](https://github.com/HKUDS/nanobot)，保留上游 [MIT 许可](LICENSE)和[第三方许可声明](THIRD_PARTY_NOTICES.md)。
