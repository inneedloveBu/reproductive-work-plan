# 生育工作计划 · 北京排班示例

从备孕至孩子三岁的共同照护、出行、工时与预算演示。所有数据均为示例。直接打开 index.html 即可使用，没有服务器、账号或外部脚本。打卡记录存在浏览器本地，其他输入只在本次页面有效，刷新前可导出个人采购提醒。电商入口会打开第三方网站。

## 修改

- index.html 和 styles.css 负责正文和排版。
- visits.js 管理产检时间、价格假设和共同费用。
- care.js 管理分工、照护风险及出处。
- planner.js 管理包装换算、取件、假期、接种日期及日历导出。

## 发布

在 GitHub 新建空的公开仓库 reproductive-work-plan，仅推送这个目录。Settings → Pages → Deploy from a branch → main → / (root)。公开前核对示例地点、健康内容与价格。不要提交真实病历、账户、取件码或日历文件。

## 核对

180天每天1片、每盒31片、库存0应为6盒。库存25片应为5盒。检查同日同点合并、跨月出生日期、日历提醒和手机显示。健康、运输和劳动政策见页面引用，变更后需重新核对。

## 中文与 English

中文入口 index.html，英文入口 en.html。编辑中文源文件和 translations.json 后，在项目目录运行 python build.py 重新生成英文版。语言切换时用同一标签页的 sessionStorage 临时传递输入。页面读取后移除，禁用临时存储时切换可能丢失输入。

This static Beijing example covers parental care, appointments, shopping, travel and nursery preparation. Open en.html locally. Edit the Chinese source and translations.json, then run python build.py to regenerate English files. The language switch uses a temporary session handoff. Do not commit personal data or exported calendars.

## Work log / 工作打卡
work.js 记录实际分钟、分阶段任务和替班。周一开始新的一周。清除浏览器站点数据会删除记录。CSV 仅用于私人备份。
