# B2 建筑外立面及屋面建模资料

供 Claude Opus 下载并开展建模。

- [资料包下载](B2-facade-inputs.zip)
- [完整建模任务说明](OPUS-TASK.md)
- [文件校验清单](manifest.json)

资料包约 2.64 MB，解压后约 33.07 MB，包含以下原始文件。

| 文件 | 字节数 |
| --- | ---: |
| A-B2-101~平面图_t3.dxf | 29947396 |
| A-B2-201~立面图_t3.dxf | 3118438 |
| B2外立面模型生成.txt | 497 |

平面图与立面图保持原始字节，未转换或修改。任务要求 TXT 原样打包。资料包解压后的三份文件已与打包前副本逐一校验 SHA-256。

原始要求为按图纸制作外立面和屋面、核对模型边线、支持 SketchUp 导入、保持四边面和部件分组。完整执行说明见 OPUS-TASK.md。模型尚未制作，SketchUp 导入效果待建模后验证。

将以下请求发给 Opus 即可开始。

```text
请读取下面的建模任务说明，实际下载其中的 B2 资料包，校验完整性，然后根据平面图和立面图完成建筑外立面及屋面建模。
https://github.com/yawahahaha-png/my-first-project/blob/main/projects/B2-facade/OPUS-TASK.md

请特别落实按图纸核对、部件分组、SketchUp 中四边面的保留和实际导入验证。详细要求以任务说明及原始 TXT 为准。
```
