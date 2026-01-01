import { Players } from "@rbxts/services";
import { SimpleInputAction } from ".";

export class SimpleInputContext {
	// @internal this member is internal. Please use the dedicated public methods to interact with the InputContext
	public readonly _instance;

	constructor(name: string) {
		this._instance = new Instance("InputContext");
		this._instance.Name = name;
		print("Instance created");
		this._instance.Parent = Players.LocalPlayer.WaitForChild("PlayerGui");
	}

	public setEnabled(value: boolean) {
		this._instance.Enabled = value;
	}

	public setPriority(value: number) {
		this._instance.Priority = value;
	}

	public setSink(value: boolean) {
		this._instance.Sink = value;
	}

	public addInputAction(action: SimpleInputAction) {
		action._instance.Parent = this._instance;
	}
}
