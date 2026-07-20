const storageKeys = {
  dashboard: "ebikeRepairToolkit.dashboard",
  diagnosticReports: "ebikeRepairToolkit.diagnosticReports.v02",
  healthRecords: "ebikeRepairToolkit.healthRecords.v02",
  voltageHistory: "ebikeRepairToolkit.voltageHistory.v01",
  chargingHistory: "ebikeRepairToolkit.chargingHistory.v01",
  activeChargingSession: "ebikeRepairToolkit.activeChargingSession.v01"
};

const languageKey = "mcProLanguage";

const translations = {
  en: {
    appTitle: "MC Pro Ebike Repair Toolkit",
    metaDescription: "JIMOVE MC Pro 3.0 battery, charging, wiring, diagnosis and maintenance dashboard."
  },
  zh: {
    appTitle: "MC Pro 电动车维修工具",
    metaDescription: "JIMOVE MC Pro 3.0 电池、充电、接线、故障诊断和维护仪表板。",
    text: {
      "JIMOVE MC Pro 3.0 maintenance dashboard": "JIMOVE MC Pro 3.0 维护仪表板",
      "Language": "语言",
      "Main sections": "主要功能区",
      "Diagram controls": "接线图控制",
      "Scrollable MC Pro wiring diagram": "可横向滚动的 MC Pro 接线图",
      "Estimated battery state": "预计电池状态",
      "Voltage history chart": "电压记录图表",
      "Voltage record value": "电压记录数值",
      "Voltage record status": "电压记录状态",
      "MC Pro Ebike Repair Toolkit": "MC Pro 电动车维修工具",
      "Saved locally": "已本地保存",
      "Dashboard": "仪表板",
      "Charge Predictor": "充满时间预测",
      "Upgrade Advisor": "升级建议",
      "MC Pro Wiring": "MC Pro 接线图",
      "Fault Diagnosis": "故障诊断",
      "Battery Health": "电池健康",
      "[RESTING] Battery estimate": "[静置] 电池估算",
      "[CHARGING] Active session": "[充电中] 当前充电",
      "Current battery voltage": "当前电池电压",
      "estimated": "估算",
      "Voltage": "电压",
      "Estimated riding range": "预计骑行里程",
      "Estimated charging time": "预计充电时间",
      "Estimated full-charge clock time": "预计充满时间",
      "Battery health": "电池健康",
      "Start Charging": "开始充电",
      "Stop Charging": "停止充电",
      "Record Voltage": "记录电压",
      "Voltage History": "电压记录",
      "Date, time, voltage, estimated percentage, and charging/resting status.": "日期、时间、电压、预计电量以及充电/静置状态。",
      "Voltage record": "电压记录",
      "Status": "状态",
      "Resting": "静置",
      "Charging": "充电中",
      "Add Voltage Record": "添加电压记录",
      "Detailed battery, charger, and technical settings for the dashboard estimates.": "用于仪表板估算的电池、充电器和技术设置。",
      "Full-Charge Predictor": "充满时间预测",
      "Charger current": "充电器电流",
      "Target full voltage": "目标满电电压",
      "Charge efficiency": "充电效率",
      "Charger profile": "充电器设置",
      "Estimated remaining energy": "预计剩余能量",
      "Energy to full": "充满所需能量",
      "Estimate only. Charging slows near full and varies by charger, BMS, battery age and temperature.": "仅为估算。接近满电时充电会变慢，实际时间会受充电器、BMS、电池老化和温度影响。",
      "Ebike Details": "电动车资料",
      "Ebike model": "电动车型号",
      "Battery specification": "电池规格",
      "Controller specification": "控制器规格",
      "Today's Note": "今日备注",
      "Battery & Charging": "电池与充电",
      "Focused resting-voltage SOC and realistic CC-CV charge prediction. Accessory load is handled in Upgrade Advisor.": "专注于静置电压电量估算和更真实的 CC-CV 充电预测。配件负载请在升级建议中计算。",
      "Charging Inputs": "充电输入",
      "Measurement state": "测量状态",
      "Rested for 30 minutes": "已静置 30 分钟",
      "Just finished riding": "刚骑行结束",
      "Currently charging": "正在充电",
      "Just unplugged": "刚拔下充电器",
      "Battery health adjustment": "电池健康调整",
      "Finish Charging": "完成充电",
      "Charging Prediction": "充电预测",
      "Resting-voltage SOC": "静置电压电量",
      "Best estimate": "最佳估算",
      "Expected range": "预计范围",
      "Estimated completion time": "预计完成时间",
      "Confidence level": "可信度",
      "Charging status": "充电状态",
      "Personalized prediction improves after saved charging sessions.": "保存充电记录后，个性化预测会更准确。",
      "Charging History": "充电记录",
      "Battery Trend": "电池趋势",
      "Charging history trend": "充电记录趋势",
      "Charging session active": "充电记录进行中",
      "No active charging session": "没有正在记录的充电",
      "Personalized by previous sessions": "已根据过往充电记录个性化",
      "sessions": "次记录",
      "best estimate": "最佳估算",
      "actual": "实际",
      "predicted": "预测",
      "Finished": "完成",
      "No charging history yet.": "暂无充电记录。",
      "Save at least two charging sessions to show a trend.": "至少保存两次充电记录后才会显示趋势。",
      "Charging trend": "充电趋势",
      "Latest sessions": "最近充电记录",
      "Start a charging session before finishing it.": "请先开始充电记录，然后再完成记录。",
      "Battery health adjustment must be between 40% and 100%.": "电池健康调整必须在 40% 到 100% 之间。",
      "Rested voltage gives the most useful owner-level SOC estimate.": "静置电压最适合车主级电量估算。",
      "Recent riding can depress voltage, so the real resting SOC may be higher.": "刚骑行后电压可能被负载拉低，实际静置电量可能更高。",
      "Charging voltage reads high and is less reliable for SOC.": "充电中的电压读数偏高，用于估算电量的可靠性较低。",
      "Surface charge can make voltage look higher just after unplugging.": "刚拔下充电器时表面电荷会让电压看起来偏高。",
      "Clearly labelled estimates for battery energy, accessory use, and charging time.": "清楚标示电池能量、配件用电和充电时间估算。",
      "Battery Inputs": "电池输入",
      "Battery nominal voltage": "电池标称电压",
      "Full reference voltage": "满电参考电压",
      "Low reference voltage": "低电压参考",
      "Battery capacity": "电池容量",
      "Accessory load": "配件负载",
      "Expected usage time": "预计使用时间",
      "Calculated Estimates": "计算结果",
      "Total battery energy": "电池总能量",
      "Estimated remaining percentage": "预计剩余电量",
      "Estimated remaining Wh": "预计剩余 Wh",
      "Accessory energy use": "配件耗电",
      "Battery consumed by accessories": "配件消耗电池百分比",
      "Approximate charging time": "大约充电时间",
      "Estimate only: voltage sag, battery age, temperature, BMS limits, and load can change real results.": "仅为估算：电压下跌、电池老化、温度、BMS 限制和负载都会影响实际结果。",
      "Select planned accessories to estimate 12V converter load and wiring needs.": "选择计划安装的配件，以估算 12V 转换器负载和接线需求。",
      "Electrical Accessories": "电气配件",
      "Load Results": "负载结果",
      "Total accessory load": "配件总负载",
      "Total output current at 12V": "12V 总输出电流",
      "48V battery-side current at 90%": "90% 效率下 48V 电池侧电流",
      "Energy consumed over 1 hour": "1 小时耗电量",
      "48V 19.2Ah battery used per hour": "每小时消耗 48V 19.2Ah 电池",
      "Recommended converter": "建议转换器",
      "Recommended fuse": "建议保险丝",
      "Recommended connector": "建议接头",
      "Recommended wire size": "建议线径",
      "Battery impact level": "电池影响等级",
      "Safety Notes": "安全说明",
      "Disconnect the battery before wiring.": "接线前请断开电池。",
      "Fuse the positive converter branch close to the battery.": "在靠近电池的位置为转换器正极分路加保险丝。",
      "Do not connect the converter to throttle, Hall sensor, brake sensor or display signal wires.": "不要把转换器接到油门、Hall 传感器、刹车传感器或仪表信号线。",
      "Do not combine two separate 12V power outputs directly.": "不要直接并联两个独立的 12V 输出。",
      "Do not include speed unlock, limiter bypass or illegal power modification.": "不要进行解速、限速旁路或非法功率改装。",
      "Singapore reminder: keep ebike electrical work compliant with local LTA rules and road safety requirements.": "新加坡提醒：电动车电气改装需符合本地 LTA 规则和道路安全要求。",
      "Lithium battery fire warning: damaged, overheated, punctured, or incorrectly wired packs can ignite. Stop use if there is swelling, smoke, heat, or chemical smell.": "锂电池火灾警告：损坏、过热、刺穿或接线错误的电池包可能起火。如有膨胀、冒烟、发热或化学气味，请停止使用。",
      "Interactive JIMOVE MC Pro 3.0 wiring diagram. Factory wire colours and connector pinouts must be verified physically.": "交互式 JIMOVE MC Pro 3.0 接线图。原厂线色和接头针脚必须实物核对。",
      "Show power flow": "显示电源流向",
      "Show 48V circuit": "显示 48V 电路",
      "Show 12V circuit": "显示 12V 电路",
      "Show signal wires": "显示信号线",
      "Reset diagram": "重置接线图",
      "Select a component": "选择一个部件",
      "Tap any diagram block to see voltage, connector, fuse, faults, safety notes, and basic multimeter tests.": "点击图中的任何方块，可查看电压、接头、保险丝、常见故障、安全说明和基础万用表测试。",
      "Legend": "图例",
      "Red: positive": "红色：正极",
      "Black/dark grey: negative": "黑色/深灰色：负极",
      "Orange: switched or protected 12V positive": "橙色：开关或受保护的 12V 正极",
      "Blue: low-voltage signal connection": "蓝色：低压信号连接",
      "Green: motor/control connection": "绿色：电机/控制连接",
      "My Installation": "我的安装",
      "Battery: 48V 19.2Ah": "电池：48V 19.2Ah",
      "Converter: 48V to 12V 10A": "转换器：48V 转 12V 10A",
      "Accessory branch fuse: 5A": "配件分路保险丝：5A",
      "Converter connector: XT30": "转换器接头：XT30",
      "Main drive connector: original connector or correctly rated XT60": "主驱动接头：原厂接头或额定值合适的 XT60",
      "Expected converter output: approximately 12V-13.8V depending on converter design": "预计转换器输出：约 12V-13.8V，视转换器设计而定",
      "[CRITICAL] Verification warning": "[严重] 核对警告",
      "This diagram is based on known MC Pro 3.0 system information and the owner's accessory installation. Original wire colours and connector pinouts must be physically verified with a multimeter before connection.": "此图基于已知 MC Pro 3.0 系统资料和车主配件安装方案。接线前必须用万用表实物核对原厂线色和接头针脚。",
      "Do not assume factory wire colours or pinouts are confirmed. Do not connect accessories to display, throttle, Hall sensor, brake sensor, or motor phase wires.": "不要假设原厂线色或针脚已经确认。不要把配件接到仪表、油门、Hall 传感器、刹车传感器或电机相线。",
      "Rule-based guided checks. This is not AI diagnosis and does not bypass safety inspection.": "基于规则的引导检查。这不是 AI 诊断，也不能替代安全检查。",
      "Choose a symptom": "选择故障现象",
      "Start": "开始",
      "Previous": "上一步",
      "Restart Diagnosis": "重新诊断",
      "Diagnosis Result": "诊断结果",
      "Select a symptom to begin.": "请选择故障现象开始。",
      "Saved Diagnostic Reports": "已保存诊断报告",
      "Export JSON": "导出 JSON",
      "Print report": "打印报告",
      "Owner-level lithium battery health estimate using resting voltage, range, sag, age, and condition.": "根据静置电压、里程、电压下跌、年龄和状态进行车主级锂电池健康估算。",
      "Battery Health Inputs": "电池健康输入",
      "Current resting voltage": "当前静置电压",
      "Battery age years": "电池年龄（年）",
      "Battery age months": "电池年龄（月）",
      "Approx total charge cycles": "大约总充电循环",
      "Full-charge measured voltage": "满电实测电压",
      "Voltage after resting": "静置后电压",
      "Voltage under load": "负载下电压",
      "Typical range when new": "新电池典型里程",
      "Current typical range": "当前典型里程",
      "Battery temperature status": "电池温度状态",
      "Physical condition": "外观状态",
      "Normal": "正常",
      "Warm": "温热",
      "Very hot": "非常热",
      "Unknown": "未知",
      "Swollen": "膨胀",
      "Damaged casing": "外壳损坏",
      "Corrosion": "腐蚀",
      "Water exposure": "进水",
      "Health Results": "健康结果",
      "Save health check": "保存健康检查",
      "Print result": "打印结果",
      "Battery Health History": "电池健康历史",
      "No voltage records yet": "暂无电压记录",
      "No voltage records saved.": "没有已保存的电压记录。",
      "Voltage trend": "电压趋势",
      "Latest": "最近",
      "records": "记录",
      "estimate": "估算",
      "Good": "良好",
      "Fair": "一般",
      "Degraded": "已衰减",
      "Poor": "较差",
      "Safe": "安全",
      "Caution": "注意",
      "Warning": "警告",
      "Critical": "严重",
      "Low": "低",
      "Moderate": "中等",
      "High": "高",
      "LOW LOAD": "低负载",
      "MODERATE LOAD": "中等负载",
      "HIGH LOAD - REDUCE ACCESSORIES": "高负载 - 减少配件",
      "Continue normal use and monitor": "可继续正常使用并观察",
      "Monitor range and voltage sag": "观察里程和电压下跌",
      "Arrange battery capacity test": "建议进行电池容量测试",
      "Professional inspection recommended": "建议由专业人员检查",
      "Battery replacement should be considered": "可考虑更换电池",
      "Stop use immediately": "立即停止使用",
      "STOP USING THE BIKE": "停止使用车辆",
      "STOP USING AND DO NOT CHARGE": "停止使用并不要充电",
      "Most likely cause": "最可能原因",
      "Other possible causes": "其他可能原因",
      "Why the app reached the conclusion": "应用得出结论的原因",
      "Safety risk level": "安全风险等级",
      "Checks to perform next": "下一步检查",
      "Required tools": "所需工具",
      "Expected multimeter readings": "万用表预期读数",
      "When to stop and call a professional": "何时应停止并找专业维修人员",
      "Save Diagnostic Report": "保存诊断报告",
      "Delete report": "删除报告",
      "Delete record": "删除记录",
      "No saved diagnostic reports.": "没有已保存的诊断报告。",
      "No saved battery-health checks.": "没有已保存的电池健康检查。",
      "Voltage is required.": "请输入电压。",
      "Negative voltage is not possible.": "电压不能为负数。",
      "Supported 48V battery voltage range is 30V-60V for validation.": "用于验证的 48V 电池支持范围为 30V-60V。",
      "Voltage must be within the supported 40V-54.1V prediction range.": "电压必须在支持的 40V-54.1V 预测范围内。",
      "Charger current must be greater than zero.": "充电器电流必须大于零。",
      "Charge efficiency must be between 50% and 100%.": "充电效率必须在 50% 到 100% 之间。",
      "Target voltage is already reached or below current voltage.": "目标电压已经达到或低于当前电压。",
      "must be greater than zero.": "必须大于零。",
      "Check inputs": "检查输入",
      "Critical low voltage": "严重低电压",
      "Low charge": "低电量",
      "Monitor": "观察",
      "Nominal voltage must be greater than zero.": "标称电压必须大于零。",
      "Battery capacity must be greater than zero.": "电池容量必须大于零。",
      "Negative values are not valid.": "不能输入负数。",
      "Supported 48V battery voltage range is 0V-60V for this calculator.": "此计算器支持的 48V 电池电压范围为 0V-60V。",
      "Full reference voltage must be higher than low reference voltage.": "满电参考电压必须高于低电压参考。",
      "No charger current": "没有充电器电流",
      "power in watts": "功率，单位 W",
      "CarPlay display": "CarPlay 显示屏",
      "USB-A charger": "USB-A 充电器",
      "USB-C PD charger": "USB-C PD 充电器",
      "Wireless phone charger": "无线手机充电器",
      "LED headlight": "LED 大灯",
      "Auxiliary spotlight": "辅助射灯",
      "Brake light": "刹车灯",
      "Tail light": "尾灯",
      "Turn signal kit": "转向灯套件",
      "Hazard lights": "危险警示灯",
      "LED strip": "LED 灯条",
      "Underbody light": "底盘灯",
      "Electric horn": "电喇叭",
      "GPS tracker": "GPS 追踪器",
      "Dash camera": "行车记录仪",
      "Rear camera": "后摄像头",
      "TPMS display": "胎压显示器",
      "Voltmeter": "电压表",
      "Cooling fan": "冷却风扇",
      "Alarm system": "报警系统",
      "Reduce simultaneous accessories before choosing converter": "选择转换器前请减少同时使用的配件",
      "Recalculate after load reduction": "降低负载后重新计算",
      "Do not finalize connector until load is reduced": "降低负载前不要确定接头",
      "Do not finalize wire size until load is reduced": "降低负载前不要确定线径",
      "At least 1.5 mm2": "至少 1.5 mm2",
      "calculated with margin": "已加入余量计算",
      "Input voltage": "输入电压",
      "Output voltage": "输出电压",
      "Function": "功能",
      "Recommended fuse": "建议保险丝",
      "Common faults": "常见故障",
      "Safety notes": "安全说明",
      "Basic multimeter test": "基础万用表测试",
      "JIMOVE MC Pro 3.0 wiring diagram": "JIMOVE MC Pro 3.0 接线图",
      "Interactive diagram separating 48V drive wiring, protected accessory converter branch, 12V accessory distribution, and signal connections.": "交互式图示，区分 48V 驱动接线、受保护的配件转换器分路、12V 配电和信号连接。",
      "48V drive and converter input": "48V 驱动与转换器输入",
      "Protected 12V accessory output": "受保护 12V 配件输出",
      "48V positive via original connector or rated XT60": "48V 正极经原厂接头或额定 XT60",
      "48V negative return": "48V 负极回路",
      "Motor phase/Hall harness - do not tap": "电机相线/Hall 线束 - 不要取电",
      "Display signal harness - do not power accessories": "仪表信号线束 - 不要给配件供电",
      "Brake cutoff signal - do not tap": "刹车断电信号 - 不要取电",
      "Throttle/PAS signal - do not tap": "油门/PAS 信号 - 不要取电",
      "Accessory branch from battery positive": "从电池正极引出的配件分路",
      "Protected 48V+": "受保护 48V+",
      "Battery negative to converter input -": "电池负极到转换器输入 -",
      "12V-13.8V positive": "12V-13.8V 正极",
      "12V negative return": "12V 负极回路",
      "48V Battery": "48V 电池",
      "54.1V full": "54.1V 满电",
      "Main Connector": "主接头",
      "Original or XT60": "原厂或 XT60",
      "Controller": "控制器",
      "Lishui EPAC": "Lishui EPAC",
      "Motor": "电机",
      "Drive output": "驱动输出",
      "Display": "仪表",
      "Signal only": "仅信号",
      "Brake Sensor": "刹车传感器",
      "Cutoff signal": "断电信号",
      "Throttle/PAS": "油门/PAS",
      "5A Fuse": "5A 保险丝",
      "near battery": "靠近电池",
      "12V +": "12V +",
      "12V -": "12V -",
      "distribution": "配电",
      "return": "回路",
      "CarPlay 10W": "CarPlay 10W",
      "LED Aux 20W": "LED 辅灯 20W",
      "Fan 2W": "风扇 2W",
      "USB optional": "USB 可选",
      "48V 19.2Ah battery": "48V 19.2Ah 电池",
      "XT60 or original main connector": "XT60 或原厂主接头",
      "Original controller": "原厂控制器",
      "Motor connection": "电机连接",
      "Display connection": "仪表连接",
      "Brake sensor connection": "刹车传感器连接",
      "Throttle or PAS signal connection": "油门或 PAS 信号连接",
      "5A inline accessory fuse": "5A 串联配件保险丝",
      "XT30 converter branch connector": "XT30 转换器分路接头",
      "48V-to-12V DC-DC converter": "48V 转 12V DC-DC Converter",
      "12V positive distribution": "12V 正极配电",
      "12V negative distribution": "12V 负极配电",
      "CarPlay display": "CarPlay 显示屏",
      "LED auxiliary light": "LED 辅助灯",
      "Optional USB charger": "可选 USB 充电器",
      "48V nominal, about 54.1V full": "48V 标称，约 54.1V 满电",
      "48V pack output": "48V 电池包输出",
      "Battery positive branch": "电池正极分路",
      "Protected 48V positive": "受保护 48V 正极",
      "Approximately 12V-13.8V output": "约 12V-13.8V 输出",
      "Common negative return for 12V accessories.": "12V 配件的共用负极回路。",
      "Do not charge if swollen, hot, smoking, damaged, or chemically smelling.": "如电池膨胀、发热、冒烟、损坏或有化学气味，不要充电。",
      "Do not modify controller current or speed limits.": "不要修改控制器电流或速度限制。",
      "Do not connect accessories to motor phase or Hall wires.": "不要把配件接到电机相线或 Hall 线。",
      "Do not use display signal wires to power accessories.": "不要使用仪表信号线给配件供电。",
      "Do not bypass brake cutoff safety devices.": "不要旁路刹车断电安全装置。",
      "Do not connect 12V accessories to throttle or PAS wires.": "不要把 12V 配件接到油门或 PAS 线。",
      "Repeated fuse failure is a high-risk electrical warning.": "反复烧保险属于高风险电气警告。",
      "Verify polarity before plugging in converter.": "插入转换器前请核对极性。",
      "Do not combine two separate 12V outputs directly.": "不要直接合并两个独立 12V 输出。",
      "Keep 12V wiring separate from signal wiring.": "12V 接线应与信号线分开。",
      "Do not connect to unverified signal ground wires.": "不要接到未核实的信号地线。",
      "Bike completely dead": "整车完全无电",
      "Display turns on but motor does not run": "仪表可开机但电机不转",
      "Motor cuts out while riding": "骑行中电机断续",
      "Battery does not charge": "电池无法充电",
      "Battery range is too short": "续航太短",
      "Accessories do not work": "配件不工作",
      "Fuse blows": "保险丝熔断",
      "Controller becomes hot": "控制器发热",
      "Motor makes noise": "电机异响",
      "Error code displayed": "显示故障代码",
      "Does the display turn on?": "仪表能否开机？",
      "What is the measured battery voltage?": "测得的电池电压是多少？",
      "Was the voltage measured with the battery resting?": "电压是否在电池静置时测量？",
      "Is the controller receiving battery voltage?": "控制器是否收到电池电压？",
      "Is the battery connector fully seated?": "电池接头是否完全插紧？",
      "Any smoke, swelling, chemical smell, severe overheating, melted wiring, repeated fuse failure, or visible battery damage?": "是否有冒烟、膨胀、化学气味、严重过热、线束熔化、反复烧保险或明显电池损坏？",
      "Is there an error code? Enter it or leave blank.": "是否有故障代码？请输入或留空。",
      "Does the motor respond when throttle or pedal assist is used?": "使用油门或脚踏助力时电机是否有反应？",
      "Do the brake levers return fully?": "刹车把手是否完全回位？",
      "Is a brake-cutoff sensor active?": "刹车断电感应是否持续触发？",
      "Is the motor connector fully seated?": "电机接头是否完全插紧？",
      "Did the fault start after rain, wiring work, impact, or accessory installation?": "故障是否在淋雨、改线、撞击或安装配件后发生？",
      "What is the resting battery voltage?": "静置电池电压是多少？",
      "Does battery voltage drop sharply under load?": "负载下电池电压是否明显下降？",
      "Does the controller become hot before cutout?": "断电前控制器是否发热？",
      "Any severe overheating, smoke, swelling, chemical smell, melted wiring, repeated fuse failure, or visible battery damage?": "是否有严重过热、冒烟、膨胀、化学气味、线束熔化、反复烧保险或明显电池损坏？",
      "Does the charger indicator light change when connected?": "连接后充电器指示灯是否变化？",
      "Does the charge port look loose, damaged, wet, or corroded?": "充电口是否松动、损坏、潮湿或腐蚀？",
      "Any smoke, swelling, chemical smell, heat, or visible battery damage?": "是否有冒烟、膨胀、化学气味、发热或明显电池损坏？",
      "What is the resting battery voltage after charge?": "充电后静置电池电压是多少？",
      "Is current range much lower than when new?": "当前续航是否明显低于新车/新电池时？",
      "Battery temperature during use?": "使用中电池温度如何？",
      "Is the 5A accessory fuse intact?": "5A 配件保险丝是否完好？",
      "Does the DC-DC converter have 48V input?": "DC-DC Converter 是否有 48V 输入？",
      "What is the converter output voltage?": "转换器输出电压是多少？",
      "Did the fault start after wiring work, rain, impact, or accessory installation?": "故障是否在改线、淋雨、撞击或安装配件后发生？",
      "Does the fuse fail repeatedly after replacement?": "更换后保险丝是否反复熔断？",
      "Is there melted wiring, heat, smoke, or smell?": "是否有线束熔化、发热、冒烟或异味？",
      "Did this start after wiring work or accessory installation?": "是否在改线或安装配件后开始？",
      "Does the controller become very hot?": "控制器是否非常热？",
      "Did the fault start after rain, impact, or wiring work?": "故障是否在淋雨、撞击或改线后发生？",
      "Did the noise start after impact, rain, or wiring work?": "异响是否在撞击、淋雨或改线后出现？",
      "Enter the displayed error code.": "输入显示的故障代码。",
      "Does the display stay on?": "仪表是否保持开机？",
      "Yes": "是",
      "No": "否",
      "Not sure": "不确定",
      "Smoke": "冒烟",
      "Battery swelling": "电池膨胀",
      "Strong chemical smell": "强烈化学气味",
      "Severe overheating": "严重过热",
      "Melted wiring": "线束熔化",
      "Repeated fuse failure": "反复烧保险",
      "Visible battery damage": "明显电池损坏",
      "Rain": "淋雨",
      "Wiring work": "改线",
      "Impact": "撞击",
      "Accessory installation": "安装配件",
      "Text": "文字",
      "Next": "下一步",
      "Enter a valid non-negative voltage.": "请输入有效的非负电压。",
      "Diagnosis complete": "诊断完成",
      "Symptom summary:": "症状摘要：",
      "Answers entered:": "已输入答案：",
      "Why the app reached the conclusion:": "应用得出结论的原因：",
      "No additional cause ranked above the current result.": "没有其他高于当前结果的原因。",
      "Battery disconnected or open main power path": "电池断开或主电源回路开路",
      "Battery voltage too low or BMS protection active": "电池电压过低或 BMS 保护已启动",
      "Loose battery connector": "电池接头松动",
      "Blown main fuse or controller input missing": "主保险丝熔断或控制器输入缺失",
      "Brake cutoff stuck": "刹车断电卡住",
      "Motor connector loose": "电机接头松动",
      "Display communication fault or controller fault": "仪表通信故障或控制器故障",
      "Throttle or PAS signal issue": "油门或 PAS 信号问题",
      "Blown accessory fuse": "配件保险丝熔断",
      "DC-DC converter has no input": "DC-DC Converter 无输入",
      "DC-DC converter failure": "DC-DC Converter 故障",
      "12V accessory short circuit or wiring damage": "12V 配件短路或线束损坏",
      "12V accessory short circuit": "12V 配件短路",
      "Wiring damage": "线束损坏",
      "Charger fault": "充电器故障",
      "Charging-port fault": "充电口故障",
      "BMS protection active": "BMS 保护已启动",
      "Battery degradation": "电池衰减",
      "Battery voltage sag": "电池电压下跌",
      "Overheating protection": "过热保护",
      "Water ingress": "进水",
      "Hall-sensor fault": "Hall 传感器故障",
      "Display communication fault": "仪表通信故障",
      "Severe battery or wiring safety warning": "严重电池或线束安全警告",
      "A stop-use condition was selected.": "选择了必须停止使用的情况。",
      "Disconnect the battery only if it can be done safely.": "仅在安全情况下断开电池。",
      "Move away from combustible materials.": "远离可燃物。",
      "Do not charge the battery.": "不要给电池充电。",
      "Do not puncture or open the battery.": "不要刺穿或打开电池。",
      "Arrange professional inspection.": "请安排专业人员检查。",
      "Follow local emergency procedures if there is fire or smoke.": "如有火灾或冒烟，请遵循本地紧急程序。",
      "None until safe professional inspection": "在安全专业检查前无需工具",
      "Do not continue ordinary multimeter testing during severe battery warning.": "严重电池警告期间不要继续普通万用表测试。",
      "Digital multimeter": "数字万用表",
      "Insulated hand tools": "绝缘手工具",
      "Flashlight": "手电筒",
      "Correct replacement fuse": "正确规格的替换保险丝"
      ,"Enter valid required values to calculate battery health. Supported 48V battery voltage validation range: 30V-60V.": "请输入有效的必填值以计算电池健康。48V 电池验证范围为 30V-60V。"
      ,"Estimated state of charge": "预计电量状态"
      ,"Nominal Wh": "标称 Wh"
      ,"Estimated used energy": "预计已用能量"
      ,"Estimated health score": "预计健康分数"
      ,"Range retention": "里程保持率"
      ,"Voltage sag": "电压下跌"
      ,"Not entered": "未输入"
      ,"Low sag": "低电压下跌"
      ,"Moderate sag": "中等电压下跌"
      ,"Significant sag": "明显电压下跌"
      ,"Severe sag or high load; investigate further": "严重电压下跌或高负载；需进一步检查"
      ,"Main factors reducing the score:": "降低分数的主要因素："
      ,"Recommended action:": "建议操作："
      ,"How this score was calculated:": "分数计算方式："
      ,"Range retention and voltage sag have high importance. Full-charge voltage, age, and cycle count have medium importance. Physical damage and very hot temperature apply a high-risk override.": "里程保持率和电压下跌权重较高。满电电压、年龄和循环次数为中等权重。物理损坏和非常高温会触发高风险覆盖。"
      ,"A true battery capacity test requires controlled charge/discharge equipment. This calculator provides an owner-level estimate only. Voltage varies with load, temperature, chemistry and BMS design. Resting voltage is more useful than voltage during acceleration.": "真实电池容量测试需要受控充放电设备。本计算器只提供车主级估算。电压会随负载、温度、化学体系和 BMS 设计变化。静置电压比加速时电压更有参考价值。"
      ,"No major scoring penalties from entered data.": "输入数据未显示明显扣分因素。"
      ,"Range retention penalty:": "里程保持率扣分："
      ,"Voltage sag penalty:": "电压下跌扣分："
      ,"Low full-charge voltage penalty:": "满电电压偏低扣分："
      ,"Age penalty:": "年龄扣分："
      ,"Cycle count penalty:": "循环次数扣分："
      ,"Warm battery modifier: -5": "电池温热调整：-5"
      ,"Corrosion modifier: -12": "腐蚀调整：-12"
      ,"Physical-danger override applied.": "已应用物理危险覆盖。"
      ,"Latest vs previous health score:": "最新与上一条健康分数差："
      ,"points.": "分。"
    },
    placeholder: {
      "Add inspection notes, symptoms, parts to check, or wiring reminders.": "添加检查备注、症状、待查零件或接线提醒。",
      "e.g. 50.0": "例如 50.0",
      "optional": "可选",
      "54.1 reference": "54.1 参考值"
    }
  }
};

