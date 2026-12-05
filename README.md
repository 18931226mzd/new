# 法学知识答题抽奖云端共享版

长治学院法律系迎新年法学知识答题抽奖网站。前端由 GitHub Pages 静态托管，用户身份、参与者资料、答题记录与中奖结果由 Supabase 云端共享。

## 已实现功能

- 观众无需注册，打开页面输入昵称和可选手机号即可参与。
- 昵称在数据库层全局唯一，重复时提示“该昵称已被使用”。
- 使用 Supabase Anonymous Sign-Ins 为每个浏览器自动创建匿名用户身份。
- 全部参与者资料、答题记录和中奖状态保存在 Supabase `users`、`answers` 两张表中。
- RLS 开启后，普通用户只能读取自己的资料和答卷，不能查看其他参与者。
- 管理员使用 Supabase Auth 邮箱与密码登录，可以查看全部参与者、答题结果、抽奖池和中奖记录。
- 现场大屏每 3 秒刷新一次云端名单，抽奖由 Supabase 数据库函数原子完成。
- 现场大屏加入 2027 丁未羊年印章、羊角线稿和羊年祝福元素。
- 保留原有答题逻辑、活动设置、题库管理、二维码发布和 CSV 导出功能。
- 二维码、题库和页面资源均在本地加载，不依赖第三方图片或二维码接口。

## 设备端权限

- 电脑端显示“观众入口 / 现场大屏 / 管理端”。
- 手机和平板只显示答题入口，不能进入大屏或管理端。
- 移动设备手动访问 `#/screen` 或 `#/admin` 时会自动返回答题首页。

## 数据结构

### `users`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | uuid | 主键，对应 `auth.users.id` |
| `nickname` | text | 昵称，1 至 20 字 |
| `phone` | text | 可选手机号 |
| `joined_at` | timestamptz | 参与时间 |
| `avatar_data` | text | 可选头像，压缩后的 Data URL |
| `is_winner` | boolean | 是否中奖 |
| `winner_round` | integer | 中奖轮次 |
| `won_at` | timestamptz | 中奖时间 |

中奖结果放在 `users` 中，是为了在只使用两张表的前提下保存云端抽奖结果。

### `answers`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | uuid | 主键 |
| `user_id` | uuid | 关联 `users.id` |
| `score` | integer | 答对题数 |
| `total` | integer | 总题数 |
| `duration_ms` | integer | 答题用时 |
| `timed_out` | boolean | 是否超时 |
| `details` | jsonb | 用户选择的答案 |
| `answered_at` | timestamptz | 答题时间 |

每位用户只能提交一次答卷，数据库通过唯一索引约束。

## Supabase 配置

Supabase 项目“迎新晚会”的地址和 Publishable Key 已写入 `app.js`：

```js
const SUPABASE_URL = "https://tyvyidqolkmicyvxnqxs.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yMqok7UuWVITpvssXZjBKg_qvjMm1w2";
const SUPABASE_ADMIN_EMAIL = "3698540483@qq.com";
```

Publishable Key 可以公开放在前端，实际权限由 RLS 约束。

### 1. 创建数据库

在 Supabase Dashboard 中打开 `SQL Editor`，完整执行 [`supabase/schema.sql`](supabase/schema.sql)。

该脚本会创建：

- `public.users`
- `public.answers`
- RLS 策略与权限
- `upsert_profile`：只允许当前匿名用户更新自己的昵称、手机号和头像
- `public_stats`：只返回聚合人数，不泄露其他用户信息
- `draw_winners`：仅管理员可调用，使用数据库事务完成随机抽取
- `reset_winners`：仅管理员可调用，用于重置中奖状态

如果数据库已经创建过，请再执行昵称唯一性迁移：

```text
supabase/migrations/20261205_unique_nickname.sql
```

迁移首先会列出重复昵称。如果存在重复记录，需要先修改或合并重复数据，再创建唯一索引。

管理员邮箱权限也需要执行：

```text
supabase/migrations/20261205_admin_email.sql
```

### 2. 开启匿名登录

打开：

```text
Authentication > Sign In / Providers > Anonymous Sign-Ins
```

启用 `Enable anonymous sign-ins`。否则观众打开页面会提示匿名登录未开启。

### 3. 创建管理员

打开：

```text
Authentication > Users > Add user
```

当前管理员账号：

```text
邮箱：3698540483@qq.com
密码：不写入前端，请在管理端密码输入框中填写
```

该账号的邮箱已经确认。管理员权限允许以下任一条件：

- `app_metadata.role = admin`
- JWT 中的已验证邮箱等于 `3698540483@qq.com`

当前项目直接使用已验证邮箱授权，因此不必额外设置 App Metadata。如果需要继续使用角色方式，可以执行：

```sql
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb)
  || '{"role":"admin"}'::jsonb
where email = '3698540483@qq.com';
```

管理员必须先退出再用新密码登录，确保新 JWT 中包含：

```json
{
  "app_metadata": {
    "role": "admin"
  }
}
```

如果修改了 `SUPABASE_ADMIN_EMAIL`，上面的 SQL 邮箱和 `app.js` 中的值要同步修改。

### 4. 验证 RLS

在 Dashboard 的 `Table Editor > users > Policies` 和 `answers > Policies` 中确认两张表均为：

```text
RLS enabled
```

预期权限：

- 匿名观众可以插入自己的 `users` 和 `answers`
- 匿名观众只能读取自己的 `users` 和 `answers`
- 匿名观众不能读取其他参与者
- 管理员 JWT 可以读取全部数据
- 普通用户不能更新或删除答卷
- 只有管理员可以执行抽奖与重置中奖状态

## 本地运行

```bash
npm test
npm run serve
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)。

管理员页面：

```text
http://127.0.0.1:4173/#/admin
```

## 使用流程

1. 观众打开首页，填写昵称、可选手机号和头像。
2. 点击“开始答题”，前端写入云端 `users`，随后进入随机答题流程。
3. 提交后写入 `answers`，全部答对即可进入云端抽奖池。
4. 管理员登录后进入“抽奖数据”查看全部参与者。
5. 管理员进入“现场大屏”，点击“开始抽奖”和“停止抽奖”。
6. 抽奖结果直接写回 `users.is_winner`、`winner_round` 和 `won_at`。

## GitHub Pages 部署

当前仓库使用 `main` 分支根目录直接发布：

```text
Settings > Pages > Deploy from a branch
分支：main
目录：/
```

推送到 `main` 后，GitHub Pages 会自动重新构建。项目同时保留了 GitHub Actions 工作流，后续也可以切换为：

```text
Settings > Pages > GitHub Actions
```

当前项目默认公开地址为：

```text
https://18931226mzd.github.io/new/
```

如需使用其他域名，在“管理端 > 发布二维码”中修改网站公开地址。

## 注意事项

- 这是单页静态前端，判卷仍在浏览器中完成。RLS 能阻止用户查看他人的数据，但不能防止恶意用户篡改自己提交的分数。
- 如果要防止客户端改分，下一步需要把题库正确答案也放到 Supabase，并通过安全数据库函数按答卷内容判分。
- `avatar_data` 会保存压缩后的头像 Data URL。若预计参与人数很大，建议迁移到 Supabase Storage。
- 匿名用户身份依赖浏览器本地会话。清除站点数据后会生成新的匿名身份。
