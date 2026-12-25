# 形式语言与自动机 · 交互式复习笔记 (Automata Theory Notes)

面向**形式语言与自动机理论**（Formal Languages & Automata Theory）的交互式前端复习笔记与习题详析系统，以“存储能力递增 → 计算边界扩张”为主线，完整串联有限自动机、正则语言、上下文无关文法、下推自动机、图灵机、不可判定性与形式化验证。

🌐 **在线访问（GitHub Pages）**：https://yangxixi2023.github.io/automata-theory-notes/

## 核心特性

- **14 讲体系化讲义（4 大逻辑主线）**
  - **Unit I · 正则语言世界（第 1–6 讲）**：数学基础、DFA、NFA/ε-NFA 与子集构造、正则表达式与状态消去、正则文法与乘积自动机、正则泵引理与填表法最小化。
  - **Unit II · 上下文无关世界（第 7–11 讲）**：Moore/Mealy 机、CFG 与语法树、二义性与消除、PDA 与 CFG 等价性、DPDA、CFG→CNF 化简、CFL 泵引理与 CYK 算法。
  - **Unit III · 可计算性与图灵机（第 12–13 讲）**：标准图灵机、多带/非确定/计数器机等价模型、二进制编码、对角化、通用语言 $L_u$、Rice 定理与归约链。
  - **Unit IV · 自动机前沿与工程实践（第 14 讲）**：时间自动机、Büchi $\omega$-自动机、Hoare 逻辑与模型检测、防回溯路径记录型 $\varepsilon$-NFA 正则执行器。
- **75 道经典习题全解析**
  - 覆盖常规练习与经典教材拓展思考题，支持按章节、方法套路标签、题型筛选以及**自测隐藏解答模式**。
- **10 类交互式可视化引擎**
  - DFA / NFA / ε-NFA / Moore / Mealy 单步模拟器
  - 子集构造追踪器 & 状态消去步进器
  - 填表法 DFA 最小化交互表
  - 正则 & CFL 泵引理对抗博弈可视化
  - 语法分析树与最左/最右推导步进器
  - 下推自动机（PDA）栈与 ID 轨迹动画
  - CYK 动态规划金字塔表
  - 单带 / 多带图灵机纸带模拟器
  - Chomsky 语言谱系、封闭性与可判定性矩阵、不可判定性归约链
- **排版与数学公式**
  - 全站内置自研线性状态机 KaTeX 解析器，支持亮色纸张模式与深色护眼模式切换。

## 本地运行

```bash
npm install
npm run dev
```

构建生产静态站点：

```bash
npm run build
```

## 技术栈

React 18 · TypeScript · Vite · Tailwind CSS · KaTeX · Lucide Icons