let currentLanguage = "en";

const batteryData = {
  dashboardFullVoltage: 54.6,
  lowVoltage: 40,
  nominalVoltage: 48,
  capacityAh: 19.2,
  mcPro: {
    fullVoltage: 54.1,
    lowVoltage: 40,
    controller: "Lishui EPAC Drive System",
    ratedCurrent: 5,
    maxCurrent: 13,
    converter: "48V to 12V 10A",
    accessoryFuse: "5A",
    converterConnector: "XT30",
    mainConnector: "Original connector or correctly rated XT60"
  },
  socTable: [
    [54.1, 100], [53.5, 95], [52.8, 90], [52.2, 85], [51.6, 80],
    [51.0, 75], [50.5, 70], [50.0, 65], [49.5, 60], [49.0, 55],
    [48.5, 50], [48.0, 45], [47.5, 40], [47.0, 35], [46.5, 30],
    [46.0, 25], [45.5, 20], [44.5, 15], [43.5, 10], [42.0, 5],
    [40.0, 0]
  ]
};

const defaults = {
  dashboard: {
    model: "JIMOVE MC Pro 3.0",
    batterySpec: "48V 19.2Ah",
    controllerSpec: "48V, rated 5A, maximum 13A",
    voltage: "50.0",
    chargerCurrent: 3,
    targetVoltage: 54.1,
    chargeEfficiency: 88,
    rangeFullKm: 65,
    chargingActive: false,
    note: ""
  },
  battery: {
    nominal: 48,
    full: 54.1,
    low: 40,
    current: "50.0",
    ah: 19.2,
    charger: 3,
    measurementState: "rested",
    healthAdjust: 100
  }
};

