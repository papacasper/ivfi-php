export interface IEventHooks {
	listen?: (
		selector: EventTarget | string,
		events: Array<string> | string,
		id: string,
		callback: (e: any) => void,
		options?: IListenOptions
	) => void;

	unlisten?: (
		selector: EventTarget | string,
		events: Array<string> | string,
		id: string
	) => void;

	listenSetState?: (
		selector: EventTarget | string,
		events: Array<string> | string,
		id: string,
		state?: boolean
	) => void;

	unlistenAll?: () => void;

	subscribe?: (
		event: string,
		id: string,
		callback: (...args: any[]) => void
	) => void;

	unsubscribe?: (
		event: string,
		id: string
	) => void;

	trigger?: (
		event: string,
		...args: any[]
	) => void;
}

export interface IListenOptions {
	onAdd?: (...args: any[]) => void;
	options?: AddEventListenerOptions;
	destroy?: boolean;
}
