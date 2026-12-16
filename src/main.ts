import { Notice, Plugin } from 'obsidian';

/**
 * 记账本插件入口。
 *
 * 当前为空插件骨架（开发节点 2）：只注册占位 ribbon 图标与占位命令，
 * 业务逻辑将在后续节点按 `docs/技术设计.md` 的模块边界逐步补充。
 */
export default class CashbookPlugin extends Plugin {
	/**
	 * 插件启用时由 Obsidian 调用。
	 * 通过 `add*` / `register*` 注册的内容会在插件禁用时自动清理。
	 */
	async onload() {
		this.addRibbonIcon('wallet', '记账本：快速记账', () => {
			this.showPlaceholderNotice();
		});

		this.addCommand({
			id: 'open-quick-entry',
			name: '打开快速记账小窗',
			callback: () => {
				this.showPlaceholderNotice();
			},
		});
	}

	onunload() {}

	/** 占位提示，节点 4 接入真实界面后移除。 */
	private showPlaceholderNotice(): void {
		new Notice('记账本插件已加载：界面尚未实现（占位）。');
	}
}