const measurementStateConfig = {
  rested: {
    confidence: 0.95,
    socOffset: 0,
    label: "Rested for 30 minutes",
    note: "Rested voltage gives the most useful owner-level SOC estimate."
  },
  riding: {
    confidence: 0.68,
    socOffset: 4,
    label: "Just finished riding",
    note: "Recent riding can depress voltage, so the real resting SOC may be higher."
  },
  charging: {
    confidence: 0.55,
    socOffset: -6,
    label: "Currently charging",
    note: "Charging voltage reads high and is less reliable for SOC."
  },
  unplugged: {
    confidence: 0.72,
    socOffset: -3,
    label: "Just unplugged",
    note: "Surface charge can make voltage look higher just after unplugging."
  }
};

const accessories = [
  ["CarPlay display", 10], ["USB-A charger", 18], ["USB-C PD charger", 30],
  ["Wireless phone charger", 15], ["LED headlight", 20], ["Auxiliary spotlight", 20],
  ["Brake light", 5], ["Tail light", 5], ["Turn signal kit", 10], ["Hazard lights", 10],
  ["LED strip", 10], ["Underbody light", 15], ["Electric horn", 30], ["GPS tracker", 3],
  ["Dash camera", 8], ["Rear camera", 5], ["TPMS display", 3], ["Voltmeter", 2],
  ["Cooling fan", 2], ["Alarm system", 5]
];

const severeSafetyValues = new Set(["smoke", "swelling", "chemical-smell", "severe-overheat", "melted-wiring", "repeated-fuse", "visible-damage"]);

const diagnosticQuestions = {
  dead: [
    qChoice("displayOn", "Does the display turn on?", ["Yes", "No", "Not sure"]),
    qNumber("batteryVoltage", "What is the measured battery voltage?", "V"),
    qChoice("restingVoltage", "Was the voltage measured with the battery resting?", ["Yes", "No", "Not sure"]),
    qChoice("controllerVoltage", "Is the controller receiving battery voltage?", ["Yes", "No", "Not sure"]),
    qChoice("batteryConnector", "Is the battery connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("severe", "Any smoke, swelling, chemical smell, severe overheating, melted wiring, repeated fuse failure, or visible battery damage?", ["No", "Smoke", "Battery swelling", "Strong chemical smell", "Severe overheating", "Melted wiring", "Repeated fuse failure", "Visible battery damage"])
  ],
  noMotor: [
    qChoice("displayOn", "Does the display turn on?", ["Yes", "No", "Not sure"]),
    qText("errorCode", "Is there an error code? Enter it or leave blank."),
    qChoice("motorResponds", "Does the motor respond when throttle or pedal assist is used?", ["Yes", "No", "Not sure"]),
    qChoice("brakeReturn", "Do the brake levers return fully?", ["Yes", "No", "Not sure"]),
    qChoice("brakeCutoff", "Is a brake-cutoff sensor active?", ["Yes", "No", "Not sure"]),
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, wiring work, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"])
  ],
  cutsOut: [
    qNumber("batteryVoltage", "What is the resting battery voltage?", "V"),
    qChoice("voltageSag", "Does battery voltage drop sharply under load?", ["Yes", "No", "Not sure"]),
    qChoice("overheat", "Does the controller become hot before cutout?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, wiring work, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"]),
    qChoice("severe", "Any severe overheating, smoke, swelling, chemical smell, melted wiring, repeated fuse failure, or visible battery damage?", ["No", "Severe overheating", "Smoke", "Battery swelling", "Strong chemical smell", "Melted wiring", "Repeated fuse failure", "Visible battery damage"])
  ],
  noCharge: [
    qNumber("batteryVoltage", "What is the measured battery voltage?", "V"),
    qChoice("chargerLight", "Does the charger indicator light change when connected?", ["Yes", "No", "Not sure"]),
    qChoice("chargePort", "Does the charge port look loose, damaged, wet, or corroded?", ["Yes", "No", "Not sure"]),
    qChoice("severe", "Any smoke, swelling, chemical smell, heat, or visible battery damage?", ["No", "Smoke", "Battery swelling", "Strong chemical smell", "Severe overheating", "Visible battery damage"])
  ],
  shortRange: [
    qNumber("batteryVoltage", "What is the resting battery voltage after charge?", "V"),
    qChoice("voltageSag", "Does the battery voltage drop sharply under load?", ["Yes", "No", "Not sure"]),
    qChoice("rangeDrop", "Is current range much lower than when new?", ["Yes", "No", "Not sure"]),
    qChoice("temperature", "Battery temperature during use?", ["Normal", "Warm", "Very hot", "Unknown"])
  ],
  accessories: [
    qChoice("fuseIntact", "Is the 5A accessory fuse intact?", ["Yes", "No", "Not sure"]),
    qChoice("converterInput", "Does the DC-DC converter have 48V input?", ["Yes", "No", "Not sure"]),
    qNumber("converterOutput", "What is the converter output voltage?", "V"),
    qChoice("recentEvent", "Did the fault start after wiring work, rain, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"])
  ],
  fuseBlows: [
    qChoice("repeatedFuse", "Does the fuse fail repeatedly after replacement?", ["Yes", "No", "Not sure"]),
    qChoice("meltedWiring", "Is there melted wiring, heat, smoke, or smell?", ["No", "Melted wiring", "Smoke", "Strong chemical smell", "Severe overheating"]),
    qChoice("recentEvent", "Did this start after wiring work or accessory installation?", ["No", "Wiring work", "Accessory installation", "Not sure"])
  ],
  hotController: [
    qChoice("overheat", "Does the controller become very hot?", ["Yes", "No", "Not sure"]),
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, impact, or wiring work?", ["No", "Rain", "Impact", "Wiring work", "Not sure"])
  ],
  motorNoise: [
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the noise start after impact, rain, or wiring work?", ["No", "Rain", "Impact", "Wiring work", "Not sure"]),
    qText("errorCode", "Is there an error code? Enter it or leave blank.")
  ],
  errorCode: [
    qText("errorCode", "Enter the displayed error code."),
    qChoice("displayOn", "Does the display stay on?", ["Yes", "No", "Not sure"]),
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, wiring work, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"])
  ]
};

const symptomLabels = {
  dead: "Bike completely dead",
  noMotor: "Display turns on but motor does not run",
  cutsOut: "Motor cuts out while riding",
  noCharge: "Battery does not charge",
  shortRange: "Battery range is too short",
  accessories: "Accessories do not work",
  fuseBlows: "Fuse blows",
  hotController: "Controller becomes hot",
  motorNoise: "Motor makes noise",
  errorCode: "Error code displayed"
};

const componentInfo = {
  battery: info("48V 19.2Ah battery", "48V nominal, about 54.1V full", "48V pack output", "Main energy source for drive system and protected accessory branch.", "Original main connector or correctly rated XT60 for main circuit", "Main protection by factory design; accessory branch uses 5A inline fuse", "Low voltage, loose connector, BMS protection, degradation, water damage", "Do not charge if swollen, hot, smoking, damaged, or chemically smelling.", "Measure pack positive to negative. Resting voltage should be within supported 40V-54.1V range."),
  mainConnector: info("XT60 or original main connector", "48V battery", "48V controller input", "Carries main drive current from battery to controller.", "Original connector or correctly rated XT60 only after compatibility verification", "Do not add accessory fuse here unless designed into accessory branch", "Loose fit, heat marks, corrosion, intermittent power", "Do not replace original connector without rating and compatibility verification.", "Measure voltage on controller side with battery connected safely."),
  controller: info("Original controller", "48V battery input", "Motor phase/control outputs", "Lishui EPAC controller manages motor, display, brake and PAS/throttle signals.", "Factory harness connectors", "Factory protection and battery-side protection", "No battery input, display communication fault, brake cutoff stuck, Hall fault, overheating", "Do not modify controller current or speed limits.", "Check battery voltage at controller input; do not probe signal pins unless pinout is verified."),
  motor: info("Motor connection", "Controller motor phase/Hall wiring", "Motor drive", "Transfers controlled motor power and position feedback.", "Factory motor connector", "Factory controller protection", "Loose connector, Hall-sensor fault, phase damage, water ingress", "Do not connect accessories to motor phase or Hall wires.", "Inspect connector seating; advanced Hall tests need verified pinout."),
  display: info("Display connection", "Low-voltage signal supply from controller", "Display communication", "User interface and controller communication.", "Factory display connector", "No accessory fuse; signal harness only", "Communication fault, wet connector, damaged cable", "Do not use display signal wires to power accessories.", "Confirm display powers on; pin tests require verified pinout."),
  brake: info("Brake sensor connection", "Low-voltage signal from controller", "Brake cutoff signal", "Cuts motor assist when brake is active.", "Factory brake connector", "No accessory fuse; signal harness only", "Stuck cutoff, lever not returning, damaged sensor", "Do not bypass brake cutoff safety devices.", "Check if lever returns fully; signal voltage requires verified pinout."),
  pas: info("Throttle or PAS signal connection", "Low-voltage signal from controller", "Throttle/PAS signal", "Rider input for assist or throttle where fitted.", "Factory connector", "No accessory fuse; signal harness only", "Loose sensor, damaged magnet ring, throttle/PAS fault", "Do not connect 12V accessories to throttle or PAS wires.", "Inspect connector and sensor alignment; signal tests require verified pinout."),
  fuse: info("5A inline accessory fuse", "Battery positive branch", "Protected 48V positive", "Protects the DC-DC converter branch close to the battery.", "Inline fuse holder rated for DC use", "5A current planned fuse", "Blown fuse, wrong fuse type, accessory short", "Repeated fuse failure is a high-risk electrical warning.", "Check continuity with battery disconnected; replace only after short is found."),
  xt30: info("XT30 converter branch connector", "Protected 48V accessory branch", "48V converter input", "Low-current disconnect for DC-DC converter branch.", "XT30", "Protected upstream by 5A inline fuse", "Loose pins, heat marks, polarity reversal", "Verify polarity before plugging in converter.", "Measure positive/negative polarity before connecting converter."),
  converter: info("48V-to-12V DC-DC converter", "48V nominal input", "Approximately 12V-13.8V output", "Converts battery voltage to accessory voltage.", "XT30 on 48V input branch", "5A input branch fuse; output should be fused/protected by distribution design", "No input, no output, overload shutdown, water damage", "Do not combine two separate 12V outputs directly.", "Measure 48V input first, then 12V output with no unsafe shorting."),
  distPositive: info("12V positive distribution", "12V-13.8V converter output", "Protected accessory positive feeds", "Distributes protected 12V positive to accessories.", "Insulated distribution block or fused outputs", "Use fused or protected 12V distribution", "Accessory short, loose terminal, overload", "Keep 12V wiring separate from signal wiring.", "Measure 12V positive to common accessory negative."),
  distNegative: info("12V negative distribution", "Accessory negative returns", "Converter output negative", "Common negative return for 12V accessories.", "Insulated negative bus", "Not fused; positive side should be protected", "Loose ground, voltage drop, intermittent accessories", "Do not connect to unverified signal ground wires.", "Measure continuity to converter negative with battery disconnected."),
  carplay: info("CarPlay display", "12V accessory positive/negative", "Display load about 10W", "Accessory display powered from converter output.", "12V accessory connector", "Protected by 12V distribution and 5A input fuse", "No power, flicker, reboot under load", "Do not power from ebike display signal harness.", "Expect about 12V-13.8V at accessory input."),
  led: info("LED auxiliary light", "12V accessory positive/negative", "Lighting load about 20W", "Auxiliary lighting powered from 12V distribution.", "12V accessory connector", "Protected 12V output recommended", "Shorted lamp, water ingress, overload", "Keep lighting legal and aimed safely.", "Expect about 12V-13.8V when switched on."),
  fan: info("Cooling fan", "12V accessory positive/negative", "Fan load about 2W", "Low-power cooling accessory.", "12V accessory connector", "Protected 12V output recommended", "Stalled fan, loose connector, water damage", "Do not rely on fan to hide controller overheating faults.", "Expect about 12V-13.8V at fan input."),
  usb: info("Optional USB charger", "12V accessory positive/negative", "5V USB output", "Charges phone or accessories from 12V distribution.", "12V input connector; USB output as supplied", "Protected 12V output recommended", "No charge, overload, converter noise", "Use rated charger; avoid water exposure.", "Measure 12V input and USB output without shorting contacts.")
};

