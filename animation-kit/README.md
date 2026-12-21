# Remotion + Three.js 动画工具包

用于测试 Claude 从 GitHub 下载、安装并使用动画组件。包含 Remotion 时间轴、Three.js 三维物体、React Three Fiber 集成，以及可复用的渐入标题和旋转方块组件。

## 使用

需要 Node.js 22 或更高版本以及 npm。在 animation-kit 目录执行以下命令。

```bash
npm ci
npm run check
npm run studio
```

终端会给出预览地址。示例 AnimationDemo 为 1080×1920、30 fps、6 秒。

需要验证渲染时执行 `npm run still`。需要导出视频时执行 `npm run render`。输出位于 out 目录。

## 内容

- remotion、@remotion/cli 提供视频时间轴、预览和导出。
- three 提供三维几何体、材质与灯光。
- @react-three/fiber 和 @remotion/three 将三维场景与视频帧同步。
- src/components/AnimatedTitle.tsx 提供渐入标题。
- src/components/SpinningBox.tsx 提供按视频帧旋转的三维组件。
- public 目录存放之后添加的音频、图片、字体、模型。
- package-lock.json 固定实际安装的依赖版本。

## 下载与安装范围

仓库存放组件源码和依赖清单。`npm ci` 会从 npm 下载包括 Remotion、Three.js 在内的依赖，因此安装仍需要网络。渲染可能需要另行下载 Chromium。沙箱阻止下载时，可在确认已有兼容浏览器后，通过 Remotion CLI 的 `--browser-executable` 参数指定其实际路径。

本工具包需要在 Claude 的实际运行环境中再次安装和验证。Windows 上的 node_modules 不适合复制到 Linux 沙箱。

## 官方资料

- [Remotion 文档](https://www.remotion.dev/docs/)
- [Remotion 三维集成](https://www.remotion.dev/docs/three)
- [Three.js 文档](https://threejs.org/docs/)
- [React Three Fiber 文档](https://r3f.docs.pmnd.rs/)
- [Remotion 官方技能库](https://github.com/remotion-dev/skills)

第三方包保留各自许可。Remotion 的使用条件见其 [许可说明](https://www.remotion.dev/license)。
