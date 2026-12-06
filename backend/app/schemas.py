"""请求体的格式定义。字段不合规时框架会直接返回 422。"""
from typing import Optional
from pydantic import BaseModel


class RegisterIn(BaseModel):
    email: str
    password: str
    name: str = ""
    company: str = ""           # 用户公司，前端注册表单里有
    origin: str = ""            # 卖家所在地代号：us / eu / cn


class LoginIn(BaseModel):
    email: str
    password: str


class AnalysisIn(BaseModel):
    region_code: str                # vn 或 br
    task_type: str = "default"      # 要用哪个能力，比如 inquiry 表示询盘分析；同学的每个 skill 对应一个
    target_url: str = ""            # 要分析的网址，可选
    input: dict = {}                # 其它输入，比如询盘原文；可选
    mode: str = "auto"              # auto 后端去调 Agent；callback 等 Agent 回调


class AgentResultIn(BaseModel):
    status: str                     # succeeded 或 failed
    result: Optional[dict] = None      # succeeded 时必填，Agent 的分析结果
    error: Optional[str] = None        # failed 时填写原因



class RegionContentIn(BaseModel):
    name: str
    slug: str
    status: str = "draft"           # draft 或 published
    tagline: str = ""
    sections: list = []             # 每个元素形如 {"key","title","items":[{"label","value","source","verified"}]}
    notes: list = []                # 给用户看的提醒，字符串数组
    provinces: list = []            # 省级数据，给地区概况的地图/排行榜用，元素结构自定义


class ChatIn(BaseModel):
    """前端 Marea 的聊天请求，契约见 frontend README。"""
    message: str
    history: list = []              # [{"role": "user"/"assistant", "content": "..."}]
    context: dict = {}              # {scene, market, mode, origin, lang, topic?, profile?}
    stream: bool = False