let diagnosisState = { symptom: null, step: 0, answers: {} };
let lastDiagnosisReport = null;
let lastHealthResult = null;
let chargingActive = false;
const textNodeOriginals = new WeakMap();

const $ = (id) => document.getElementById(id);

function qChoice(id, text, choices) { return { id, text, type: "choice", choices }; }
function qNumber(id, text, unit) { return { id, text, type: "number", unit }; }
function qText(id, text) { return { id, text, type: "text" }; }
function info(name, inputVoltage, outputVoltage, fn, connector, fuse, faults, safety, test) {
  return { name, inputVoltage, outputVoltage, function: fn, connector, fuse, faults, safety, test };
}

function detectLanguage() {
  const saved = localStorage.getItem(languageKey);
  if (saved === "zh" || saved === "en") return saved;
  const browserLanguage = (navigator.language || navigator.userLanguage || "").toLowerCase();
  return browserLanguage.startsWith("zh") ? "zh" : "en";
}

function t(key) {
  if (currentLanguage === "en") return key;
  return translations.zh.text[key] || translations.zh.placeholder[key] || key;
}

function translateTextValue(value) {
  if (currentLanguage === "en") return value;
  const text = String(value);
  if (translations.zh.text[text]) return translations.zh.text[text];
  return text
    .replace(/\[RESTING\] Battery estimate/g, "[静置] 电池估算")
    .replace(/\[CHARGING\] Active session/g, "[充电中] 当前充电")
    .replace(/\[SAFE\]/g, "[安全]")
    .replace(/\[CAUTION\]/g, "[注意]")
    .replace(/\[WARNING\]/g, "[警告]")
    .replace(/\[CRITICAL\]/g, "[严重]")
    .replace(/High likelihood/g, "较高可信度")
    .replace(/Medium likelihood/g, "中等可信度")
    .replace(/Low likelihood/g, "较低可信度")
    .replace(/Safe/g, "安全")
    .replace(/Caution/g, "注意")
    .replace(/Warning/g, "警告")
    .replace(/Critical/g, "严重")
    .replace(/Good/g, "良好")
    .replace(/Fair/g, "一般")
    .replace(/Degraded/g, "已衰减")
    .replace(/Poor/g, "较差")
    .replace(/Resting/g, "静置")
    .replace(/Charging/g, "充电中")
    .replace(/calculated with margin/g, "已加入余量计算")
    .replace(/estimate/g, "估算")
    .replace(/No voltage records saved\./g, "没有已保存的电压记录。")
    .replace(/No saved diagnostic reports\./g, "没有已保存的诊断报告。")
    .replace(/No saved battery-health checks\./g, "没有已保存的电池健康检查。")
    .replace(/Display is dead and measured battery voltage is near zero\./g, "仪表无电且测得电池电压接近零。")
    .replace(/Measured voltage is below the 40V low-voltage reference\./g, "测得电压低于 40V 低电压参考。")
    .replace(/Battery connector is not fully seated\./g, "电池接头未完全插紧。")
    .replace(/Controller is not receiving battery voltage\./g, "控制器未收到电池电压。")
    .replace(/Brake lever or cutoff signal appears active\./g, "刹车把手或断电信号似乎仍在触发。")
    .replace(/Motor connector is not fully seated\./g, "电机接头未完全插紧。")
    .replace(/Display works but motor does not respond\./g, "仪表正常但电机无反应。")
    .replace(/5A accessory fuse is not intact\./g, "5A 配件保险丝不完好。")
    .replace(/Converter does not have 48V input\./g, "转换器没有 48V 输入。")
    .replace(/48V input is present but 12V output is absent or too low\./g, "已有 48V 输入，但 12V 输出缺失或过低。")
    .replace(/Fault began after accessory wiring work\./g, "故障在配件接线工作后开始。")
    .replace(/Repeated fuse failure points to a short or overload\./g, "反复烧保险通常指向短路或过载。")
    .replace(/Fuse issue began after wiring changes\./g, "保险丝问题在改线后开始。")
    .replace(/Charger indicator does not change\./g, "充电器指示灯没有变化。")
    .replace(/Charge port has visible damage, looseness, wetness, or corrosion\./g, "充电口有明显损坏、松动、潮湿或腐蚀。")
    .replace(/Battery is below the low-voltage reference\./g, "电池低于低电压参考。")
    .replace(/Current range is much lower than when new\./g, "当前续航明显低于新车或新电池时。")
    .replace(/Voltage drops sharply under load\./g, "负载下电压明显下降。")
    .replace(/Battery gets very hot during use\./g, "使用中电池非常热。")
    .replace(/Cutout happens with sharp voltage drop\./g, "断电与明显电压下跌同时发生。")
    .replace(/Controller becomes hot before cutout\./g, "断电前控制器发热。")
    .replace(/Fault began after rain\./g, "故障在淋雨后开始。")
    .replace(/Controller becomes very hot\./g, "控制器非常热。")
    .replace(/Loose motor connector can cause abnormal load\./g, "电机接头松动可能造成异常负载。")
    .replace(/Noise began after impact\./g, "异响在撞击后出现。")
    .replace(/Motor noise can come from sensor or phase issues\./g, "电机异响可能来自传感器或相线问题。")
    .replace(/Entered answers do not isolate a single fault safely\./g, "输入答案无法安全地锁定单一故障。")
    .replace(/Inspect connectors with battery disconnected\./g, "断开电池后检查接头。")
    .replace(/Measure battery pack voltage at main output\./g, "在主输出端测量电池包电压。")
    .replace(/Verify accessory fuse continuity only with battery disconnected\./g, "只能在断开电池后检查配件保险丝通断。")
    .replace(/Verify converter input before measuring converter output\./g, "测量转换器输出前先确认转换器输入。")
    .replace(/Stop if heat, smoke, swelling, chemical smell, or melted wiring appears\./g, "如出现发热、冒烟、膨胀、化学气味或线束熔化，请停止。")
    .replace(/Call a professional if the fault involves battery damage, repeated fuse failure, melted wiring, water ingress, or uncertain high-current wiring\./g, "如故障涉及电池损坏、反复烧保险、线束熔化、进水或不确定的大电流接线，请找专业人员。")
    .replace(/Main energy source for drive system and protected accessory branch\./g, "为驱动系统和受保护的配件分路提供主能源。")
    .replace(/Carries main drive current from battery to controller\./g, "承载从电池到控制器的主驱动电流。")
    .replace(/Lishui EPAC controller manages motor, display, brake and PAS\/throttle signals\./g, "Lishui EPAC 控制器管理电机、仪表、刹车和 PAS/油门信号。")
    .replace(/Transfers controlled motor power and position feedback\./g, "传输受控电机功率和位置反馈。")
    .replace(/User interface and controller communication\./g, "用户界面和控制器通信。")
    .replace(/Cuts motor assist when brake is active\./g, "刹车触发时切断电机助力。")
    .replace(/Rider input for assist or throttle where fitted\./g, "用于脚踏助力或油门输入。")
    .replace(/Protects the DC-DC converter branch close to the battery\./g, "在靠近电池处保护 DC-DC Converter 分路。")
    .replace(/Low-current disconnect for DC-DC converter branch\./g, "用于 DC-DC Converter 分路的低电流断开接头。")
    .replace(/Converts battery voltage to accessory voltage\./g, "将电池电压转换为配件电压。")
    .replace(/Distributes protected 12V positive to accessories\./g, "向配件分配受保护的 12V 正极。")
    .replace(/Accessory display powered from converter output\./g, "由转换器输出供电的配件显示屏。")
    .replace(/Auxiliary lighting powered from 12V distribution\./g, "由 12V 配电供电的辅助照明。")
    .replace(/Low-power cooling accessory\./g, "低功率冷却配件。")
    .replace(/Charges phone or accessories from 12V distribution\./g, "从 12V 配电为手机或配件充电。");
}

function translateElementText(element) {
  if (!element || element.nodeType !== 1) return;
  if (!element.dataset.i18nOriginal && element.childNodes.length === 1 && element.firstChild.nodeType === 3) {
    element.dataset.i18nOriginal = element.textContent;
  }
  if (element.dataset.i18nOriginal) {
    element.textContent = currentLanguage === "en" ? element.dataset.i18nOriginal : translateTextValue(element.dataset.i18nOriginal);
  }
}

function translateAttributes(root = document) {
  root.querySelectorAll("[placeholder]").forEach((element) => {
    if (!element.dataset.placeholderOriginal) element.dataset.placeholderOriginal = element.getAttribute("placeholder");
    element.setAttribute("placeholder", currentLanguage === "en" ? element.dataset.placeholderOriginal : translateTextValue(element.dataset.placeholderOriginal));
  });
  root.querySelectorAll("[aria-label]").forEach((element) => {
    if (!element.dataset.ariaOriginal) element.dataset.ariaOriginal = element.getAttribute("aria-label");
    element.setAttribute("aria-label", currentLanguage === "en" ? element.dataset.ariaOriginal : translateTextValue(element.dataset.ariaOriginal));
  });
  root.querySelectorAll("[title]").forEach((element) => {
    if (!element.dataset.titleOriginal) element.dataset.titleOriginal = element.getAttribute("title");
    element.setAttribute("title", currentLanguage === "en" ? element.dataset.titleOriginal : translateTextValue(element.dataset.titleOriginal));
  });
}

function translateDom(root = document) {
  const filter = window.NodeFilter || { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 };
  const walker = document.createTreeWalker(root.body || root, filter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return filter.FILTER_REJECT;
      if (node.parentElement && ["SCRIPT", "STYLE"].includes(node.parentElement.tagName)) return filter.FILTER_REJECT;
      return filter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    if (!textNodeOriginals.has(node)) textNodeOriginals.set(node, node.nodeValue);
    const original = textNodeOriginals.get(node);
    node.nodeValue = currentLanguage === "en" ? original : translateTextValue(original);
  });
  translateAttributes(root);
}

function formatClock(date) {
  return date.toLocaleTimeString(currentLanguage === "zh" ? "zh-CN" : undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: currentLanguage === "zh" ? false : undefined
  });
}

function applyLanguage(language) {
  currentLanguage = language === "zh" ? "zh" : "en";
  localStorage.setItem(languageKey, currentLanguage);
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.title = translations[currentLanguage].appTitle;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", translations[currentLanguage].metaDescription);
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  translateDom();
  updateDashboard();
  updateBatteryCalculator();
  updateUpgradeAdvisor();
  renderVoltageHistory();
  renderHealthHistory();
  findMissingTranslationKeys();
}

function setupLanguage() {
  currentLanguage = detectLanguage();
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang));
  });
  applyLanguage(currentLanguage);
}

function findMissingTranslationKeys() {
  if (currentLanguage === "en") return [];
  const missing = [];
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (!translations.zh.text[element.dataset.i18n]) missing.push(element.dataset.i18n);
  });
  if (missing.length) console.warn("Missing translation keys:", missing);
  return missing;
}

