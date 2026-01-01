import { SimpleInputBinding } from "./input-binding";

export class SimpleInputAction {
	// @internal
	public readonly _instance: InputAction;

	// Events
	public readonly pressed: RBXScriptSignal;
	public readonly released: RBXScriptSignal;
	public readonly stateChanged: RBXScriptSignal;

	constructor(name: string) {
		this._instance = new Instance("InputAction");
		this._instance.Name = name;

		this.pressed = this._instance.Pressed;
		this.released = this._instance.Released;
		this.stateChanged = this._instance.StateChanged;
	}

	public fire(state: unknown) {
		this._instance.Fire(state);
	}

	public getState() {
		return this._instance.GetState();
	}

	public setEnabled(value: boolean) {
		this._instance.Enabled = value;
	}

	public setType(value: Enum.InputActionType) {
		this._instance.Type = value;
	}

	public addInputBinding(binding: SimpleInputBinding) {
		binding._instance.Parent = this._instance;
	}
}
