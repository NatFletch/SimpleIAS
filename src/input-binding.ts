export class SimpleInputBinding {
	// @internal
	public readonly _instance;

	constructor() {
		this._instance = new Instance("InputBinding");
	}

	public setKeyCode(keyCode: Enum.KeyCode) {
		this._instance.KeyCode = keyCode;
	}

	public setUiButton(button: GuiButton) {
		this._instance.UIButton = button;
	}
}