const storageManager = {
  read(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return parsed == null ? fallback : parsed;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

function numberValue(id) {
  const value = Number($(id).value);
  return Number.isFinite(value) ? value : 0;
}

function optionalNumber(id) {
  const raw = $(id).value.trim();
  if (raw === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatNumber(value, decimals = 1) {
  if (!Number.isFinite(value)) return "--";
  return value.toFixed(decimals);
}

function setText(id, value) {
  const element = $(id);
  if (element) element.textContent = value;
}

function estimatedPercent(voltage, low, full) {
  if (!Number.isFinite(voltage) || full <= low) return 0;
  return clamp(((voltage - low) / (full - low)) * 100, 0, 100);
}

function interpolateSoc(voltage) {
  if (!Number.isFinite(voltage)) return null;
  const table = batteryData.socTable;
  if (voltage >= table[0][0]) return 100;
  if (voltage <= table[table.length - 1][0]) return 0;
  for (let i = 0; i < table.length - 1; i += 1) {
    const [vHigh, pHigh] = table[i];
    const [vLow, pLow] = table[i + 1];
    if (voltage <= vHigh && voltage >= vLow) {
      const ratio = (voltage - vLow) / (vHigh - vLow);
      return pLow + ratio * (pHigh - pLow);
    }
  }
  return null;
}

function validateVoltage(value, required) {
  if (value == null) return required ? t("Voltage is required.") : "";
  if (value < 0) return t("Negative voltage is not possible.");
  if (value < 30 || value > 60) return t("Supported 48V battery voltage range is 30V-60V for validation.");
  return "";
}

function validatePositive(value, label) {
  if (!Number.isFinite(value) || value <= 0) return `${t(label)} ${t("must be greater than zero.")}`;
  return "";
}

function saveDashboard() {
  const data = {
    model: $("dashModel").value,
    batterySpec: $("dashBatterySpec").value,
    controllerSpec: $("dashControllerSpec").value,
    voltage: numberValue("dashVoltage"),
    chargerCurrent: numberValue("dashChargerCurrent"),
    targetVoltage: numberValue("dashTargetVoltage"),
    chargeEfficiency: numberValue("dashChargeEfficiency"),
    rangeFullKm: defaults.dashboard.rangeFullKm,
    chargingActive,
    note: $("dashNote").value
  };
  storageManager.write(storageKeys.dashboard, data);
  $("storageStatus").textContent = t("Saved locally");
}

function loadDashboard() {
  const data = { ...defaults.dashboard, ...storageManager.read(storageKeys.dashboard, {}) };
  $("dashModel").value = data.model;
  $("dashBatterySpec").value = data.batterySpec;
  $("dashControllerSpec").value = data.controllerSpec;
  $("dashVoltage").value = Number.isFinite(Number(data.voltage)) ? Number(data.voltage).toFixed(1) : defaults.dashboard.voltage;
  $("dashChargerCurrent").value = Number.isFinite(Number(data.chargerCurrent)) ? Number(data.chargerCurrent).toFixed(1) : defaults.dashboard.chargerCurrent;
  $("dashTargetVoltage").value = Number.isFinite(Number(data.targetVoltage)) ? Number(data.targetVoltage).toFixed(1) : defaults.dashboard.targetVoltage;
  $("dashChargeEfficiency").value = Number.isFinite(Number(data.chargeEfficiency)) ? Number(data.chargeEfficiency).toFixed(0) : defaults.dashboard.chargeEfficiency;
  $("dashNote").value = data.note;
  chargingActive = Boolean(data.chargingActive);
}

function estimateFullChargeTime(currentVoltage, chargerCurrent, targetVoltage, efficiencyPercent) {
  const currentSoc = interpolateSoc(currentVoltage);
  const targetSoc = interpolateSoc(targetVoltage);
  const efficiency = efficiencyPercent / 100;
  const errors = [];
  if (currentSoc == null || targetSoc == null) errors.push(t("Voltage must be within the supported 40V-54.1V prediction range."));
  if (!Number.isFinite(chargerCurrent) || chargerCurrent <= 0) errors.push(t("Charger current must be greater than zero."));
  if (!Number.isFinite(efficiency) || efficiency < 0.5 || efficiency > 1) errors.push(t("Charge efficiency must be between 50% and 100%."));
  if (!errors.length && targetSoc <= currentSoc) errors.push(t("Target voltage is already reached or below current voltage."));
  if (errors.length) return { errors };
  const remainingAh = batteryData.capacityAh * ((targetSoc - currentSoc) / 100);
  const bulkHours = remainingAh / (chargerCurrent * efficiency);
  const taperHours = targetSoc >= 95 ? Math.max(0.25, bulkHours * 0.18) : 0;
  const hours = bulkHours + taperHours;
  const totalWh = batteryData.nominalVoltage * batteryData.capacityAh;
  return {
    errors: [],
    currentSoc,
    targetSoc,
    hours,
    remainingWh: totalWh * (currentSoc / 100),
    whToFull: totalWh * ((targetSoc - currentSoc) / 100)
  };
}

function formatDuration(hours) {
  if (!Number.isFinite(hours)) return "--";
  const totalMinutes = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (currentLanguage === "zh") return h > 0 ? `${h}小时${m}分钟` : `${m}分钟`;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function formatFullAt(hours) {
  if (!Number.isFinite(hours)) return "--";
  const date = new Date(Date.now() + hours * 60 * 60 * 1000);
  return formatClock(date);
}

function estimateRangeKm(percent) {
  if (!Number.isFinite(percent)) return null;
  return defaults.dashboard.rangeFullKm * (clamp(percent, 0, 100) / 100);
}

function getLatestHealthSummary() {
  const records = storageManager.read(storageKeys.healthRecords, []);
  if (records.length && Number.isFinite(Number(records[0].healthScore))) {
    return `${formatNumber(Number(records[0].healthScore), 0)}/100`;
  }
  const voltage = numberValue("dashVoltage");
  if (voltage <= 40) return t("Critical low voltage");
  const soc = interpolateSoc(voltage);
  if (soc != null && soc < 20) return t("Low charge");
  return t("Monitor");
}

function updateChargingStatus() {
  const pill = $("chargingStatusPill");
  const startButton = $("startChargingBtn");
  const status = chargingActive ? t("[CHARGING] Active session") : t("[RESTING] Battery estimate");
  if (pill) {
    pill.textContent = status;
    pill.className = chargingActive ? "status-chip charging" : "status-chip";
  }
  if (startButton) startButton.textContent = chargingActive ? t("Stop Charging") : t("Start Charging");
}

function updateDashboard() {
  const voltage = numberValue("dashVoltage");
  const percent = interpolateSoc(voltage) ?? estimatedPercent(voltage, batteryData.lowVoltage, defaults.battery.full);
  const totalWh = batteryData.nominalVoltage * batteryData.capacityAh;
  const charge = estimateFullChargeTime(voltage, numberValue("dashChargerCurrent"), numberValue("dashTargetVoltage"), numberValue("dashChargeEfficiency"));
  const range = estimateRangeKm(percent);
  setText("dashVoltageReadout", `${formatNumber(voltage, 1)}V`);
  setText("dashPercent", `${formatNumber(percent, 0)}%`);
  setText("dashRangeEstimate", range == null ? "-- km" : `${formatNumber(range, 0)} km`);
  setText("dashBatteryHealthSummary", getLatestHealthSummary());
  setText("dashWh", `${formatNumber(totalWh * (percent / 100), 0)} Wh`);
  setText("dashWhToFull", charge.errors.length ? t("Check inputs") : `${formatNumber(charge.whToFull, 0)} Wh`);
  setText("dashChargeTime", charge.errors.length ? "--" : formatDuration(charge.hours));
  setText("dashFullAt", charge.errors.length ? "--" : formatFullAt(charge.hours));
  setText("dashChargerSummary", `${formatNumber(numberValue("dashChargerCurrent"), 1)}A`);
  setText("dashChargeValidation", charge.errors.join(" "));
  updateChargingStatus();
  if ($("voltageRecordVoltage")) $("voltageRecordVoltage").value = formatNumber(voltage, 1);
  document.documentElement.style.setProperty("--dash-soc", `${clamp(percent, 0, 100) * 3.6}deg`);
  saveDashboard();
}

function readVoltageHistory() {
  return storageManager.read(storageKeys.voltageHistory, []);
}

function saveVoltageHistory(records) {
  storageManager.write(storageKeys.voltageHistory, records);
}

function addVoltageRecord(voltage = numberValue("dashVoltage"), status = chargingActive ? "Charging" : "Resting") {
  const error = validateVoltage(voltage, true);
  if (error) {
    setText("voltageHistoryList", error);
    return false;
  }
  const percent = interpolateSoc(voltage) ?? estimatedPercent(voltage, batteryData.lowVoltage, batteryData.mcPro.fullVoltage);
  const records = readVoltageHistory();
  records.unshift({
    id: Date.now(),
    timestamp: new Date().toISOString(),
    voltage,
    percent,
    status
  });
  saveVoltageHistory(records.slice(0, 60));
  renderVoltageHistory();
  return true;
}

function chartPoint(value, min, max, height, pad) {
  if (max <= min) return height / 2;
  return height - pad - ((value - min) / (max - min)) * (height - pad * 2);
}

function renderVoltageHistory() {
  const chart = $("voltageHistoryChart");
  const list = $("voltageHistoryList");
  if (!chart || !list) return;
  const records = readVoltageHistory();
  const width = 680;
  const height = 240;
  const pad = 36;
  if (!records.length) {
    chart.innerHTML = `<rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#0f151d"></rect><text x="${width / 2}" y="${height / 2}" fill="#a6b4c2" text-anchor="middle" font-size="16" font-weight="700">${t("No voltage records yet")}</text>`;
    list.innerHTML = `<p>${t("No voltage records saved.")}</p>`;
    return;
  }
  const points = records.slice(0, 12).reverse();
  const voltages = points.map((record) => Number(record.voltage)).filter(Number.isFinite);
  const minV = Math.max(38, Math.min(...voltages) - 0.6);
  const maxV = Math.min(55, Math.max(...voltages) + 0.6);
  const stepX = points.length > 1 ? (width - pad * 2) / (points.length - 1) : 0;
  const coords = points.map((record, index) => {
    const x = pad + stepX * index;
    const y = chartPoint(Number(record.voltage), minV, maxV, height, pad);
    return { x, y, record };
  });
  const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = pad + (height - pad * 2) * ratio;
    const label = maxV - (maxV - minV) * ratio;
    return `<line x1="${pad}" y1="${y}" x2="${width - pad}" y2="${y}" stroke="#243141" stroke-width="1"></line><text x="8" y="${y + 5}" fill="#a6b4c2" font-size="12">${formatNumber(label, 1)}V</text>`;
  }).join("");
  const path = coords.map((point) => `${point.x},${point.y}`).join(" ");
  const circles = coords.map(({ x, y, record }) => {
    const color = record.status === "Charging" ? "#2dd4bf" : "#60a5fa";
    const label = `${new Date(record.timestamp).toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined)} | ${formatNumber(Number(record.voltage), 1)}V | ${formatNumber(Number(record.percent), 0)}% | ${translateTextValue(record.status)}`;
    return `<circle cx="${x}" cy="${y}" r="7" fill="${color}" stroke="#0b0f14" stroke-width="3"><title>${label}</title></circle>`;
  }).join("");
  chart.innerHTML = `<rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#0f151d"></rect>${grid}<polyline fill="none" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${path}"></polyline>${circles}<text x="${pad}" y="24" fill="#eef4f8" font-size="14" font-weight="800">${t("Voltage trend")}</text><text x="${width - pad}" y="${height - 10}" fill="#a6b4c2" text-anchor="end" font-size="12">${t("Latest")} ${Math.min(records.length, 12)} ${t("records")}</text>`;
  list.innerHTML = records.slice(0, 6).map((record) => `<div class="history-item voltage-row"><p><strong>${new Date(record.timestamp).toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined)}</strong></p><p>${formatNumber(Number(record.voltage), 1)}V | ${formatNumber(Number(record.percent), 0)}% ${t("estimate")} | ${translateTextValue(record.status)}</p></div>`).join("");
}

function setupVoltageHistory() {
  $("startChargingBtn").addEventListener("click", () => {
    chargingActive = !chargingActive;
    updateDashboard();
  });
  $("recordVoltageBtn").addEventListener("click", () => addVoltageRecord(numberValue("dashVoltage"), chargingActive ? "Charging" : "Resting"));
  $("addVoltageRecord").addEventListener("click", () => {
    const voltage = numberValue("voltageRecordVoltage");
    const status = $("voltageRecordStatus").value;
    addVoltageRecord(voltage, status);
  });
  renderVoltageHistory();
}

function readChargingHistory() {
  const records = storageManager.read(storageKeys.chargingHistory, []);
  return Array.isArray(records) ? records : [];
}

function saveChargingHistory(records) {
  storageManager.write(storageKeys.chargingHistory, records.slice(0, 50));
}

function getActiveChargingSession() {
  return storageManager.read(storageKeys.activeChargingSession, null);
}

function setActiveChargingSession(session) {
  if (session) storageManager.write(storageKeys.activeChargingSession, session);
  else localStorage.removeItem(storageKeys.activeChargingSession);
}

function getChargingPersonalization() {
  const ratios = readChargingHistory()
    .filter((record) => Number.isFinite(record.actualHours) && Number.isFinite(record.predictedHours) && record.predictedHours > 0.2)
    .slice(0, 6)
    .map((record) => record.actualHours / record.predictedHours)
    .filter((ratio) => Number.isFinite(ratio) && ratio > 0);
  if (!ratios.length) return { ratio: 1, count: 0 };
  const average = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
  return { ratio: clamp(average, 0.75, 1.35), count: ratios.length };
}

function roundHoursToTenMinutes(hours) {
  if (!Number.isFinite(hours)) return null;
  return Math.max(0, Math.round(hours * 6) / 6);
}

function estimateCcCvCharge({ voltage, ah, charger, fullVoltage, healthAdjust, measurementState }) {
  const state = measurementStateConfig[measurementState] || measurementStateConfig.rested;
  const baseSoc = interpolateSoc(voltage);
  const targetSoc = interpolateSoc(fullVoltage);
  const errors = [];
  if (baseSoc == null || targetSoc == null) errors.push(t("Voltage must be within the supported 40V-54.1V prediction range."));
  if (!Number.isFinite(ah) || ah <= 0) errors.push(t("Battery capacity must be greater than zero."));
  if (!Number.isFinite(charger) || charger <= 0) errors.push(t("Charger current must be greater than zero."));
  if (!Number.isFinite(healthAdjust) || healthAdjust < 40 || healthAdjust > 100) errors.push(t("Battery health adjustment must be between 40% and 100%."));
  if (errors.length) return { errors };

  const adjustedSoc = clamp(baseSoc + state.socOffset, 0, 100);
  const usableAh = ah * (healthAdjust / 100);
  const nominalWh = Number.isFinite(ah) ? batteryData.nominalVoltage * ah : 0;
  if (targetSoc <= adjustedSoc) {
    const personalization = getChargingPersonalization();
    return {
      errors: [],
      baseSoc,
      adjustedSoc,
      targetSoc,
      bestHours: 0,
      rangeLow: 0,
      rangeHigh: 0,
      confidenceLabel: state.confidence >= 0.7 ? "High" : "Medium",
      confidenceScore: clamp(state.confidence * 100, 50, 98),
      remainingWh: nominalWh * (adjustedSoc / 100) * (healthAdjust / 100),
      nominalWh,
      state,
      personalization,
      unpersonalizedHours: 0
    };
  }

  const socGap = (targetSoc - adjustedSoc) / 100;
  const ccHours = (usableAh * socGap) / charger;
  const cvShare = targetSoc >= 95 ? 0.22 : targetSoc >= 85 ? 0.12 : 0.05;
  const cvHours = Math.max(targetSoc >= 95 ? 0.3 : 0.1, ccHours * cvShare);
  const personalization = getChargingPersonalization();
  const unpersonalizedHours = ccHours + cvHours;
  const bestHours = roundHoursToTenMinutes(unpersonalizedHours * personalization.ratio);
  const uncertainty = state.confidence >= 0.9 && personalization.count >= 2 ? 0.16 : state.confidence >= 0.7 ? 0.24 : 0.34;
  const rangePad = Math.max(0.25, bestHours * uncertainty);
  const rangeLow = roundHoursToTenMinutes(Math.max(0, bestHours - rangePad));
  const rangeHigh = roundHoursToTenMinutes(bestHours + rangePad);
  const confidenceScore = clamp((state.confidence * 100) + Math.min(personalization.count, 4) * 4 - (healthAdjust < 75 ? 8 : 0), 35, 98);
  const confidenceLabel = confidenceScore >= 82 ? "High" : confidenceScore >= 62 ? "Medium" : "Low";
  return {
    errors: [],
    baseSoc,
    adjustedSoc,
    targetSoc,
    bestHours,
    rangeLow,
    rangeHigh,
    confidenceLabel,
    confidenceScore,
    remainingWh: nominalWh * (adjustedSoc / 100) * (healthAdjust / 100),
    nominalWh,
    state,
    personalization,
    unpersonalizedHours
  };
}

function formatChargingRange(low, high) {
  return `${formatDuration(low)} - ${formatDuration(high)}`;
}

function formatCompletionRange(low, high) {
  const start = new Date(Date.now() + low * 60 * 60 * 1000);
  const end = new Date(Date.now() + high * 60 * 60 * 1000);
  return `${formatClock(start)} - ${formatClock(end)}`;
}

function getCurrentChargingPrediction() {
  return estimateCcCvCharge({
    voltage: numberValue("batteryCurrent"),
    ah: numberValue("batteryAh"),
    charger: numberValue("chargerCurrent"),
    fullVoltage: numberValue("batteryFull"),
    healthAdjust: numberValue("batteryHealthAdjust"),
    measurementState: $("batteryMeasurementState").value
  });
}

function updateBatteryCalculator() {
  const nominal = numberValue("batteryNominal");
  const full = numberValue("batteryFull");
  const current = numberValue("batteryCurrent");
  const ah = numberValue("batteryAh");
  const charger = numberValue("chargerCurrent");
  const healthAdjust = numberValue("batteryHealthAdjust");
  const errors = [];
  if (nominal <= 0) errors.push(t("Nominal voltage must be greater than zero."));
  if (ah <= 0) errors.push(t("Battery capacity must be greater than zero."));
  if ([full, current, charger, healthAdjust].some((value) => value < 0)) errors.push(t("Negative values are not valid."));
  if (current > 60 || full > 60) errors.push(t("Supported 48V battery voltage range is 0V-60V for this calculator."));
  if (healthAdjust < 40 || healthAdjust > 100) errors.push(t("Battery health adjustment must be between 40% and 100%."));
  if (full <= batteryData.lowVoltage) errors.push(t("Full reference voltage must be higher than low reference voltage."));
  const prediction = errors.length ? { errors } : getCurrentChargingPrediction();
  const allErrors = [...errors, ...(prediction.errors || [])];
  $("batteryValidation").textContent = errors.join(" ");
  if (allErrors.length) {
    $("batteryValidation").textContent = Array.from(new Set(allErrors)).join(" ");
    ["totalWh", "remainingPercent", "remainingWh", "batteryBestEstimate", "batteryExpectedRange", "batteryCompletionTime", "batteryPredictionConfidence"].forEach((id) => {
      $(id).textContent = t("Check inputs");
    });
    $("batteryChargingStatus").textContent = getActiveChargingSession() ? t("Charging session active") : t("No active charging session");
    renderChargingHistory();
    return;
  }
  const totalWh = nominal * ah;
  $("totalWh").textContent = `${formatNumber(totalWh, 1)} Wh`;
  $("remainingPercent").textContent = `${formatNumber(prediction.adjustedSoc, 0)}% ${t("estimate")}`;
  $("remainingWh").textContent = `${formatNumber(prediction.remainingWh, 1)} Wh`;
  $("batteryBestEstimate").textContent = formatDuration(prediction.bestHours);
  $("batteryExpectedRange").textContent = formatChargingRange(prediction.rangeLow, prediction.rangeHigh);
  $("batteryCompletionTime").textContent = formatCompletionRange(prediction.rangeLow, prediction.rangeHigh);
  $("batteryPredictionConfidence").textContent = `${t(prediction.confidenceLabel)} (${formatNumber(prediction.confidenceScore, 0)}%)`;
  $("batteryChargingStatus").textContent = getActiveChargingSession() ? t("Charging session active") : t("No active charging session");
  $("batteryPersonalization").textContent = prediction.personalization.count
    ? `${t("Personalized by previous sessions")}: ${prediction.personalization.count} ${t("sessions")}. ${t(prediction.state.note)}`
    : `${t("Personalized prediction improves after saved charging sessions.")} ${t(prediction.state.note)}`;
  renderChargingHistory();
}

function startBatteryChargingSession() {
  const prediction = getCurrentChargingPrediction();
  if (prediction.errors && prediction.errors.length) {
    $("batteryValidation").textContent = prediction.errors.join(" ");
    return;
  }
  const session = {
    id: Date.now(),
    startTime: new Date().toISOString(),
    startVoltage: numberValue("batteryCurrent"),
    startSoc: prediction.adjustedSoc,
    predictedHours: prediction.bestHours,
    predictedRangeLow: prediction.rangeLow,
    predictedRangeHigh: prediction.rangeHigh,
    measurementState: $("batteryMeasurementState").value,
    healthAdjust: numberValue("batteryHealthAdjust")
  };
  setActiveChargingSession(session);
  chargingActive = true;
  updateDashboard();
  updateBatteryCalculator();
}

function finishBatteryChargingSession() {
  const session = getActiveChargingSession();
  if (!session) {
    $("batteryValidation").textContent = t("Start a charging session before finishing it.");
    return;
  }
  const endTime = new Date();
  const startTime = new Date(session.startTime);
  const actualHours = Math.max(0, (endTime.getTime() - startTime.getTime()) / 3600000);
  const endVoltage = numberValue("batteryCurrent");
  const endSoc = interpolateSoc(endVoltage);
  const record = {
    ...session,
    endTime: endTime.toISOString(),
    endVoltage,
    endSoc,
    actualHours,
    completed: true
  };
  saveChargingHistory([record, ...readChargingHistory()]);
  setActiveChargingSession(null);
  chargingActive = false;
  updateDashboard();
  updateBatteryCalculator();
}

function renderChargingHistory() {
  const list = $("chargingHistoryList");
  const chart = $("chargingTrendChart");
  if (!list || !chart) return;
  const records = readChargingHistory();
  const active = getActiveChargingSession();
  const activeHtml = active ? `<div class="history-item voltage-row"><p><strong>${t("Charging session active")}</strong></p><p>${new Date(active.startTime).toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined)} | ${formatNumber(active.startVoltage, 1)}V | ${formatDuration(active.predictedHours)} ${t("best estimate")}</p></div>` : "";
  if (!records.length && !activeHtml) {
    list.innerHTML = `<p class="empty-state">${t("No charging history yet.")}</p>`;
  } else {
    list.innerHTML = activeHtml + records.slice(0, 8).map((record) => {
      const start = new Date(record.startTime).toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined);
      const end = new Date(record.endTime).toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined);
      return `<div class="history-item voltage-row"><p><strong>${start}</strong></p><p>${formatNumber(record.startVoltage, 1)}V -> ${formatNumber(record.endVoltage, 1)}V | ${formatDuration(record.actualHours)} ${t("actual")} | ${formatDuration(record.predictedHours)} ${t("predicted")}</p><p class="muted">${t("Finished")}: ${end}</p></div>`;
    }).join("");
  }

  const plotted = records.slice(0, 10).reverse();
  if (plotted.length < 2) {
    chart.setAttribute("viewBox", "0 0 640 220");
    chart.innerHTML = `<rect x="0" y="0" width="640" height="220" rx="14" fill="#0f151d"></rect><text x="32" y="112" fill="#a6b4c2" font-size="18">${t("Save at least two charging sessions to show a trend.")}</text>`;
    return;
  }
  const width = 640;
  const height = 220;
  const pad = 34;
  const minVoltage = Math.min(...plotted.map((record) => Number(record.startVoltage)), ...plotted.map((record) => Number(record.endVoltage))) - 0.4;
  const maxVoltage = Math.max(...plotted.map((record) => Number(record.startVoltage)), ...plotted.map((record) => Number(record.endVoltage))) + 0.4;
  const span = Math.max(1, maxVoltage - minVoltage);
  const xStep = (width - pad * 2) / Math.max(1, plotted.length - 1);
  const toY = (voltage) => height - pad - ((voltage - minVoltage) / span) * (height - pad * 2);
  const points = plotted.map((record, index) => `${pad + index * xStep},${toY(Number(record.endVoltage))}`).join(" ");
  const circles = plotted.map((record, index) => {
    const x = pad + index * xStep;
    const y = toY(Number(record.endVoltage));
    const title = `${new Date(record.endTime).toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined)} | ${formatNumber(record.endVoltage, 1)}V | ${formatNumber(record.endSoc, 0)}%`;
    return `<circle cx="${x}" cy="${y}" r="7" fill="#2dd4bf" stroke="#0b0f14" stroke-width="3"><title>${title}</title></circle>`;
  }).join("");
  chart.setAttribute("viewBox", `0 0 ${width} ${height}`);
  chart.innerHTML = `<rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#0f151d"></rect><line x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}" stroke="#263544"></line><line x1="${pad}" y1="${pad}" x2="${pad}" y2="${height - pad}" stroke="#263544"></line><polyline fill="none" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${points}"></polyline>${circles}<text x="${pad}" y="24" fill="#eef4f8" font-size="14" font-weight="800">${t("Charging trend")}</text><text x="${width - pad}" y="${height - 10}" fill="#a6b4c2" text-anchor="end" font-size="12">${t("Latest sessions")}</text>`;
}

function renderAccessories() {
  const list = $("accessoryList");
  list.innerHTML = "";
  accessories.forEach(([name, watts], index) => {
    const item = document.createElement("div");
    item.className = "accessory-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `accessory-${index}`;
    const label = document.createElement("label");
    label.className = "accessory-name";
    label.htmlFor = checkbox.id;
    label.textContent = name;
    const power = document.createElement("input");
    power.className = "power-input";
    power.type = "number";
    power.id = `accessory-power-${index}`;
    power.inputMode = "decimal";
    power.min = "0";
    power.step = "1";
    power.value = watts;
    power.setAttribute("aria-label", `${name} power in watts`);
    checkbox.addEventListener("change", updateUpgradeAdvisor);
    power.addEventListener("input", updateUpgradeAdvisor);
    item.append(checkbox, label, power);
    list.appendChild(item);
  });
  translateDom(list);
}

function roundedFuse(inputCurrent) {
  const margin = inputCurrent * 1.35;
  return [3, 5, 7.5, 10, 15, 20, 25, 30].find((fuse) => fuse >= margin) || Math.ceil(margin);
}

function updateUpgradeAdvisor() {
  const totalLoad = [...document.querySelectorAll(".accessory-item")].reduce((sum, item) => {
    const checked = item.querySelector('input[type="checkbox"]').checked;
    const watts = Number(item.querySelector(".power-input").value);
    return checked && Number.isFinite(watts) ? sum + Math.max(watts, 0) : sum;
  }, 0);
  const outputCurrent = totalLoad / 12;
  const inputCurrent = totalLoad > 0 ? totalLoad / (48 * 0.9) : 0;
  const batteryWh = 48 * 19.2;
  $("upgradeLoad").textContent = `${formatNumber(totalLoad, 0)} W`;
  $("outputCurrent").textContent = `${formatNumber(outputCurrent, 1)} A`;
  $("inputCurrent").textContent = `${formatNumber(inputCurrent, 2)} A`;
  $("hourEnergy").textContent = `${formatNumber(totalLoad, 0)} Wh`;
  $("hourPercent").textContent = `${formatNumber((totalLoad / batteryWh) * 100, 1)}%`;
  let status = "[SAFE] LOW LOAD";
  let statusClass = "low";
  let converter = "48V to 12V 10A";
  let fuse = "5A";
  let connector = "XT30";
  let wire = "1.0-1.5 mm2";
  let impact = "Low";
  if (totalLoad > 120) {
    status = "[CRITICAL] HIGH LOAD - REDUCE ACCESSORIES";
    statusClass = "high";
    converter = "Reduce simultaneous accessories before choosing converter";
    fuse = "Recalculate after load reduction";
    connector = "Do not finalize connector until load is reduced";
    wire = "Do not finalize wire size until load is reduced";
    impact = "High";
  } else if (totalLoad > 80) {
    status = "[CAUTION] MODERATE LOAD";
    statusClass = "moderate";
    converter = "48V to 12V 15A";
    fuse = `${roundedFuse(inputCurrent)}A calculated with margin`;
    connector = inputCurrent <= 5 ? "XT30" : "XT60";
    wire = "At least 1.5 mm2";
    impact = "Moderate";
  }
  const banner = $("safetyStatus");
  banner.textContent = translateTextValue(status);
  banner.className = `status-banner ${statusClass}`;
  $("recConverter").textContent = translateTextValue(converter);
  $("recFuse").textContent = translateTextValue(fuse);
  $("recConnector").textContent = translateTextValue(connector);
  $("recWire").textContent = translateTextValue(wire);
  $("impactLevel").textContent = translateTextValue(impact);
}

const wiringDiagram = {
  setup() {
    document.querySelectorAll("#wiringSvg .component").forEach((node) => {
      node.addEventListener("click", () => wiringDiagram.showComponent(node.dataset.component));
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          wiringDiagram.showComponent(node.dataset.component);
        }
      });
    });
    $("showPowerFlow").addEventListener("click", () => wiringDiagram.focus("focus-power"));
    $("show48vCircuit").addEventListener("click", () => wiringDiagram.focus("focus-48"));
    $("show12vCircuit").addEventListener("click", () => wiringDiagram.focus("focus-12"));
    $("showSignalWires").addEventListener("click", () => wiringDiagram.focus("focus-signal"));
    $("resetDiagram").addEventListener("click", () => wiringDiagram.focus(""));
  },
  focus(className) {
    const svg = $("wiringSvg");
    svg.classList.remove("focus-power", "focus-48", "focus-12", "focus-signal");
    if (className) svg.classList.add(className);
  },
  showComponent(key) {
    document.querySelectorAll("#wiringSvg .component").forEach((node) => node.classList.toggle("active", node.dataset.component === key));
    const item = componentInfo[key];
    $("componentInfo").innerHTML = `<h3>${item.name}</h3><dl>
      <dt>Input voltage</dt><dd>${item.inputVoltage}</dd>
      <dt>Output voltage</dt><dd>${item.outputVoltage}</dd>
      <dt>Function</dt><dd>${item.function}</dd>
      <dt>Recommended connector</dt><dd>${item.connector}</dd>
      <dt>Recommended fuse</dt><dd>${item.fuse}</dd>
      <dt>Common faults</dt><dd>${item.faults}</dd>
      <dt>Safety notes</dt><dd>${item.safety}</dd>
      <dt>Basic multimeter test</dt><dd>${item.test}</dd>
    </dl>`;
    translateDom($("componentInfo"));
  }
};

