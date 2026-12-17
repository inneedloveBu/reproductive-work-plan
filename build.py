"""Regenerate the English pages from the Chinese source and reviewed translations."""
import json,re
from pathlib import Path
root=Path(__file__).resolve().parent
for name,strings in json.loads((root/'translations.json').read_text(encoding='utf8')).items():
    content=(root/name).read_text(encoding='utf8')
    if name=='planner.js':
        content=content.replace('encodeURIComponent(a.replace', 'encodeURIComponent((a.replace').replace("+b.replace('示例 ',''));","+b.replace('示例 ','')));")
    keys=re.compile('|'.join(map(re.escape,sorted(strings,key=len,reverse=True))))
    content=keys.sub(lambda m:strings[m.group()],content)
    if name=='index.html':
        content=content.replace('lang="zh-CN"','lang="en"').replace('href="en.html">English','href="index.html">中文')
        for source in ('planner','visits','care'):
            content=content.replace('src="'+source+'.js"', 'src="en-'+source+'.js"')
    if name=='planner.js':
        content=re.sub('let term=encodeURIComponent.*',"""let term=encodeURIComponent(['斯利安 叶酸 31片','迪巧 成人钙 60片','速力菲 20片','纽曼思 成人 DHA 60粒','星鲨 维生素D 400单位 30粒','新生儿纸尿裤 NB','棉柔巾','产妇卫生巾','护理垫','防溢乳垫','婴儿湿巾','婴儿强化铁米粉','','婴儿配方奶粉 小罐','待产包 洗漱拖鞋睡衣','新生儿衣物包被','黑白追视卡','婴儿牙胶','辅食研磨盆','婴儿辅食碗勺'][i]);""",content)
    (root/('en.html' if name=='index.html' else 'en-'+name)).write_text(content,encoding='utf8')