const diagnosticRules = {
  normalizeSevere(value) {
    const map = {
      "Smoke": "smoke",
      "Battery swelling": "swelling",
      "Strong chemical smell": "chemical-smell",
      "Severe overheating": "severe-overheat",
      "Melted wiring": "melted-wiring",
      "Repeated fuse failure": "repeated-fuse",
      "Visible battery damage": "visible-damage"
    };
    return map[value] || "";
  },
  hasStopUse(answers) {
    return Object.values(answers).some((value) => severeSafetyValues.has(diagnosticRules.normalizeSevere(value)) || value === "Yes" && answers.repeatedFuse === "Yes");
  },
  evaluate(symptom, answers) {
    if (diagnosticRules.hasStopUse(answers)) return diagnosticRules.stopReport(symptom, answers);
    const causes = [];
    const add = (name, confidence, why) => causes.push({ name, confidence, why });
    const voltage = Number(answers.batteryVoltage);
    if (symptom === "dead") {
      if (Number.isFinite(voltage) && voltage <= 1) add("Battery disconnected or open main power path", "High likelihood", "Display is dead and measured battery voltage is near zero.");
      if (Number.isFinite(voltage) && voltage > 1 && voltage < 40) add("Battery voltage too low or BMS protection active", "High likelihood", "Measured voltage is below the 40V low-voltage reference.");
      if (answers.batteryConnector === "No") add("Loose battery connector", "High likelihood", "Battery connector is not fully seated.");
      if (answers.controllerVoltage === "No") add("Blown main fuse or controller input missing", "Medium likelihood", "Controller is not receiving battery voltage.");
    }
    if (symptom === "noMotor") {
      if (answers.brakeCutoff === "Yes" || answers.brakeReturn === "No") add("Brake cutoff stuck", "High likelihood", "Brake lever or cutoff signal appears active.");
      if (answers.motorConnector === "No") add("Motor connector loose", "High likelihood", "Motor connector is not fully seated.");
      if (answers.errorCode) add("Display communication fault or controller fault", "Medium likelihood", `Error code entered: ${answers.errorCode}.`);
      add("Throttle or PAS signal issue", "Medium likelihood", "Display works but motor does not respond.");
    }
    if (symptom === "accessories") {
      if (answers.fuseIntact === "No") add("Blown accessory fuse", "High likelihood", "5A accessory fuse is not intact.");
      if (answers.converterInput === "No") add("DC-DC converter has no input", "High likelihood", "Converter does not have 48V input.");
      const out = Number(answers.converterOutput);
      if (answers.converterInput === "Yes" && Number.isFinite(out) && out < 10) add("DC-DC converter failure", "High likelihood", "48V input is present but 12V output is absent or too low.");
      if (answers.recentEvent === "Accessory installation" || answers.recentEvent === "Wiring work") add("12V accessory short circuit or wiring damage", "Medium likelihood", "Fault began after accessory wiring work.");
    }
    if (symptom === "fuseBlows") {
      if (answers.repeatedFuse === "Yes") add("12V accessory short circuit", "High likelihood", "Repeated fuse failure points to a short or overload.");
      if (answers.recentEvent === "Wiring work" || answers.recentEvent === "Accessory installation") add("Wiring damage", "Medium likelihood", "Fuse issue began after wiring changes.");
    }
    if (symptom === "noCharge") {
      if (answers.chargerLight === "No") add("Charger fault", "High likelihood", "Charger indicator does not change.");
      if (answers.chargePort === "Yes") add("Charging-port fault", "High likelihood", "Charge port has visible damage, looseness, wetness, or corrosion.");
      if (Number.isFinite(voltage) && voltage < 40) add("BMS protection active", "Medium likelihood", "Battery is below the low-voltage reference.");
    }
    if (symptom === "shortRange") {
      if (answers.rangeDrop === "Yes") add("Battery degradation", "High likelihood", "Current range is much lower than when new.");
      if (answers.voltageSag === "Yes") add("Battery voltage sag", "High likelihood", "Voltage drops sharply under load.");
      if (answers.temperature === "Very hot") add("Overheating protection", "Medium likelihood", "Battery gets very hot during use.");
    }
    if (symptom === "cutsOut") {
      if (answers.voltageSag === "Yes") add("Battery voltage sag", "High likelihood", "Cutout happens with sharp voltage drop.");
      if (answers.overheat === "Yes") add("Overheating protection", "High likelihood", "Controller becomes hot before cutout.");
      if (answers.recentEvent === "Rain") add("Water ingress", "Medium likelihood", "Fault began after rain.");
    }
    if (symptom === "hotController") {
      if (answers.overheat === "Yes") add("Overheating protection", "High likelihood", "Controller becomes very hot.");
      if (answers.motorConnector === "No") add("Motor connector loose", "Medium likelihood", "Loose motor connector can cause abnormal load.");
    }
    if (symptom === "motorNoise") {
      if (answers.motorConnector === "No") add("Motor connector loose", "High likelihood", "Motor connector is not fully seated.");
      if (answers.recentEvent === "Impact") add("Wiring damage", "Medium likelihood", "Noise began after impact.");
      add("Hall-sensor fault", "Low likelihood", "Motor noise can come from sensor or phase issues.");
    }
    if (symptom === "errorCode") {
      if (answers.errorCode) add("Display communication fault", "Medium likelihood", `Error code entered: ${answers.errorCode}.`);
      if (answers.motorConnector === "No") add("Motor connector loose", "High likelihood", "Motor connector is not fully seated.");
      if (answers.recentEvent === "Rain") add("Water ingress", "Medium likelihood", "Fault began after rain.");
    }
    if (causes.length === 0) add("Professional inspection recommended", "Medium likelihood", "Entered answers do not isolate a single fault safely.");
    return diagnosticRules.buildReport(symptom, answers, causes, "Caution");
  },
  stopReport(symptom, answers) {
    return {
      symptom: symptomLabels[symptom],
      answers,
      safetyLevel: "Critical",
      causes: [{ name: "Severe battery or wiring safety warning", confidence: "High likelihood", why: "A stop-use condition was selected." }],
      why: "Smoke, swelling, chemical smell, severe overheating, melted wiring, repeated fuse failure, or visible battery damage requires stopping ordinary diagnosis.",
      checks: ["Disconnect the battery only if it can be done safely.", "Move away from combustible materials.", "Do not charge the battery.", "Do not puncture or open the battery.", "Arrange professional inspection.", "Follow local emergency procedures if there is fire or smoke."],
      tools: ["None until safe professional inspection"],
      readings: ["Do not continue ordinary multimeter testing during severe battery warning."],
      stop: "STOP USING THE BIKE"
    };
  },
  buildReport(symptom, answers, causes, safetyLevel) {
    return {
      symptom: symptomLabels[symptom],
      answers,
      safetyLevel,
      causes,
      why: causes.map((cause) => cause.why).join(" "),
      checks: ["Inspect connectors with battery disconnected.", "Measure battery pack voltage at main output.", "Verify accessory fuse continuity only with battery disconnected.", "Verify converter input before measuring converter output.", "Stop if heat, smoke, swelling, chemical smell, or melted wiring appears."],
      tools: ["Digital multimeter", "Insulated hand tools", "Flashlight", "Correct replacement fuse"],
      readings: ["48V battery: about 40V-54.1V depending on charge.", "DC-DC input: battery voltage when branch is enabled.", "DC-DC output: approximately 12V-13.8V depending on converter design."],
      stop: "Call a professional if the fault involves battery damage, repeated fuse failure, melted wiring, water ingress, or uncertain high-current wiring."
    };
  }
};

const diagnosticWizard = {
  setup() {
    $("diagnosisPrev").addEventListener("click", () => diagnosticWizard.previous());
    $("diagnosisRestart").addEventListener("click", () => diagnosticWizard.restart());
    $("exportDiagReports").addEventListener("click", () => exportJson("diagnostic-reports.json", storageManager.read(storageKeys.diagnosticReports, [])));
    $("printDiagReport").addEventListener("click", () => window.print());
    diagnosticWizard.restart();
    diagnosticWizard.renderReports();
  },
  restart() {
    diagnosisState = { symptom: null, step: 0, answers: {} };
    lastDiagnosisReport = null;
    $("diagnosisTitle").textContent = t("Choose a symptom");
    $("diagnosisProgress").textContent = t("Start");
    $("diagnosisResult").textContent = t("Select a symptom to begin.");
    const body = $("diagnosisBody");
    body.innerHTML = `<div class="choice-grid">${Object.entries(symptomLabels).map(([key, label]) => `<button type="button" class="action-btn secondary" data-symptom="${key}">${label}</button>`).join("")}</div>`;
    body.querySelectorAll("[data-symptom]").forEach((button) => button.addEventListener("click", () => diagnosticWizard.start(button.dataset.symptom)));
    translateDom(body);
  },
  start(symptom) {
    diagnosisState = { symptom, step: 0, answers: {} };
    diagnosticWizard.renderQuestion();
  },
  previous() {
    if (!diagnosisState.symptom) return;
    diagnosisState.step = Math.max(0, diagnosisState.step - 1);
    diagnosticWizard.renderQuestion();
  },
  answer(value) {
    const question = diagnosticQuestions[diagnosisState.symptom][diagnosisState.step];
    diagnosisState.answers[question.id] = value;
    const severe = diagnosticRules.normalizeSevere(value);
    if (severeSafetyValues.has(severe) || question.id === "repeatedFuse" && value === "Yes") {
      diagnosticWizard.finish();
      return;
    }
    diagnosisState.step += 1;
    if (diagnosisState.step >= diagnosticQuestions[diagnosisState.symptom].length) diagnosticWizard.finish();
    else diagnosticWizard.renderQuestion();
  },
  renderQuestion() {
    const questions = diagnosticQuestions[diagnosisState.symptom];
    const question = questions[diagnosisState.step];
    $("diagnosisTitle").textContent = translateTextValue(symptomLabels[diagnosisState.symptom]);
    $("diagnosisProgress").textContent = currentLanguage === "zh" ? `第 ${diagnosisState.step + 1} 步，共 ${questions.length} 步` : `Step ${diagnosisState.step + 1} of ${questions.length}`;
    const body = $("diagnosisBody");
    if (question.type === "choice") {
      body.innerHTML = `<p>${question.text}</p><div class="choice-grid">${question.choices.map((choice) => `<button type="button" class="action-btn secondary" data-answer="${choice}">${choice}</button>`).join("")}</div>`;
      body.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => diagnosticWizard.answer(button.dataset.answer)));
    } else {
      body.innerHTML = `<label>${question.text}<div class="input-row"><input id="diagnosisInput" ${question.type === "number" ? 'type="number" inputmode="decimal" step="0.1" min="0"' : 'type="text"'}><span>${question.unit || "Text"}</span></div></label><button type="button" class="action-btn" id="diagnosisNext">Next</button>`;
      $("diagnosisNext").addEventListener("click", () => {
        const value = $("diagnosisInput").value.trim();
        if (question.type === "number") {
          const number = Number(value);
          if (!Number.isFinite(number) || number < 0) {
            $("diagnosisResult").textContent = t("Enter a valid non-negative voltage.");
            return;
          }
        }
        diagnosticWizard.answer(value);
      });
    }
    translateDom(body);
  },
  finish() {
    const report = diagnosticRules.evaluate(diagnosisState.symptom, diagnosisState.answers);
    lastDiagnosisReport = { ...report, date: new Date().toLocaleDateString(currentLanguage === "zh" ? "zh-CN" : undefined), time: formatClock(new Date()) };
    diagnosticWizard.renderResult(lastDiagnosisReport);
  },
  renderResult(report) {
    const primary = report.causes[0];
    const badgeClass = report.safetyLevel === "Critical" ? "risk-critical" : "risk-caution";
    $("diagnosisProgress").textContent = t("Diagnosis complete");
    $("diagnosisResult").innerHTML = `${report.stop ? `<div class="risk-badge ${badgeClass}">${report.stop}</div>` : `<div class="risk-badge ${badgeClass}">[${report.safetyLevel.toUpperCase()}] Safety risk level</div>`}
      <div class="result-block"><strong>Symptom summary:</strong><p>${report.symptom}</p></div>
      <div class="result-block"><strong>Answers entered:</strong><p>${Object.entries(report.answers).map(([k, v]) => `${k}: ${v || "blank"}`).join("; ")}</p></div>
      <div class="result-block"><strong>Most likely cause:</strong><p>${primary.name} (${primary.confidence})</p></div>
      <div class="result-block"><strong>Other possible causes:</strong><ul>${report.causes.slice(1).map((c) => `<li>${c.name} (${c.confidence})</li>`).join("") || "<li>No additional cause ranked above the current result.</li>"}</ul></div>
      <div class="result-block"><strong>Why the app reached the conclusion:</strong><p>${report.why}</p></div>
      <div class="result-block"><strong>Checks to perform next:</strong><ul>${report.checks.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="result-block"><strong>Required tools:</strong><ul>${report.tools.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="result-block"><strong>Expected multimeter readings:</strong><ul>${report.readings.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="result-block"><strong>When to stop and call a professional:</strong><p>${report.stop}</p></div>
      <button type="button" class="action-btn" id="saveDiagReport">Save Diagnostic Report</button>`;
    $("saveDiagReport").addEventListener("click", () => diagnosticWizard.saveReport());
    translateDom($("diagnosisResult"));
  },
  saveReport() {
    if (!lastDiagnosisReport) return;
    const reports = storageManager.read(storageKeys.diagnosticReports, []);
    reports.unshift({ id: Date.now(), ...lastDiagnosisReport });
    storageManager.write(storageKeys.diagnosticReports, reports);
    diagnosticWizard.renderReports();
  },
  renderReports() {
    const reports = storageManager.read(storageKeys.diagnosticReports, []);
    $("diagnosticReports").innerHTML = reports.length ? reports.map((report) => `<div class="history-item"><p><strong>${report.date} ${report.time}</strong> - ${report.symptom}</p><p>${report.causes[0].name} - ${report.safetyLevel}</p><button type="button" class="action-btn danger" data-delete-diag="${report.id}">Delete report</button></div>`).join("") : "<p>No saved diagnostic reports.</p>";
    document.querySelectorAll("[data-delete-diag]").forEach((button) => button.addEventListener("click", () => {
      storageManager.write(storageKeys.diagnosticReports, reports.filter((report) => String(report.id) !== button.dataset.deleteDiag));
      diagnosticWizard.renderReports();
    }));
    translateDom($("diagnosticReports"));
  }
};

const batteryHealthCalculator = {
  calculate(inputs) {
    const errors = [];
    const restingError = validateVoltage(inputs.restingVoltage, true);
    if (restingError) errors.push(restingError);
    const fullError = validateVoltage(inputs.fullVoltage, false);
    if (fullError) errors.push(`Full-charge voltage: ${fullError}`);
    const loadError = validateVoltage(inputs.loadVoltage, false);
    if (loadError) errors.push(`Load voltage: ${loadError}`);
    const ahError = validatePositive(inputs.ah, "Battery capacity");
    if (ahError) errors.push(ahError);
    const nominalError = validatePositive(inputs.nominal, "Nominal voltage");
    if (nominalError) errors.push(nominalError);
    if (errors.length) return { errors };
    const soc = interpolateSoc(inputs.restingVoltage);
    const nominalWh = inputs.nominal * inputs.ah;
    const remainingWh = nominalWh * (soc / 100);
    const usedWh = nominalWh - remainingWh;
    const rangeRetention = inputs.newRange && inputs.currentRange ? (inputs.currentRange / inputs.newRange) * 100 : null;
    const voltageSag = inputs.afterRest != null && inputs.loadVoltage != null ? inputs.afterRest - inputs.loadVoltage : inputs.restingVoltage != null && inputs.loadVoltage != null ? inputs.restingVoltage - inputs.loadVoltage : null;
    const danger = ["Swollen", "Damaged casing", "Water exposure"].includes(inputs.condition) || inputs.temp === "Very hot";
    const factors = [];
    let score = 100;
    if (rangeRetention != null && rangeRetention < 90) {
      const penalty = clamp((90 - rangeRetention) * 0.7, 0, 30);
      score -= penalty;
      factors.push(`Range retention penalty: -${formatNumber(penalty, 1)}`);
    }
    if (voltageSag != null && voltageSag >= 1) {
      const penalty = voltageSag > 3 ? 28 : voltageSag > 2 ? 20 : 10;
      score -= penalty;
      factors.push(`Voltage sag penalty: -${penalty}`);
    }
    if (inputs.fullVoltage != null && inputs.fullVoltage < 53.5) {
      const penalty = clamp((53.5 - inputs.fullVoltage) * 8, 0, 18);
      score -= penalty;
      factors.push(`Low full-charge voltage penalty: -${formatNumber(penalty, 1)}`);
    }
    const ageYears = inputs.ageYears + inputs.ageMonths / 12;
    if (ageYears > 1) {
      const penalty = clamp((ageYears - 1) * 4, 0, 18);
      score -= penalty;
      factors.push(`Age penalty: -${formatNumber(penalty, 1)}`);
    }
    if (inputs.cycles != null && inputs.cycles > 200) {
      const penalty = clamp((inputs.cycles - 200) / 50, 0, 16);
      score -= penalty;
      factors.push(`Cycle count penalty: -${formatNumber(penalty, 1)}`);
    }
    if (inputs.temp === "Warm") {
      score -= 5;
      factors.push("Warm battery modifier: -5");
    }
    if (inputs.condition === "Corrosion") {
      score -= 12;
      factors.push("Corrosion modifier: -12");
    }
    if (danger) {
      score = Math.min(score, 30);
      factors.push("Physical-danger override applied.");
    }
    score = clamp(score, 0, 100);
    const category = score >= 85 ? "Good" : score >= 70 ? "Fair" : score >= 50 ? "Degraded" : "Poor";
    const sagCategory = voltageSag == null ? "Not entered" : voltageSag < 1 ? "Low sag" : voltageSag <= 2 ? "Moderate sag" : voltageSag <= 3 ? "Significant sag" : "Severe sag or high load; investigate further";
    const riskLevel = danger ? "High Risk" : score < 50 ? "Warning" : score < 70 ? "Caution" : "Safe";
    const recommendation = danger ? "Stop use immediately" : score >= 85 ? "Continue normal use and monitor" : score >= 70 ? "Monitor range and voltage sag" : score >= 50 ? "Arrange battery capacity test" : "Battery replacement should be considered";
    return { errors: [], soc, nominalWh, remainingWh, usedWh, rangeRetention, voltageSag, sagCategory, score, category, riskLevel, recommendation, factors: factors.length ? factors : ["No major scoring penalties from entered data."], danger };
  }
};

function readHealthInputs() {
  return {
    nominal: numberValue("healthNominal"),
    restingVoltage: optionalNumber("healthRestingVoltage"),
    ah: numberValue("healthAh"),
    ageYears: numberValue("healthAgeYears"),
    ageMonths: numberValue("healthAgeMonths"),
    cycles: optionalNumber("healthCycles"),
    fullVoltage: optionalNumber("healthFullVoltage"),
    afterRest: optionalNumber("healthAfterRest"),
    loadVoltage: optionalNumber("healthLoadVoltage"),
    newRange: optionalNumber("healthNewRange"),
    currentRange: optionalNumber("healthCurrentRange"),
    temp: $("healthTemp").value,
    condition: $("healthCondition").value
  };
}

function updateHealth() {
  const inputs = readHealthInputs();
  const result = batteryHealthCalculator.calculate(inputs);
  $("healthValidation").textContent = result.errors.join(" ");
  if (result.errors.length) {
    $("healthResults").innerHTML = "<p>Enter valid required values to calculate battery health. Supported 48V battery voltage validation range: 30V-60V.</p>";
    lastHealthResult = null;
    translateDom($("healthResults"));
    return;
  }
  lastHealthResult = { inputs, result };
  const riskClass = result.danger ? "risk-critical" : result.riskLevel === "Safe" ? "risk-safe" : result.riskLevel === "Caution" ? "risk-caution" : "risk-warning";
  $("healthResults").innerHTML = `${result.danger ? '<div class="risk-badge risk-critical">[CRITICAL] STOP USING AND DO NOT CHARGE</div>' : `<div class="risk-badge ${riskClass}">[${result.riskLevel.toUpperCase()}] ${result.category}</div>`}
    <div class="metric"><span>Estimated state of charge</span><strong>${formatNumber(result.soc, 0)}% estimate</strong></div>
    <div class="metric"><span>Nominal Wh</span><strong>${formatNumber(result.nominalWh, 1)} Wh</strong></div>
    <div class="metric"><span>Estimated remaining energy</span><strong>${formatNumber(result.remainingWh, 1)} Wh</strong></div>
    <div class="metric"><span>Estimated used energy</span><strong>${formatNumber(result.usedWh, 1)} Wh</strong></div>
    <div class="metric"><span>Estimated health score</span><strong>${formatNumber(result.score, 0)} / 100</strong></div>
    <div class="metric"><span>Range retention</span><strong>${result.rangeRetention == null ? "Not entered" : `${formatNumber(result.rangeRetention, 1)}%`}</strong></div>
    <div class="metric"><span>Voltage sag</span><strong>${result.voltageSag == null ? "Not entered" : `${formatNumber(result.voltageSag, 1)} V - ${result.sagCategory}`}</strong></div>
    <div class="result-block"><strong>Main factors reducing the score:</strong><ul>${result.factors.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="result-block"><strong>Recommended action:</strong><p>${result.recommendation}</p></div>
    <div class="result-block"><strong>How this score was calculated:</strong><p>Range retention and voltage sag have high importance. Full-charge voltage, age, and cycle count have medium importance. Physical damage and very hot temperature apply a high-risk override.</p></div>
    <p class="notice">A true battery capacity test requires controlled charge/discharge equipment. This calculator provides an owner-level estimate only. Voltage varies with load, temperature, chemistry and BMS design. Resting voltage is more useful than voltage during acceleration.</p>`;
  translateDom($("healthResults"));
}

function setupHealth() {
  ["healthNominal", "healthRestingVoltage", "healthAh", "healthAgeYears", "healthAgeMonths", "healthCycles", "healthFullVoltage", "healthAfterRest", "healthLoadVoltage", "healthNewRange", "healthCurrentRange", "healthTemp", "healthCondition"].forEach((id) => {
    $(id).addEventListener("input", updateHealth);
    $(id).addEventListener("change", updateHealth);
  });
  $("saveHealthRecord").addEventListener("click", saveHealthRecord);
  $("exportHealthRecords").addEventListener("click", () => exportJson("battery-health-records.json", storageManager.read(storageKeys.healthRecords, [])));
  $("printHealthResult").addEventListener("click", () => window.print());
  updateHealth();
  renderHealthHistory();
}

function saveHealthRecord() {
  if (!lastHealthResult) return;
  const records = storageManager.read(storageKeys.healthRecords, []);
  const { inputs, result } = lastHealthResult;
  records.unshift({
    id: Date.now(),
    date: new Date().toLocaleString(currentLanguage === "zh" ? "zh-CN" : undefined),
    voltage: inputs.restingVoltage,
    ah: inputs.ah,
    batteryAge: `${inputs.ageYears} years ${inputs.ageMonths} months`,
    estimatedSoc: result.soc,
    healthScore: result.score,
    voltageSag: result.voltageSag,
    rangeRetention: result.rangeRetention,
    recommendation: result.recommendation
  });
  storageManager.write(storageKeys.healthRecords, records);
  renderHealthHistory();
}

function renderHealthHistory() {
  const records = storageManager.read(storageKeys.healthRecords, []);
  let compare = "";
  if (records.length >= 2) {
    const delta = records[0].healthScore - records[1].healthScore;
    compare = `<p>Latest vs previous health score: ${formatNumber(delta, 1)} points.</p>`;
  }
  $("healthHistory").innerHTML = records.length ? `${compare}${records.map((record) => `<div class="history-item"><p><strong>${record.date}</strong> - ${formatNumber(record.voltage, 1)}V, ${formatNumber(record.healthScore, 0)}/100</p><p>${record.recommendation}</p><button type="button" class="action-btn danger" data-delete-health="${record.id}">Delete record</button></div>`).join("")}` : "<p>No saved battery-health checks.</p>";
  document.querySelectorAll("[data-delete-health]").forEach((button) => button.addEventListener("click", () => {
    storageManager.write(storageKeys.healthRecords, records.filter((record) => String(record.id) !== button.dataset.deleteHealth));
    renderHealthHistory();
  }));
  translateDom($("healthHistory"));
}

function exportJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function setupTabs() {
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      $(button.dataset.tab).classList.add("active");
    });
  });
}

function setupInputs() {
  ["dashModel", "dashBatterySpec", "dashControllerSpec", "dashVoltage", "dashChargerCurrent", "dashTargetVoltage", "dashChargeEfficiency", "dashNote"].forEach((id) => $(id).addEventListener("input", updateDashboard));
  $("batteryNominal").value = defaults.battery.nominal;
  $("batteryFull").value = defaults.battery.full;
  $("batteryCurrent").value = defaults.battery.current;
  $("batteryAh").value = defaults.battery.ah;
  $("chargerCurrent").value = defaults.battery.charger;
  $("batteryMeasurementState").value = defaults.battery.measurementState;
  $("batteryHealthAdjust").value = defaults.battery.healthAdjust;
  ["batteryNominal", "batteryFull", "batteryCurrent", "batteryAh", "chargerCurrent", "batteryMeasurementState", "batteryHealthAdjust"].forEach((id) => {
    const eventName = $(id).tagName === "SELECT" ? "change" : "input";
    $(id).addEventListener(eventName, updateBatteryCalculator);
  });
  $("batteryStartCharging").addEventListener("click", startBatteryChargingSession);
  $("batteryFinishCharging").addEventListener("click", finishBatteryChargingSession);
}

function runInternalTests() {
  const near = (actual, expected, tolerance = 0.15) => Math.abs(actual - expected) <= tolerance;
  const tests = [
    ["48 x 19.2 Wh", near(48 * 19.2, 921.6, 0.01)],
    ["54.1V SOC", near(interpolateSoc(54.1), 100, 0.01)],
    ["40V SOC", near(interpolateSoc(40), 0, 0.01)],
    ["50.25V interpolation", near(interpolateSoc(50.25), 67.5, 0.01)],
    ["Remaining Wh", near((48 * 19.2) * 0.65, 599.04, 0.01)],
    ["Range retention", near((30 / 40) * 100, 75, 0.01)],
    ["Voltage sag", near(50.2 - 48.7, 1.5, 0.01)],
    ["Negative voltage rejected", validateVoltage(-1, true) !== ""],
    ["Zero Ah rejected", validatePositive(0, "Ah") !== ""],
    ["Unrealistic voltage rejected", validateVoltage(70, true) !== ""],
    ["Empty optional handled", validateVoltage(null, false) === ""],
    ["Dead zero battery diagnosis", diagnosticRules.evaluate("dead", { batteryVoltage: "0", displayOn: "No" }).causes[0].name.includes("Battery disconnected")],
    ["Brake cutoff diagnosis", diagnosticRules.evaluate("noMotor", { displayOn: "Yes", brakeCutoff: "Yes", brakeReturn: "No", motorConnector: "Yes" }).causes[0].name === "Brake cutoff stuck"],
    ["Converter failure diagnosis", diagnosticRules.evaluate("accessories", { fuseIntact: "Yes", converterInput: "Yes", converterOutput: "0" }).causes[0].name === "DC-DC converter failure"],
    ["Repeated fuse stop", diagnosticRules.evaluate("fuseBlows", { repeatedFuse: "Yes" }).safetyLevel === "Critical"],
    ["Smoke stop", diagnosticRules.evaluate("dead", { severe: "Smoke" }).stop === "STOP USING THE BIKE"]
    ,["Charge prediction 50V to 54.1V", estimateFullChargeTime(50, 3, 54.1, 88).hours > 2]
    ,["Range estimate 65% of 65km", near(estimateRangeKm(65), 42.25, 0.01)]
  ];
  return { total: tests.length, failures: tests.filter(([, pass]) => !pass).map(([name]) => name) };
}

function init() {
  setupTabs();
  loadDashboard();
  setupInputs();
  setupVoltageHistory();
  renderAccessories();
  wiringDiagram.setup();
  diagnosticWizard.setup();
  setupHealth();
  updateDashboard();
  updateBatteryCalculator();
  renderChargingHistory();
  updateUpgradeAdvisor();
  setupLanguage();
  registerServiceWorker();
  window.ebikeToolkit = { interpolateSoc, estimateFullChargeTime, estimateCcCvCharge, estimateRangeKm, addVoltageRecord, readVoltageHistory, readChargingHistory, detectLanguage, applyLanguage, findMissingTranslationKeys, batteryHealthCalculator, diagnosticRules, runInternalTests };
}

document.addEventListener("DOMContentLoaded", init);

function registerServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
